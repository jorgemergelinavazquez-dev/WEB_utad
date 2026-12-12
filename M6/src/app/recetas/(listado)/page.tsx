import type { Metadata } from 'next';
import Link from 'next/link';
import { Buscador } from '@/components/Buscador';
import { ListaRecetas } from '@/components/ListaRecetas';
import { PanelFiltros } from '@/components/PanelFiltros';
import { aQuery, filtrarRecetas, hayFiltros, leerFiltros, POR_PAGINA } from '@/lib/filtros';
import { pedirCatalogo } from '@/lib/mealdb';
import { FOCO, TEXTO_SUAVE } from '@/lib/estilos';

// /recetas — listado (Server Component async). Está dentro del grupo de rutas
// (listado), que no cambia la URL: sirve para que su loading.tsx envuelva SOLO
// esta página y no el detalle /recetas/[slug] (trampa 3: el 404 tiene que ser de verdad).
//
// Lee searchParams (?q=, ?ingrediente=, ?tipo=, ?dieta=, ?mostrar=), así que la
// página es dinámica: se genera en cada petición. En Next 16 searchParams es una Promise.

// Título de la pestaña: «"pie" · Recipe Box», «Filtered recipes · Recipe Box»...
export async function generateMetadata({ searchParams }: PageProps<'/recetas'>): Promise<Metadata> {
  const filtros = leerFiltros(await searchParams);
  if (filtros.texto) return { title: `“${filtros.texto}”` };
  return { title: hayFiltros(filtros) ? 'Filtered recipes' : 'All recipes' };
}

export default async function Listado({ searchParams }: PageProps<'/recetas'>) {
  const filtros = leerFiltros(await searchParams);

  // El catálogo viene de la caché (se pide como mucho una vez al día) y se filtra
  // aquí, en el servidor. Si TheMealDB falla, pedirCatalogo lanza un Error → error.tsx.
  const encontradas = filtrarRecetas(await pedirCatalogo(), filtros);
  const visibles = encontradas.slice(0, filtros.mostrar);
  const quedan = encontradas.length - visibles.length;

  const titulo = filtros.texto
    ? `Results for “${filtros.texto}”`
    : hayFiltros(filtros)
      ? 'Filtered recipes'
      : 'All recipes';

  return (
    <>
      <div className="mb-6 flex justify-center">
        <Buscador
          textoInicial={filtros.texto}
          camposOcultos={[
            ...filtros.ingredientes.map((valor): [string, string] => ['ingrediente', valor]),
            ...filtros.tipos.map((valor): [string, string] => ['tipo', valor]),
            ...filtros.dietas.map((valor): [string, string] => ['dieta', valor]),
          ]}
        />
      </div>

      <PanelFiltros filtros={filtros} />

      <header className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className="font-display text-3xl font-semibold text-tinta dark:text-crema">{titulo}</h1>
        {/* aria-live: al filtrar, el lector de pantalla anuncia cuántas quedan */}
        <p className={TEXTO_SUAVE} aria-live="polite">
          {encontradas.length} {encontradas.length === 1 ? 'recipe' : 'recipes'}
        </p>
      </header>

      <ListaRecetas
        recetas={visibles}
        mensajeVacio={
          filtros.texto
            ? `No recipes called “${filtros.texto}” with these filters. Try another word or remove a filter.`
            : 'No recipes match all these filters. Try removing one.'
        }
      />

      {/* «Show more» es un enlace (sin JavaScript): la misma URL con ?mostrar= mayor */}
      {quedan > 0 && (
        <div className="mt-8 flex justify-center">
          <Link
            href={{ pathname: '/recetas', query: aQuery({ ...filtros, mostrar: filtros.mostrar + POR_PAGINA }) }}
            scroll={false}
            className={`inline-flex min-h-11 items-center rounded-campo border border-tomate px-5 font-bold text-tomate hover:bg-tomate/10 dark:border-tomate-claro dark:text-tomate-claro dark:hover:bg-tomate-claro/10 ${FOCO}`}
          >
            Show more ({quedan} left)
          </Link>
        </div>
      )}
    </>
  );
}
