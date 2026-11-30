// Muestra el tema al que vas a cambiar, no el que tienes puesto.
export function BotonTema({ tema, onAlternar }) {
  const siguiente = tema === 'oscuro' ? 'claro' : 'oscuro';
  const etiqueta = siguiente === 'oscuro' ? 'Dark' : 'Light';

  return (
    <button
      type="button"
      // h-11 = 44px: tamaño mínimo cómodo para tocar con el dedo.
      // El foco usa outline (no ring) porque el modo de alto contraste de Windows
      // respeta los outline y borra las sombras, que es como se pinta ring.
      className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-borde-fuerte bg-ficha px-4 text-sm font-medium text-tinta hover:border-tomate hover:text-tomate focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tinta-suave dark:border-borde-noche-fuerte dark:bg-cafe-ficha dark:text-crema dark:hover:border-tomate-claro dark:hover:text-tomate-claro dark:focus-visible:outline-crema-suave"
      onClick={onAlternar}
      aria-label={`Switch to ${etiqueta.toLowerCase()} theme`}
      title={`Switch to ${etiqueta.toLowerCase()} theme`}
    >
      <span aria-hidden="true">{siguiente === 'oscuro' ? '🌙' : '☀️'}</span> {etiqueta}
    </button>
  );
}
