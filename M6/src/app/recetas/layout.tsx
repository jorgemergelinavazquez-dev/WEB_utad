import { BarraCategorias } from '@/components/BarraCategorias';
import { pedirCategorias } from '@/lib/mealdb';

// LAYOUT ANIDADO de /recetas (Server Component async).
// Envuelve el listado y el detalle de cada receta: la barra de categorías se pide
// en el servidor (con caché de un día) y se queda puesta al navegar entre
// /recetas?categoria=... y /recetas/[slug], sin volver a pintarse.
export default async function LayoutRecetas({ children }: LayoutProps<'/recetas'>) {
  const categorias = await pedirCategorias();

  return (
    <>
      <BarraCategorias categorias={categorias} />
      {children}
    </>
  );
}
