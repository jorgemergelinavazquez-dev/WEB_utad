// Todas las peticiones a TheMealDB. Solo se ejecutan en el SERVIDOR: las llaman
// Server Components (async/await), nunca un useEffect del navegador.
// 'server-only' hace que el build falle si algún Client Component importa este
// archivo por error (y así MEALDB_URL nunca acaba en el JavaScript del navegador).
import 'server-only';
import { cache } from 'react';
import {
  transformarCategorias,
  transformarRecetas,
  transformarResumenes,
  type Receta,
  type RecetaResumen,
  type RespuestaCategorias,
  type RespuestaMealDB,
  type RespuestaResumenes,
} from '@/lib/mealdb-transformar';

// Caché de cada petición, elegida a propósito (se explica en el README):
const CACHE = {
  // Las categorías casi nunca cambian: se piden como mucho una vez al día.
  categorias: { next: { revalidate: 86400 } },
  // Una receta o la lista de una categoría cambian muy poco: una vez por hora.
  receta: { next: { revalidate: 3600 } },
  categoria: { next: { revalidate: 3600 } },
  // La búsqueda no lleva caché: la página ya es dinámica porque lee searchParams
  // y cada texto es distinto. En Next 16, fetch sin opciones no guarda nada.
  busqueda: {},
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

export async function pedirCategorias(): Promise<string[]> {
  const datos = await pedirJSON<RespuestaCategorias>('list.php?c=list', CACHE.categorias);
  return transformarCategorias(datos.meals);
}

// Con texto vacío TheMealDB devuelve una selección variada (25 recetas):
// es lo que enseña /recetas cuando no hay búsqueda ni categoría.
export async function buscarRecetas(texto: string): Promise<Receta[]> {
  const datos = await pedirJSON<RespuestaMealDB>(`search.php?s=${encodeURIComponent(texto)}`, CACHE.busqueda);
  return transformarRecetas(datos.meals);
}

export async function recetasDeCategoria(categoria: string): Promise<RecetaResumen[]> {
  const datos = await pedirJSON<RespuestaResumenes>(`filter.php?c=${encodeURIComponent(categoria)}`, CACHE.categoria);
  return transformarResumenes(datos.meals, categoria);
}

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
