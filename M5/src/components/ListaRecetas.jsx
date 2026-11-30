import { TarjetaReceta } from './TarjetaReceta';

export function ListaRecetas({ recetas, idsFavoritas, mensajeVacio, onAbrir, onAlternarFavorita }) {
  if (recetas.length === 0) {
    return <p className="my-12 text-center text-lg text-tinta-suave dark:text-crema-suave">{mensajeVacio}</p>;
  }

  return (
    // Grid (dos dimensiones): 1 columna en móvil, 2 desde sm, 3 desde md y 4 desde xl.
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {recetas.map((receta, posicion) => (
        <TarjetaReceta
          key={receta.id}
          posicion={posicion}
          receta={receta}
          esFavorita={idsFavoritas.has(receta.id)}
          onAbrir={onAbrir}
          onAlternarFavorita={onAlternarFavorita}
        />
      ))}
    </section>
  );
}
