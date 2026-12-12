import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { DetalleReceta } from '@/components/DetalleReceta';
import { filtroDeCategoria } from '@/lib/filtros';
import { pedirReceta } from '@/lib/mealdb';
import { crearSlug, idDesdeSlug } from '@/lib/slug';
import { FOCO } from '@/lib/estilos';

// RUTA DINÁMICA /recetas/[slug] (Server Component async).
// El slug es «52772-teriyaki-chicken-casserole»: el id de TheMealDB delante y el
// nombre detrás para que la URL se lea. En Next 16, params es una Promise.

// Pide la receta del slug o devuelve null si el slug no trae id o el id no existe.
// pedirReceta usa cache() de React: aunque esta función se llama dos veces
// (metadatos y página), a TheMealDB solo se le pide una vez por visita.
async function recetaDelSlug(slug: string) {
  const id = idDesdeSlug(slug);
  if (!id) return null; // «/recetas/abc»: ni siquiera se pregunta a TheMealDB
  return pedirReceta(id);
}

// El título de la pestaña es el nombre de la receta: «Teriyaki Chicken Casserole · Recipe Box».
export async function generateMetadata({ params }: PageProps<'/recetas/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const receta = await recetaDelSlug(slug);
  if (!receta) return { title: 'Recipe not found' };
  return {
    title: receta.nombre,
    description: `${receta.categoria} recipe${receta.origen ? ` from ${receta.origen}` : ''}: ${receta.ingredientes.length} ingredients.`,
    openGraph: { images: [receta.imagen] },
  };
}

export default async function PaginaReceta({ params }: PageProps<'/recetas/[slug]'>) {
  const { slug } = await params;
  const receta = await recetaDelSlug(slug);

  // Sin id o id inexistente → notFound() pinta recetas/[slug]/not-found.tsx con
  // estado 404 DE VERDAD. Es de verdad porque ningún loading.tsx envuelve esta
  // ruta (el del listado está en el grupo (listado)), así que la respuesta no ha
  // empezado a enviarse cuando se sabe que la receta no existe (trampa 3).
  if (!receta) notFound();

  // Si el id existe pero el nombre de la URL no es el suyo (/recetas/52772-loquesea),
  // se redirige a la URL buena con un 308 (permanente): solo hay una dirección por receta.
  const slugCorrecto = crearSlug(receta.id, receta.nombre);
  if (slug !== slugCorrecto) permanentRedirect(`/recetas/${slugCorrecto}`);

  return (
    <>
      <Link
        href={{ pathname: '/recetas', query: filtroDeCategoria(receta.categoria) }}
        className={`mb-4 inline-flex min-h-11 items-center gap-1 rounded-campo font-medium text-tomate-oscuro underline underline-offset-4 hover:text-tomate dark:text-tomate-claro dark:hover:text-tomate-claro-hover ${FOCO}`}
      >
        <span aria-hidden="true">←</span> More {receta.categoria.toLowerCase()} recipes
      </Link>
      <DetalleReceta receta={receta} />
    </>
  );
}
