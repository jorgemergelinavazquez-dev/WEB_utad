import { redirect } from 'next/navigation';
import { pedirRecetaAleatoria } from '@/lib/mealdb';
import { crearSlug } from '@/lib/slug';

// /recetas/aleatoria — «Surprise me». No pinta nada: pide una receta al azar en
// el servidor y redirige a su página. Las carpetas con nombre fijo ganan a las
// dinámicas, así que esta URL no la coge [slug].
//
// La petición va con cache: 'no-store' (en mealdb.ts), lo que hace la página
// dinámica: se ejecuta en cada visita. Si se guardara, sería siempre la misma.
export default async function RecetaAleatoria() {
  const receta = await pedirRecetaAleatoria();
  if (!receta) {
    // TheMealDB siempre devuelve una; si no, es un fallo suyo → error.tsx.
    throw new Error('TheMealDB did not return a random recipe.');
  }
  // redirect() da un 307 (temporal), NO un 308: la próxima vez esta misma URL
  // tiene que llevar a otra receta, así que el navegador no debe recordarla.
  redirect(`/recetas/${crearSlug(receta.id, receta.nombre)}`);
}
