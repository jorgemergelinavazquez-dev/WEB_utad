import { Suspense } from 'react';
import { ResumenCatalogo } from '@/components/ResumenCatalogo';

// LAYOUT ANIDADO de /recetas (Server Component).
// Envuelve el listado y el detalle de cada receta y se queda puesto al navegar
// entre ellos (no se vuelve a pintar).
//
// El resumen del catálogo va en <Suspense>: el layout no espera a TheMealDB.
// Antes el layout hacía «await pedirCatalogo()» y eso tenía dos problemas:
// el detalle de una receta dependía de descargar el catálogo entero, y si
// TheMealDB fallaba, /recetas/abc daba 500 en vez de 404.
// El fallback reserva la altura de la línea para que la página no salte.
export default function LayoutRecetas({ children }: LayoutProps<'/recetas'>) {
  return (
    <>
      <Suspense fallback={<p className="mb-6 h-5" aria-hidden="true" />}>
        <ResumenCatalogo />
      </Suspense>
      {children}
    </>
  );
}
