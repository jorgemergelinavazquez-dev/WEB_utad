import type { Metadata } from 'next';
import { Buscador } from '@/components/Buscador';
import { ListaRecetas } from '@/components/ListaRecetas';
import { buscarRecetas, recetasDeCategoria } from '@/lib/mealdb';
import { TEXTO_SUAVE } from '@/lib/estilos';

// /recetas — listado (Server Component async). Está dentro del grupo de rutas
// (listado), que no cambia la URL: sirve para que su loading.tsx envuelva SOLO
// esta página y no el detalle /recetas/[slug] (trampa 3: el 404 tiene que ser de verdad).
//
// Lee searchParams (?q=... o ?categoria=...), así que la página es dinámica:
// se genera en cada petición. En Next 16 searchParams es una Promise.

type Parametros = Awaited<PageProps<'/recetas'>['searchParams']>;

// ?q=a&q=b llega como array: nos quedamos con el primero. Sin espacios sobrantes.
function leerBusqueda(parametros: Parametros) {
  const primero = (valor: string | string[] | undefined) => (Array.isArray(valor) ? valor[0] : valor)?.trim() ?? '';
  return { texto: primero(parametros.q), categoria: primero(parametros.categoria) };
}

// Título de la pestaña según lo que se busca: «"pasta" · Recipe Box».
export async function generateMetadata({ searchParams }: PageProps<'/recetas'>): Promise<Metadata> {
  const { texto, categoria } = leerBusqueda(await searchParams);
  if (texto) return { title: `“${texto}”` };
  if (categoria) return { title: `${categoria} recipes` };
  return { title: 'Recipes' };
}

export default async function Listado({ searchParams }: PageProps<'/recetas'>) {
  const { texto, categoria } = leerBusqueda(await searchParams);

  // Si hay búsqueda manda la búsqueda; si no, la categoría; y si no hay nada,
  // una selección variada (TheMealDB la devuelve al buscar un texto vacío).
  // Si TheMealDB falla, buscarRecetas lanza un Error y lo recoge error.tsx.
  let titulo: string;
  let mensajeVacio: string;
  let recetas;
  if (texto) {
    recetas = await buscarRecetas(texto);
    titulo = `Results for “${texto}”`;
    mensajeVacio = `No recipes found for “${texto}”. Try another word.`;
  } else if (categoria) {
    recetas = await recetasDeCategoria(categoria);
    titulo = `${categoria} recipes`;
    mensajeVacio = `There are no recipes in “${categoria}”. Pick another category.`;
  } else {
    recetas = await buscarRecetas('');
    titulo = 'A bit of everything';
    mensajeVacio = 'No recipes to show right now. Try a search.';
  }

  return (
    <>
      <div className="mb-8 flex justify-center">
        <Buscador textoInicial={texto} />
      </div>
      <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className="font-display text-3xl font-semibold text-tinta dark:text-crema">{titulo}</h1>
        {recetas.length > 0 && (
          <p className={TEXTO_SUAVE}>
            {recetas.length} {recetas.length === 1 ? 'recipe' : 'recipes'}
          </p>
        )}
      </header>
      <ListaRecetas recetas={recetas} mensajeVacio={mensajeVacio} />
    </>
  );
}
