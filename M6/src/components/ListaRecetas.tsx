import type { RecetaResumen } from '@/lib/mealdb-transformar';
import { Estado } from '@/components/Estado';
import { TarjetaReceta } from '@/components/TarjetaReceta';

// Sin 'use client': en el listado es Server Component (recibe las recetas ya
// pedidas y solo las coloca) y ListaFavoritas (Client) también lo reutiliza.
type Props = {
  recetas: RecetaResumen[];
  mensajeVacio: string;
};

export function ListaRecetas({ recetas, mensajeVacio }: Props) {
  if (recetas.length === 0) {
    return <Estado>{mensajeVacio}</Estado>;
  }

  return (
    // Grid (dos dimensiones): 1 columna en móvil, 2 desde sm, 3 desde md y 4 desde xl.
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
      {recetas.map((receta, posicion) => (
        <li key={receta.id} className="grid">
          <TarjetaReceta receta={receta} posicion={posicion} />
        </li>
      ))}
    </ul>
  );
}
