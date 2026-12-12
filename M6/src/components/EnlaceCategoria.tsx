'use client';
// Client Component: necesita useSearchParams() para saber qué categoría está
// elegida en la URL (?categoria=Beef). Un layout no recibe searchParams, así que
// la barra (Server) no puede saberlo por sí misma.
// Va envuelto en <Suspense> en BarraCategorias (trampa 4 de Next.js 16).

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { CHAPA, CHAPA_ACTIVA, CHAPA_INACTIVA } from '@/lib/estilos';

export function EnlaceCategoria({ categoria }: { categoria: string }) {
  const ruta = usePathname();
  const parametros = useSearchParams();
  // Solo en el listado y sin búsqueda: con ?q= manda la búsqueda, no la categoría.
  const activa = ruta === '/recetas' && !parametros.get('q') && parametros.get('categoria') === categoria;

  // En móvil la barra es una fila que se desliza de lado: si la activa ha quedado
  // fuera de la vista (p. ej. «Vegetarian», al final), se desliza hasta ella.
  // "nearest" no mueve nada si ya se ve, ni hace scroll vertical de la página.
  const enlace = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    if (activa) enlace.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [activa]);

  return (
    <Link
      ref={enlace}
      href={{ pathname: '/recetas', query: { categoria } }}
      aria-current={activa ? 'page' : undefined}
      className={`${CHAPA} ${activa ? CHAPA_ACTIVA : CHAPA_INACTIVA}`}
    >
      {activa && <span aria-hidden="true">✓&nbsp;</span>}
      {categoria}
    </Link>
  );
}
