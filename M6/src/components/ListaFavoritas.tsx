'use client';
// Client Component: las favoritas solo están en localStorage, que el servidor no puede leer.

import { Estado } from '@/components/Estado';
import { ListaRecetas } from '@/components/ListaRecetas';
import { useFavoritas } from '@/lib/favoritas';

export function ListaFavoritas() {
  const { favoritas, cargadas } = useFavoritas();

  // Hasta hidratar no se sabe qué hay guardado: mejor «cargando» que un «no tienes
  // favoritas» falso durante un instante.
  if (!cargadas) return <Estado role="status">Loading your favorites…</Estado>;

  // ListaRecetas y TarjetaReceta no llevan 'use client', pero al importarlos desde
  // aquí también se ejecutan en el navegador: no usan nada exclusivo del servidor.
  // Al quitar una estrella aquí, la ficha desaparece al momento.
  return <ListaRecetas recetas={favoritas} mensajeVacio="No favorites yet. Tap ☆ on any recipe to keep it here." />;
}
