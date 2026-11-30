import { retrasoEntrada } from '../estilos';

// Cada receta es una ficha de recetario: borde discontinuo, casi recta,
// la categoría como etiqueta y, al pasar el ratón, se levanta un poco.
// Al aparecer, entra subiendo, un poco después que la ficha anterior (posicion).
export function TarjetaReceta({ receta, posicion = 0, esFavorita, onAbrir, onAlternarFavorita }) {
  return (
    <article
      className="relative rounded-ficha border-2 border-dashed border-borde-fuerte bg-ficha p-3 shadow-ficha hover:shadow-ficha-alzada motion-safe:animate-entrada motion-safe:transition motion-safe:hover:-translate-y-1 dark:border-borde-noche-fuerte dark:bg-cafe-ficha dark:shadow-ficha-noche"
      style={retrasoEntrada(posicion)}
    >
      <button
        type="button"
        className="block w-full cursor-pointer rounded-xs text-left focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-tinta-suave dark:focus-visible:outline-crema-suave"
        onClick={() => onAbrir(receta.id)}
      >
        <img src={receta.imagen} alt={receta.nombre} loading="lazy" className="aspect-4/3 w-full rounded-xs object-cover" />
        <span className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-tinta-suave dark:text-crema-suave">
          <span className="rounded-full border border-current px-2.5 text-xs font-bold text-salvia-oscura dark:text-salvia-clara">
            {receta.categoria}
          </span>
          {receta.origen}
        </span>
        <h2 className="mt-1.5 font-display text-lg leading-snug font-semibold text-tinta dark:text-crema">
          {receta.nombre}
        </h2>
      </button>

      {/* La estrella va superpuesta a la foto (este sí es un caso real de absolute).
          No depende solo del color: cambia de ☆ a ★ y lleva aria-pressed. */}
      <button
        type="button"
        className={`absolute top-5 right-5 grid size-11 cursor-pointer place-items-center rounded-full border text-xl leading-none shadow-ficha focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tinta-suave dark:focus-visible:outline-crema-suave ${
          esFavorita
            ? 'border-tomate bg-tomate text-white dark:border-tomate-claro dark:bg-tomate-claro dark:text-cafe'
            : 'border-borde-fuerte bg-ficha text-tomate hover:bg-papel dark:border-borde-noche-fuerte dark:bg-cafe-ficha dark:text-tomate-claro dark:hover:bg-cafe-campo'
        }`}
        onClick={() => onAlternarFavorita(receta)}
        aria-label={esFavorita ? 'Remove from favorites' : 'Add to favorites'}
        aria-pressed={esFavorita}
      >
        {esFavorita ? '★' : '☆'}
      </button>
    </article>
  );
}
