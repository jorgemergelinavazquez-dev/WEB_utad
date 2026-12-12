'use client';
// Client Component: el número de favoritas sale de localStorage.
// Va dentro de la pestaña «Favorites» de Navegacion (Server), como children.

import { useFavoritas } from '@/lib/favoritas';

export function ContadorFavoritas() {
  const { favoritas, cargadas } = useFavoritas();
  // Hasta hidratar, o sin favoritas, no se pinta nada (ni un «(0)» que luego cambia).
  if (!cargadas || favoritas.length === 0) return null;
  return <> ({favoritas.length})</>;
}
