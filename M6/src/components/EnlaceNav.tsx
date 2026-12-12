'use client';
// Client Component: necesita usePathname() para saber qué pestaña es la actual.
// Es solo la hoja: la barra (Navegacion) sigue siendo Server Component.

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FOCO } from '@/lib/estilos';

// Pestañas como separadores de cuaderno (de la M5): solo redondeadas arriba.
const BASE = `min-h-11 rounded-t-pestana border border-b-0 px-2 py-2 text-center text-sm leading-tight sm:px-4 sm:text-base ${FOCO}`;

// La actual no se distingue solo por el color: banda tomate arriba, negrita,
// fondo de ficha y sombra (parece que sobresale).
const ACTIVA =
  'border-t-4 border-borde-fuerte border-t-tomate bg-ficha font-bold text-tinta shadow-ficha dark:border-borde-noche-fuerte dark:border-t-tomate-claro dark:bg-cafe-ficha dark:text-crema dark:shadow-ficha-noche';

const INACTIVA =
  'border-borde bg-papel text-tinta-suave hover:bg-ficha hover:text-tinta dark:border-borde-noche dark:bg-cafe dark:text-crema-suave dark:hover:bg-cafe-ficha dark:hover:text-crema';

type Props = { href: string; children: React.ReactNode };

export function EnlaceNav({ href, children }: Props) {
  const ruta = usePathname();
  // /recetas/52772-... también cuenta como «Recipes».
  const actual = ruta === href || ruta.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      // aria-current="page" es lo que anuncia el lector de pantalla (en la M5
      // eran botones con aria-pressed; ahora son enlaces de verdad).
      aria-current={actual ? 'page' : undefined}
      className={`${BASE} ${actual ? ACTIVA : INACTIVA}`}
    >
      {children}
    </Link>
  );
}
