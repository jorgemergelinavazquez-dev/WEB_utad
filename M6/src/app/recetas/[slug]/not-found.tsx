import type { Metadata } from 'next';
import Link from 'next/link';
import { FOCO, TEXTO_SUAVE } from '@/lib/estilos';

// Al llamar a notFound(), Next descarta los metadatos de la página (el
// generateMetadata de [slug]), así que el título de la pestaña va aquí.
export const metadata: Metadata = { title: 'Recipe not found' };

// Se pinta SOLO cuando /recetas/[slug]/page.tsx llama a notFound(): un slug sin
// id («/recetas/abc») o un id que TheMealDB no conoce («/recetas/99999»).
// Las URL que no existen en ninguna ruta van al not-found.tsx raíz.
// Queda dentro del layout de /recetas, así que la barra de categorías sigue ahí.
export default function RecetaNoEncontrada() {
  return (
    <section className="my-12 flex flex-col items-center gap-4 text-center">
      <p className="text-5xl" aria-hidden="true">
        🍽️
      </p>
      <h1 className="font-display text-3xl font-semibold text-tinta dark:text-crema">This recipe doesn’t exist</h1>
      <p className={`max-w-prose text-lg ${TEXTO_SUAVE}`}>
        Maybe the link is broken or the recipe was removed. Try one of these instead:
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/recetas"
          className={`inline-flex min-h-11 items-center rounded-campo bg-tomate px-5 font-bold text-white hover:bg-tomate-oscuro dark:bg-tomate-claro dark:text-cafe dark:hover:bg-tomate-claro-hover ${FOCO}`}
        >
          Browse recipes
        </Link>
        <Link
          href="/recetas/aleatoria"
          prefetch={false}
          className={`inline-flex min-h-11 items-center gap-2 rounded-campo border border-tomate px-4 font-bold text-tomate hover:bg-tomate/10 dark:border-tomate-claro dark:text-tomate-claro dark:hover:bg-tomate-claro/10 ${FOCO}`}
        >
          <span aria-hidden="true">🎲</span> Surprise me
        </Link>
      </div>
    </section>
  );
}
