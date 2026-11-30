import { useState } from 'react';

// El texto que se está escribiendo solo le importa a este componente,
// así que su estado vive aquí. A App solo le llega al pulsar "Buscar".
export function Buscador({ onBuscar, onSorpresa }) {
  const [texto, setTexto] = useState('');

  const enviar = (evento) => {
    evento.preventDefault();
    const limpio = texto.trim();
    if (limpio) onBuscar(limpio);
  };

  return (
    // Flex en una dimensión: campo + Search juntos y el sello al lado.
    // Con flex-wrap, en móvil el sello baja a su propia fila sin media queries.
    <form className="flex w-full max-w-2xl flex-wrap items-center justify-center gap-4" onSubmit={enviar}>
      <div className="flex min-w-0 flex-1 basis-72 gap-2">
        <input
          type="search"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          placeholder="e.g. chicken, pasta, cake…"
          aria-label="Dish name"
          className="h-11 min-w-0 flex-1 rounded-campo border border-borde-fuerte bg-campo px-3 text-base text-tinta placeholder:text-tinta-suave focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tinta-suave dark:border-borde-noche-fuerte dark:bg-cafe-campo dark:text-crema dark:placeholder:text-crema-suave dark:focus-visible:outline-crema-suave"
        />
        <button
          type="submit"
          className="h-11 shrink-0 cursor-pointer rounded-campo bg-tomate px-5 font-bold text-white hover:bg-tomate-oscuro focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tinta-suave dark:bg-tomate-claro dark:text-cafe dark:hover:bg-tomate-claro-hover dark:focus-visible:outline-crema-suave"
        >
          Search
        </button>
      </div>

      {/* «Surprise me» como un sello de tinta: redondo, borde discontinuo y un poco girado.
          Al pasar el ratón se endereza (solo si el usuario no ha pedido menos movimiento). */}
      <button
        type="button"
        onClick={onSorpresa}
        className="grid size-21 shrink-0 -rotate-8 cursor-pointer place-items-center content-center rounded-full border-2 border-dashed border-tomate bg-ficha font-display text-sm leading-tight font-semibold text-tomate shadow-ficha hover:bg-tomate hover:text-white focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tinta-suave motion-safe:transition-transform motion-safe:hover:rotate-0 motion-safe:hover:scale-105 dark:border-tomate-claro dark:bg-cafe-ficha dark:text-tomate-claro dark:hover:bg-tomate-claro dark:hover:text-cafe dark:focus-visible:outline-crema-suave"
      >
        <span aria-hidden="true">🎲</span>
        Surprise me
      </button>
    </form>
  );
}
