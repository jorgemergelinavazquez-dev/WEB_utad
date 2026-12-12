'use client';
// Client Component: lee y escribe localStorage y responde a onClick.
// Va dentro de TarjetaReceta y DetalleReceta, que son Server Components: les
// basta con pasarle la receta (un objeto plano, serializable), nunca una función.

import { alternarFavorita, useFavoritas } from '@/lib/favoritas';
import type { RecetaResumen } from '@/lib/mealdb-transformar';
import { FOCO } from '@/lib/estilos';

type Props = { receta: RecetaResumen; variante?: 'tarjeta' | 'detalle' };

// Botón de alternar (toggle): el nombre accesible NO cambia y el estado lo dice
// aria-pressed («Save X to favorites, pressed»). Tampoco depende solo del color:
// la estrella pasa de ☆ a ★.
export function BotonFavorito({ receta, variante = 'tarjeta' }: Props) {
  const { favoritas, cargadas } = useFavoritas();
  const esFavorita = favoritas.some((favorita) => favorita.id === receta.id);

  // Antes de hidratar no se sabe si es favorita (el servidor no ve localStorage).
  // En vez de pintar una ☆ que luego cambia a ★, el botón ocupa su sitio pero es
  // invisible: visibility hidden también lo saca del Tab y del lector de pantalla.
  const oculto = cargadas ? '' : 'invisible';

  if (variante === 'detalle') {
    return (
      <button
        type="button"
        onClick={() => alternarFavorita(receta)}
        aria-pressed={esFavorita}
        className={`mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-campo border border-tomate px-4 font-bold text-tomate hover:bg-tomate/10 aria-pressed:bg-tomate aria-pressed:text-white dark:border-tomate-claro dark:text-tomate-claro dark:hover:bg-tomate-claro/10 dark:aria-pressed:bg-tomate-claro dark:aria-pressed:text-cafe ${FOCO} ${oculto}`}
      >
        <span aria-hidden="true">{esFavorita ? '★' : '☆'}</span> Favorite
      </button>
    );
  }

  return (
    // La estrella va superpuesta a la foto de la ficha (un caso real de absolute).
    <button
      type="button"
      onClick={() => alternarFavorita(receta)}
      aria-pressed={esFavorita}
      aria-label={`Save ${receta.nombre} to favorites`}
      className={`absolute top-5 right-5 grid size-11 cursor-pointer place-items-center rounded-full border text-xl leading-none shadow-ficha ${FOCO} ${
        esFavorita
          ? 'border-tomate bg-tomate text-white dark:border-tomate-claro dark:bg-tomate-claro dark:text-cafe'
          : 'border-borde-fuerte bg-ficha text-tomate hover:bg-papel dark:border-borde-noche-fuerte dark:bg-cafe-ficha dark:text-tomate-claro dark:hover:bg-cafe-campo'
      } ${oculto}`}
    >
      <span aria-hidden="true">{esFavorita ? '★' : '☆'}</span>
    </button>
  );
}
