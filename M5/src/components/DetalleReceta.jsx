import { useEffect } from 'react';
import { Boton } from './Boton';
import { FOCO, TEXTO_SUAVE } from '../estilos';

export function DetalleReceta({ receta, esFavorita, onAlternarFavorita, onCerrar }) {
  // Escuchar el teclado es un sistema externo a React: efecto con limpieza,
  // para no dejar el listener vivo cuando se cierra el detalle.
  useEffect(() => {
    const alPulsarTecla = (evento) => {
      if (evento.key === 'Escape') onCerrar();
    };
    window.addEventListener('keydown', alPulsarTecla);
    return () => window.removeEventListener('keydown', alPulsarTecla);
  }, [onCerrar]);

  return (
    // El modal sí es un elemento superpuesto de verdad: fixed sobre toda la página.
    // Grid + place-items-center lo centra; el padding deja ver el fondo en móvil.
    <div className="fixed inset-0 z-10 grid place-items-center bg-black/60 p-3 sm:p-6" onClick={onCerrar}>
      <article
        className="max-h-full w-full max-w-2xl overflow-y-auto rounded-ficha bg-ficha p-4 text-tinta shadow-hoja sm:p-6 dark:bg-cafe-ficha dark:text-crema"
        role="dialog"
        aria-modal="true"
        aria-label={receta.nombre}
        onClick={(evento) => evento.stopPropagation()}
      >
        {/* sticky: el botón de cerrar sigue a la vista aunque bajes por la receta */}
        <div className="sticky top-0 z-10 flex justify-end pb-2">
          <button
            type="button"
            className={`grid size-11 cursor-pointer place-items-center rounded-full border border-borde-fuerte bg-ficha text-lg shadow-ficha hover:bg-papel dark:border-borde-noche-fuerte dark:bg-cafe-campo dark:hover:bg-cafe ${FOCO}`}
            onClick={onCerrar}
            aria-label="Close"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        <img src={receta.imagen} alt={receta.nombre} className="aspect-video w-full rounded-xs object-cover" />
        <h2 className="mt-4 font-display text-2xl leading-tight font-semibold sm:text-3xl">{receta.nombre}</h2>
        <p className={`mt-2 flex flex-wrap items-center gap-2 ${TEXTO_SUAVE}`}>
          <span className="rounded-full border border-current px-2.5 text-sm font-bold text-salvia-oscura dark:text-salvia-clara">
            {receta.categoria}
          </span>
          {receta.origen}
        </p>
        <Boton variante="secundario" className="mt-4" onClick={() => onAlternarFavorita(receta)}>
          {esFavorita ? '★ Remove from favorites' : '☆ Save to favorites'}
        </Boton>

        <h3 className="mt-6 mb-2 font-display text-xl font-semibold">Ingredients ({receta.ingredientes.length})</h3>
        {/* Grid: una columna en móvil, dos desde sm. Cada fila es flex (nombre a la izquierda, medida a la derecha). */}
        <ul className="grid gap-x-6 sm:grid-cols-2">
          {receta.ingredientes.map((ingrediente) => (
            <li
              key={ingrediente.posicion}
              className="flex justify-between gap-4 border-b border-dashed border-borde-fuerte py-1.5 dark:border-borde-noche-fuerte"
            >
              <span>{ingrediente.nombre}</span>
              <span className={`text-right ${TEXTO_SUAVE}`}>{ingrediente.medida}</span>
            </li>
          ))}
        </ul>

        <h3 className="mt-6 mb-2 font-display text-xl font-semibold">Instructions</h3>
        <p className="leading-relaxed whitespace-pre-line">{receta.instrucciones}</p>
      </article>
    </div>
  );
}
