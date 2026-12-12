import { pedirCatalogo } from '@/lib/mealdb';
import { TEXTO_SUAVE } from '@/lib/estilos';

// LAYOUT ANIDADO de /recetas (Server Component async).
// Envuelve el listado y el detalle de cada receta y se queda puesto al navegar
// entre ellos. Pide el catálogo en el servidor para enseñar cuántas recetas y
// cocinas hay. La página del listado pide el mismo catálogo, pero gracias a
// cache() de React (y a la caché de fetch) a TheMealDB solo se le pide una vez.
export default async function LayoutRecetas({ children }: LayoutProps<'/recetas'>) {
  const catalogo = await pedirCatalogo();
  const cocinas = new Set(catalogo.map((receta) => receta.origen).filter((origen) => origen && origen !== 'Unknown'));

  return (
    <>
      <p className={`mb-6 text-center text-sm ${TEXTO_SUAVE}`}>
        <span aria-hidden="true">📖 </span>
        {catalogo.length} recipes from {cocinas.size} cuisines, fresh from TheMealDB every day
      </p>
      {children}
    </>
  );
}
