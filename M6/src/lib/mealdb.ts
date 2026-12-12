// Todas las peticiones a TheMealDB. Solo se ejecutan en el SERVIDOR: las llaman
// Server Components (async/await), nunca un useEffect del navegador.
// 'server-only' hace que el build falle si algún Client Component importa este
// archivo por error (y así MEALDB_URL nunca acaba en el JavaScript del navegador).
import 'server-only';
import { unstable_rethrow } from 'next/navigation';
import { cache } from 'react';
import { transformarRecetas, type Receta, type RespuestaMealDB } from '@/lib/mealdb-transformar';

// Caché de cada petición, elegida a propósito (se explica en el README):
const CACHE = {
  // El catálogo completo (791 recetas) cambia muy poco: se pide como mucho una
  // vez al día. Con él se filtra y se busca sin volver a preguntar a TheMealDB.
  catalogo: { next: { revalidate: 86400 } },
  // El detalle de una receta: una vez por hora.
  receta: { next: { revalidate: 3600 } },
  // La aleatoria NUNCA se guarda: si no, «Surprise me» daría siempre la misma.
  aleatoria: { cache: 'no-store' },
} satisfies Record<string, RequestInit>;

// Hace la petición y devuelve el JSON, o lanza un Error que recoge el error.tsx
// más cercano. Ojo: fetch solo falla si no hay red; un 404 o un 500 llegan como
// respuestas «normales», así que hay que mirar respuesta.ok a mano.
async function pedirJSON<T>(ruta: string, opciones: RequestInit): Promise<T> {
  const base = process.env.MEALDB_URL;
  if (!base) {
    throw new Error('MEALDB_URL is not set. Copy .env.example to .env.local (or add it in Vercel).');
  }

  const url = `${base}/${ruta}`;
  let respuesta: Response;
  try {
    respuesta = await fetch(url, opciones);
  } catch (error) {
    // Al compilar, un fetch con cache: 'no-store' LANZA un error interno de Next
    // para avisar de que la ruta tiene que ser dinámica. Si lo envolviéramos en
    // nuestro Error, Next no lo reconocería y el build fallaría (pasó en el
    // paso 5 con /recetas/aleatoria; hay un test de regresión en mealdb.test.ts).
    // unstable_rethrow lo vuelve a lanzar tal cual si es de Next; si no, sigue.
    unstable_rethrow(error);
    // "cause" guarda el error original (útil al depurar en la terminal).
    throw new Error("Couldn't reach TheMealDB.", { cause: error });
  }
  if (!respuesta.ok) {
    throw new Error(`TheMealDB answered with HTTP ${respuesta.status}.`, {
      cause: { url, status: respuesta.status },
    });
  }
  try {
    return (await respuesta.json()) as T;
  } catch (error) {
    throw new Error('TheMealDB sent something that is not JSON.', { cause: error });
  }
}

// TheMealDB da a cada receta UNA sola categoría y su API gratuita no deja
// filtrar por varias cosas a la vez. Para poder combinar filtros (ingredientes,
// tipo de comida, dieta) y búsqueda, se descarga el catálogo completo con sus
// ingredientes: search.php?f=<letra> devuelve todas las recetas que empiezan
// por esa letra. Son 36 peticiones (a-z y 0-9), cada una guardada un día.
const INICIALES = [...'abcdefghijklmnopqrstuvwxyz0123456789'];
const A_LA_VEZ = 6; // de 6 en 6 para no lanzar 36 peticiones de golpe a un API gratuito

// cache() de React: el layout de /recetas y la página del listado lo usan en la
// misma visita y solo se calcula una vez.
export const pedirCatalogo = cache(async (): Promise<Receta[]> => {
  const meals = [];
  for (let i = 0; i < INICIALES.length; i += A_LA_VEZ) {
    const tanda = INICIALES.slice(i, i + A_LA_VEZ);
    const respuestas = await Promise.all(
      tanda.map((letra) => pedirJSON<RespuestaMealDB>(`search.php?f=${letra}`, CACHE.catalogo)),
    );
    for (const respuesta of respuestas) meals.push(...(respuesta.meals ?? []));
  }
  // Sin repetidas (por si acaso) y en orden alfabético, para que el listado sea estable.
  const porId = new Map(transformarRecetas(meals).map((receta) => [receta.id, receta]));
  return [...porId.values()].sort((a, b) => a.nombre.localeCompare(b.nombre));
});

// Devuelve null si el id no existe (TheMealDB responde { meals: null }): la página
// lo convierte en notFound(). cache() de React hace que, si la página y
// generateMetadata piden la misma receta en la misma petición, solo se pida una vez.
export const pedirReceta = cache(async (id: string): Promise<Receta | null> => {
  const datos = await pedirJSON<RespuestaMealDB>(`lookup.php?i=${encodeURIComponent(id)}`, CACHE.receta);
  return transformarRecetas(datos.meals)[0] ?? null;
});

export async function pedirRecetaAleatoria(): Promise<Receta | null> {
  const datos = await pedirJSON<RespuestaMealDB>('random.php', CACHE.aleatoria);
  return transformarRecetas(datos.meals)[0] ?? null;
}
