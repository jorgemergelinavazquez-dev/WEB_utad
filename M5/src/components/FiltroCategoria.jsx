// Las categorías no son estado: se calculan en App a partir de la lista visible.
export function FiltroCategoria({ categorias, valor, onCambiar }) {
  return (
    <label className="flex items-center gap-2 pb-2 text-tinta-suave dark:text-crema-suave">
      Category
      <select
        value={valor}
        onChange={(evento) => onCambiar(evento.target.value)}
        className="h-11 cursor-pointer rounded-campo border border-borde-fuerte bg-campo px-3 text-tinta focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tinta-suave dark:border-borde-noche-fuerte dark:bg-cafe-campo dark:text-crema dark:focus-visible:outline-crema-suave"
      >
        <option value="todas">All</option>
        {categorias.map((categoria) => (
          <option key={categoria} value={categoria}>
            {categoria}
          </option>
        ))}
      </select>
    </label>
  );
}
