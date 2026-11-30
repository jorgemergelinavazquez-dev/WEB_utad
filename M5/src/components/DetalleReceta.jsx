import { useEffect, useRef } from 'react';
import { Boton } from './Boton';
import { FOCO, TEXTO_SUAVE } from '../estilos';

// El detalle usa el elemento nativo <dialog> abierto con showModal(). El navegador ya hace
// lo que un modal accesible necesita: mete el foco dentro, no deja que Tab salga a la página
// de detrás (la vuelve inerte) y cierra con Escape. Por eso ya no hace falta escuchar el teclado.
export function DetalleReceta({ receta, esFavorita, onAlternarFavorita, onCerrar }) {
  const dialogo = useRef(null);
  const anterior = useRef(null); // el botón que abrió el detalle, para devolverle el foco

  // Abrir el <dialog> es hablar con el DOM (sistema externo a React): efecto.
  useEffect(() => {
    // Solo la primera vez: en desarrollo (StrictMode) el efecto se ejecuta dos veces.
    if (!anterior.current) anterior.current = document.activeElement;
    const elemento = dialogo.current;
    if (!elemento.open) elemento.showModal();
    // Al desmontar, el foco vuelve a la tarjeta que se pulsó (si no, se pierde al principio de la página).
    return () => anterior.current?.focus();
  }, []);

  // Clic en el fondo oscuro: el destino del clic es el propio <dialog> (el contenido va en un div aparte).
  const alPulsarFondo = (evento) => {
    if (evento.target === evento.currentTarget) onCerrar();
  };

  return (
    // backdrop: pinta el fondo oscuro que el navegador pone detrás del modal.
    // w-2xl es el ancho deseado; en móvil el propio navegador lo limita al ancho de la pantalla con margen.
    <dialog
      ref={dialogo}
      aria-label={receta.nombre}
      onClose={onCerrar}
      onClick={alPulsarFondo}
      className="m-auto w-2xl rounded-ficha bg-ficha p-0 text-tinta shadow-hoja backdrop:bg-black/60 dark:bg-cafe-ficha dark:text-crema"
    >
      <div className="p-4 sm:p-6">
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
      </div>
    </dialog>
  );
}
