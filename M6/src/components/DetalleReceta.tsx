import Link from 'next/link';
import { BotonFavorito } from '@/components/BotonFavorito';
import type { Receta } from '@/lib/mealdb-transformar';
import { filtroDeCategoria } from '@/lib/filtros';
import { FOCO, TEXTO_SUAVE } from '@/lib/estilos';

// Server Component. En la M5 era un modal (<dialog> con useEffect, useRef y
// onClick para cerrarlo); ahora es el contenido de la página /recetas/[slug]:
// sin estado ni eventos, así que no necesita 'use client'. Cerrar = volver atrás.
export function DetalleReceta({ receta }: { receta: Receta }) {
  return (
    <article className="rounded-ficha border-2 border-dashed border-borde-fuerte bg-ficha p-4 shadow-ficha sm:p-6 dark:border-borde-noche-fuerte dark:bg-cafe-ficha dark:shadow-ficha-noche">
      {/* Grid: foto encima en móvil; desde md, foto a la izquierda y datos a la derecha */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* alt vacío: el nombre de la receta es el <h1> que va justo al lado */}
        <img src={receta.imagen} alt="" className="aspect-square w-full rounded-xs object-cover shadow-ficha" />

        <div>
          <p className={`flex flex-wrap items-center gap-2 ${TEXTO_SUAVE}`}>
            <Link
              // La etiqueta lleva al filtro que corresponde (Beef → Ingredients: Beef...)
              href={{ pathname: '/recetas', query: filtroDeCategoria(receta.categoria) }}
              className={`rounded-full border border-current px-2.5 text-sm font-bold text-salvia-oscura hover:bg-salvia-oscura/10 dark:text-salvia-clara dark:hover:bg-salvia-clara/10 ${FOCO}`}
            >
              {receta.categoria}
            </Link>
            {receta.origen}
          </p>
          <h1 className="mt-2 font-display text-3xl leading-tight font-semibold text-tinta sm:text-4xl dark:text-crema">
            {receta.nombre}
          </h1>
          {/* La única hoja Client del detalle. Recibe solo lo que guarda (sin instrucciones). */}
          <BotonFavorito
            variante="detalle"
            receta={{ id: receta.id, nombre: receta.nombre, imagen: receta.imagen, categoria: receta.categoria, origen: receta.origen }}
          />

          <h2 className="mt-6 mb-2 font-display text-xl font-semibold">Ingredients ({receta.ingredientes.length})</h2>
          {/* Cada fila es flex: nombre a la izquierda y medida a la derecha */}
          <ul>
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
        </div>
      </div>

      <h2 className="mt-8 mb-2 font-display text-xl font-semibold">Instructions</h2>
      {/* pre-line respeta los saltos de línea que trae TheMealDB entre pasos */}
      <p className="max-w-prose leading-relaxed whitespace-pre-line">{receta.instrucciones}</p>
    </article>
  );
}
