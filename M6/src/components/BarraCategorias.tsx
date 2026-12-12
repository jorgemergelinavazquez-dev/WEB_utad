import Link from 'next/link';
import { Suspense } from 'react';
import { EnlaceCategoria } from '@/components/EnlaceCategoria';
import { CHAPA, CHAPA_INACTIVA, TEXTO_SUAVE } from '@/lib/estilos';

// Server Component: recibe las categorías ya pedidas por el layout.
// A EnlaceCategoria (Client) solo le pasa un texto, nunca funciones.

// En móvil, una sola fila que se desliza de lado (si no, las 14 chapas ocupan
// media pantalla antes de las recetas); desde sm se reparten en varias líneas.
// El padding deja sitio al contorno del foco, que overflow recortaría.
const LISTA = 'flex gap-2 overflow-x-auto p-1 pb-2 sm:flex-wrap sm:overflow-visible';
export function BarraCategorias({ categorias }: { categorias: string[] }) {
  return (
    <nav aria-labelledby="titulo-categorias" className="mb-7">
      <h2 id="titulo-categorias" className={`mb-3 text-sm font-bold tracking-wide uppercase ${TEXTO_SUAVE}`}>
        Browse by category
      </h2>
      {/* Mientras se resuelve useSearchParams se pinta la misma barra sin marcar
          ninguna: así el contenido no salta y los enlaces ya funcionan. */}
      <Suspense fallback={<Chapas categorias={categorias} />}>
        <ul className={LISTA}>
          {categorias.map((categoria) => (
            <li key={categoria} className="shrink-0">
              <EnlaceCategoria categoria={categoria} />
            </li>
          ))}
        </ul>
      </Suspense>
    </nav>
  );
}

function Chapas({ categorias }: { categorias: string[] }) {
  return (
    <ul className={LISTA}>
      {categorias.map((categoria) => (
        <li key={categoria} className="shrink-0">
          <Link href={{ pathname: '/recetas', query: { categoria } }} className={`${CHAPA} ${CHAPA_INACTIVA}`}>
            {categoria}
          </Link>
        </li>
      ))}
    </ul>
  );
}
