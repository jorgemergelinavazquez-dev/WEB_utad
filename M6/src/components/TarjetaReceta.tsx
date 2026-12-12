import Link from 'next/link';
import { BotonFavorito } from '@/components/BotonFavorito';
import type { RecetaResumen } from '@/lib/mealdb-transformar';
import { crearSlug } from '@/lib/slug';
import { FOCO, retrasoEntrada } from '@/lib/estilos';

// Server Component. Cada receta es una ficha de recetario (de la M5): borde
// discontinuo, la categoría como etiqueta y, al pasar el ratón, se levanta.
// En la M5 abría un modal con onClick; ahora es un <Link> a /recetas/[slug],
// así que no necesita JavaScript propio y la receta tiene su propia URL.
// Lo único interactivo es la estrella: una hoja Client (BotonFavorito).
type Props = {
  receta: RecetaResumen;
  posicion?: number;
};

export function TarjetaReceta({ receta, posicion = 0 }: Props) {
  return (
    <article
      className="relative rounded-ficha border-2 border-dashed border-borde-fuerte bg-ficha p-3 shadow-ficha hover:shadow-ficha-alzada motion-safe:animate-entrada motion-safe:transition motion-safe:hover:-translate-y-1 dark:border-borde-noche-fuerte dark:bg-cafe-ficha dark:shadow-ficha-noche"
      // Al aparecer, entra subiendo un poco después que la ficha anterior.
      style={retrasoEntrada(posicion)}
    >
      <Link
        href={`/recetas/${crearSlug(receta.id, receta.nombre)}`}
        className={`block rounded-xs ${FOCO} focus-visible:outline-offset-4`}
      >
        {/* <img> normal: next/image queda fuera del temario (ver eslint.config.mjs).
            alt vacío: el nombre ya está en el título justo debajo y el lector de
            pantalla lo leería dos veces. */}
        <img src={receta.imagen} alt="" loading="lazy" className="aspect-4/3 w-full rounded-xs object-cover" />
        <span className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-tinta-suave dark:text-crema-suave">
          <span className="rounded-full border border-current px-2.5 text-xs font-bold text-salvia-oscura dark:text-salvia-clara">
            {receta.categoria}
          </span>
          {receta.origen}
        </span>
        <h2 className="mt-1.5 font-display text-lg leading-snug font-semibold text-tinta dark:text-crema">
          {receta.nombre}
        </h2>
      </Link>
      {/* Fuera del <Link>: un botón dentro de un enlace no es HTML válido */}
      <BotonFavorito
        receta={{ id: receta.id, nombre: receta.nombre, imagen: receta.imagen, categoria: receta.categoria, origen: receta.origen }}
      />
    </article>
  );
}
