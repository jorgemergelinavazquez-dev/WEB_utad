import type { Metadata } from 'next';
import { FormularioReceta } from '@/components/FormularioReceta';
import { ListaMisRecetas } from '@/components/ListaMisRecetas';
import { FOCO, TEXTO_SUAVE } from '@/lib/estilos';

export const metadata: Metadata = { title: 'My recipes' };

// /mis-recetas (Server Component). Solo coloca las piezas: el texto es estático y
// lo interactivo son dos hojas Client (el formulario y la lista), que hablan con
// mi API (/api/recetas) mediante TanStack Query.
// En la M5, abrir/cerrar el formulario era un useState; ahora es un <details>
// nativo, que no necesita JavaScript ni que esta página sea Client.
export default function PaginaMisRecetas() {
  return (
    <>
      <header className="mb-6">
        <h1 className="font-display text-3xl font-semibold text-tinta dark:text-crema">My recipes</h1>
        <p className={`mt-2 max-w-prose ${TEXTO_SUAVE}`}>
          Share your own recipes with the box. They’re kept on the server while it’s running, so they may disappear after a
          while: this is a demo without a database.
        </p>
      </header>

      <details className="group">
        {/* summary con aspecto de botón principal; con el formulario abierto se ve hueco.
            El hover del estado abierto va aparte: si no, el fondo tomate del hover
            «cerrado» quedaba debajo del texto tomate del «abierto» (ilegible). */}
        <summary
          className={`inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-campo border border-transparent bg-tomate px-5 font-bold text-white hover:bg-tomate-oscuro group-open:border-tomate group-open:bg-transparent group-open:text-tomate group-open:hover:bg-tomate/10 dark:bg-tomate-claro dark:text-cafe dark:hover:bg-tomate-claro-hover dark:group-open:border-tomate-claro dark:group-open:bg-transparent dark:group-open:text-tomate-claro dark:group-open:hover:bg-tomate-claro/10 [&::-webkit-details-marker]:hidden ${FOCO}`}
        >
          <span className="group-open:hidden">+ Add recipe</span>
          <span className="hidden group-open:inline">✕ Close form</span>
        </summary>
        {/* Al cerrarlo, el formulario no se desmonta: lo escrito no se pierde */}
        <FormularioReceta />
      </details>

      <ListaMisRecetas />
    </>
  );
}
