import type { Metadata } from 'next';
import Link from 'next/link';
import { FOCO, TEXTO_SUAVE } from '@/lib/estilos';

// 404 de cualquier URL que no existe en ninguna ruta (/loquesea, /recetas/a/b...).
// Sin este archivo saldría la página 404 genérica de Next, sin el diseño de la app.
// Server Component: se pinta dentro del layout raíz (cabecera, tema y navegación).
// Las recetas que no existen tienen su propio 404 en recetas/[slug]/not-found.tsx.
export const metadata: Metadata = { title: 'Page not found' };

export default function PaginaNoEncontrada() {
  return (
    <section className="my-12 flex flex-col items-center gap-4 text-center">
      <p className="font-display text-7xl font-bold text-tomate dark:text-tomate-claro" aria-hidden="true">
        404
      </p>
      <h1 className="font-display text-3xl font-semibold text-tinta dark:text-crema">This page isn’t on the menu</h1>
      <p className={`max-w-prose text-lg ${TEXTO_SUAVE}`}>
        The address may be mistyped, or the page has moved. Let’s get you back to something tasty.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/recetas"
          className={`inline-flex min-h-11 items-center rounded-campo bg-tomate px-5 font-bold text-white hover:bg-tomate-oscuro dark:bg-tomate-claro dark:text-cafe dark:hover:bg-tomate-claro-hover ${FOCO}`}
        >
          Browse recipes
        </Link>
        <Link
          href="/"
          className={`inline-flex min-h-11 items-center rounded-campo border border-tomate px-4 font-bold text-tomate hover:bg-tomate/10 dark:border-tomate-claro dark:text-tomate-claro dark:hover:bg-tomate-claro/10 ${FOCO}`}
        >
          Back to the start
        </Link>
      </div>
    </section>
  );
}
