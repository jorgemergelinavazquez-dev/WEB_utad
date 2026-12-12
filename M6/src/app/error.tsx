'use client';
// error.tsx SIEMPRE es Client Component (lo exige Next): es un «error boundary»
// de React, que solo existe en el navegador, y además tiene un botón con onClick.
//
// Recoge cualquier error inesperado de las páginas y de los layouts anidados
// (por ejemplo, TheMealDB caído o una MEALDB_URL mal puesta: mealdb.ts lanza un
// Error y llega aquí). Se pinta DENTRO del layout raíz, así que la cabecera, el
// tema y la navegación siguen funcionando. Los errores del propio layout raíz
// los recogería global-error.tsx, que no hace falta: ese layout no pide datos.

import Link from 'next/link';
import { useEffect } from 'react';
import { FOCO, TEXTO_SUAVE } from '@/lib/estilos';

type Props = {
  // Lo que se lanzó. Desde un Server Component llega como Error, pero en
  // producción Next cambia el mensaje por uno genérico para no filtrar detalles
  // del servidor; deja un «digest» para encontrar el error real en los logs.
  error: unknown;
  // Next 16.3+: vuelve a PEDIR los datos al servidor y a pintar el segmento.
  // (reset() solo volvería a pintar, sin pedir nada: no arreglaría un fallo de red.)
  retry: () => void;
};

export default function ErrorInesperado({ error, retry }: Props) {
  // Registrar el error es hablar con un sistema externo (la consola o un servicio
  // de errores): para eso sirve un efecto.
  useEffect(() => {
    console.error(error);
  }, [error]);

  const digest = error instanceof Error && 'digest' in error ? String(error.digest) : null;

  return (
    <section role="alert" className="my-12 flex flex-col items-center gap-4 text-center">
      {/* Un Client Component no puede exportar metadata. Si el error viene de
          generateMetadata, la pestaña se quedaría sin título: React 19 coloca
          este <title> en el <head> aunque esté escrito aquí. */}
      <title>Something went wrong · Recipe Box</title>
      <p className="text-5xl" aria-hidden="true">
        🔥
      </p>
      <h1 className="font-display text-3xl font-semibold text-tinta dark:text-crema">Something burnt in the kitchen</h1>
      <p className={`max-w-prose text-lg ${TEXTO_SUAVE}`}>
        We couldn’t get the recipes right now. It’s probably a hiccup on TheMealDB’s side, so give it another go in a
        moment.
      </p>
      {/* En desarrollo se ve el mensaje real para depurar; en producción Next ya lo ha ocultado */}
      {process.env.NODE_ENV === 'development' && error instanceof Error && (
        <p className="text-sm text-error dark:text-error-claro">{error.message}</p>
      )}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className={`inline-flex min-h-11 cursor-pointer items-center rounded-campo bg-tomate px-5 font-bold text-white hover:bg-tomate-oscuro dark:bg-tomate-claro dark:text-cafe dark:hover:bg-tomate-claro-hover ${FOCO}`}
        >
          Try again
        </button>
        <Link
          href="/"
          className={`inline-flex min-h-11 items-center rounded-campo border border-tomate px-4 font-bold text-tomate hover:bg-tomate/10 dark:border-tomate-claro dark:text-tomate-claro dark:hover:bg-tomate-claro/10 ${FOCO}`}
        >
          Back to the start
        </Link>
      </div>
      {digest && <p className={`text-xs ${TEXTO_SUAVE}`}>Error code: {digest}</p>}
    </section>
  );
}
