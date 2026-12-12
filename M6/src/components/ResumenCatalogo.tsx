import { unstable_rethrow } from 'next/navigation';
import { pedirCatalogo } from '@/lib/mealdb';
import { TEXTO_SUAVE } from '@/lib/estilos';

// Server Component async: «📖 791 recipes from 37 cuisines».
// Lo pinta el layout de /recetas DENTRO de un <Suspense>, así que llega por
// streaming y no retrasa ni condiciona la página que va debajo.
//
// Es un adorno: si el catálogo falla, no pinta nada en vez de lanzar el error.
// Si lo lanzara, error.tsx taparía también el detalle de una receta que sí se
// puede enseñar, y /recetas/abc daría 500 en vez de 404 (pasó en el paso 6).
export async function ResumenCatalogo() {
  let catalogo;
  try {
    catalogo = await pedirCatalogo();
  } catch (error) {
    unstable_rethrow(error); // las señales internas de Next, siempre hacia arriba
    return null;
  }

  const cocinas = new Set(catalogo.map((receta) => receta.origen).filter((origen) => origen && origen !== 'Unknown'));
  return (
    <p className={`mb-6 text-center text-sm ${TEXTO_SUAVE}`}>
      <span aria-hidden="true">📖 </span>
      {catalogo.length} recipes from {cocinas.size} cuisines, fresh from TheMealDB every day
    </p>
  );
}
