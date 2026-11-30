const PESTANAS = [
  { id: 'resultados', texto: 'Results' },
  { id: 'favoritas', texto: '★ Favorites' },
  { id: 'mias', texto: '✍️ My recipes' },
];

// Clases comunes a todas las pestañas: separadores de cuaderno (solo redondeadas arriba).
const BASE =
  'min-h-11 cursor-pointer rounded-t-pestana border border-b-0 px-2 py-2 text-sm leading-tight focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tinta-suave sm:px-4 sm:text-base dark:focus-visible:outline-crema-suave';

// La activa no se distingue solo por el color: lleva una banda tomate arriba,
// va en negrita, sobre fondo de ficha y con sombra (parece que sobresale).
const ACTIVA =
  'border-t-4 border-borde-fuerte border-t-tomate bg-ficha font-bold text-tinta shadow-ficha dark:border-borde-noche-fuerte dark:border-t-tomate-claro dark:bg-cafe-ficha dark:text-crema dark:shadow-ficha-noche';

const INACTIVA =
  'border-borde bg-papel text-tinta-suave hover:bg-ficha hover:text-tinta dark:border-borde-noche dark:bg-cafe dark:text-crema-suave dark:hover:bg-cafe-ficha dark:hover:text-crema';

export function Pestanas({ vista, totalFavoritas, onCambiar }) {
  return (
    // Grid de 3 columnas iguales en móvil (no caben en una fila a 360px);
    // desde sm: pasan a flex, cada una con su ancho. flex-1 estira la línea de abajo.
    <nav className="grid min-w-0 flex-1 basis-full grid-cols-3 items-end gap-1 border-b-2 border-borde-fuerte sm:flex sm:basis-auto dark:border-borde-noche-fuerte">
      {PESTANAS.map((pestana) => (
        <button
          key={pestana.id}
          type="button"
          className={`${BASE} ${pestana.id === vista ? ACTIVA : INACTIVA}`}
          aria-pressed={pestana.id === vista}
          onClick={() => onCambiar(pestana.id)}
        >
          {pestana.texto}
          {pestana.id === 'favoritas' && ` (${totalFavoritas})`}
        </button>
      ))}
    </nav>
  );
}
