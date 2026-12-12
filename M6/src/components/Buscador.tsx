import Link from 'next/link';
import { FOCO } from '@/lib/estilos';

// Server Component: el buscador NO necesita JavaScript.
// En la M5 era un Client Component con useState y onSubmit. Ahora es un <form>
// normal con method="get": al enviarlo, el navegador va a /recetas?q=texto y la
// página del listado (Server Component) lee searchParams y pide los resultados.
// El formulario funciona aunque React aún no haya cargado. Ojo: la página de
// resultados SÍ necesita JavaScript, porque llega en streaming (primero el
// esqueleto de loading.tsx y luego las recetas, que un script coloca en su sitio).
// camposOcultos: los filtros que hay puestos. Viajan como <input type="hidden">
// para que buscar por nombre NO los quite (búsqueda y filtros se combinan).
type Props = { textoInicial?: string; camposOcultos?: [nombre: string, valor: string][] };

export function Buscador({ textoInicial = '', camposOcultos = [] }: Props) {
  return (
    // Flex en una dimensión: campo + Search juntos y el sello al lado.
    // Con flex-wrap, en móvil el sello baja a su propia fila sin media queries.
    <div className="flex w-full max-w-2xl flex-wrap items-center justify-center gap-4">
      <form action="/recetas" method="get" role="search" className="flex min-w-0 flex-1 basis-72 gap-2">
        {camposOcultos.map(([nombre, valor]) => (
          <input key={`${nombre}=${valor}`} type="hidden" name={nombre} value={valor} />
        ))}
        <input
          type="search"
          name="q"
          // defaultValue (no value): el campo no lo controla React; solo empieza
          // con lo que se buscó para que se vea qué hay en pantalla.
          defaultValue={textoInicial}
          placeholder="e.g. chicken, pasta, cake…"
          aria-label="Dish name"
          className={`h-11 min-w-0 flex-1 rounded-campo border border-borde-fuerte bg-campo px-3 text-base text-tinta placeholder:text-tinta-suave dark:border-borde-noche-fuerte dark:bg-cafe-campo dark:text-crema dark:placeholder:text-crema-suave ${FOCO}`}
        />
        <button
          type="submit"
          className={`h-11 shrink-0 cursor-pointer rounded-campo bg-tomate px-5 font-bold text-white hover:bg-tomate-oscuro dark:bg-tomate-claro dark:text-cafe dark:hover:bg-tomate-claro-hover ${FOCO}`}
        >
          Search
        </button>
      </form>

      {/* «Surprise me» como un sello de tinta (de la M5). Ahora es un enlace a
          /recetas/aleatoria, que elige una receta en el servidor y redirige a ella.
          prefetch={false}: si Next precargara el enlace, pediría una receta
          aleatoria cada vez que el sello aparece en pantalla, sin que nadie lo pulse. */}
      <Link
        href="/recetas/aleatoria"
        prefetch={false}
        className={`grid size-21 shrink-0 -rotate-8 place-items-center content-center rounded-full border-2 border-dashed border-tomate bg-ficha text-center font-display text-sm leading-tight font-semibold text-tomate shadow-ficha hover:bg-tomate hover:text-white motion-safe:transition-transform motion-safe:hover:rotate-0 motion-safe:hover:scale-105 dark:border-tomate-claro dark:bg-cafe-ficha dark:text-tomate-claro dark:hover:bg-tomate-claro dark:hover:text-cafe ${FOCO}`}
      >
        <span aria-hidden="true">🎲</span>
        Surprise me
      </Link>
    </div>
  );
}
