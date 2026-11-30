import { useQuery } from '@tanstack/react-query';
import { obtenerMisRecetas } from '../services/misRecetas';
import { ALERGENOS, DIETAS, DIFICULTADES, etiquetaDe } from '../schemas/opciones';
import { FOCO, TEXTO_SUAVE, retrasoEntrada } from '../estilos';
import { Boton } from './Boton';
import { Estado } from './Estado';

// Solo pintamos imágenes con http(s): nunca un "javascript:" ni algo raro venido del servidor.
const esUrlWeb = (url) => typeof url === 'string' && /^https?:\/\//i.test(url);

const formatoFecha = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
const fechaLegible = (iso) => {
  const fecha = new Date(iso);
  return Number.isNaN(fecha.getTime()) ? null : formatoFecha.format(fecha);
};

// Resumen de <details> con foco visible (se abre con Enter sin JavaScript).
// py-2.5: 24px de texto + 20px de relleno = 44px, el tamaño táctil mínimo.
const RESUMEN = `cursor-pointer rounded-xs py-2.5 font-semibold ${FOCO}`;

// Misma ficha de recetario que TarjetaReceta: borde discontinuo y casi recta.
function TarjetaMiReceta({ receta, posicion }) {
  const fecha = fechaLegible(receta.creadaEn);

  return (
    <article
      className="flex flex-col rounded-ficha border-2 border-dashed border-borde-fuerte bg-ficha p-3 text-tinta shadow-ficha motion-safe:animate-entrada dark:border-borde-noche-fuerte dark:bg-cafe-ficha dark:text-crema dark:shadow-ficha-noche"
      style={retrasoEntrada(posicion)}
    >
      {esUrlWeb(receta.imagen) ? (
        <img src={receta.imagen} alt={receta.nombre} loading="lazy" className="aspect-16/10 w-full rounded-xs object-cover" />
      ) : (
        <div
          className="grid aspect-16/10 w-full place-items-center rounded-xs bg-tomate/10 text-5xl dark:bg-tomate-claro/10"
          aria-hidden="true"
        >
          🍲
        </div>
      )}

      {/* flex-1 + mt-auto en el pie: la fecha queda abajo aunque las fichas de la fila midan distinto */}
      <div className="mt-3 flex flex-1 flex-col gap-2.5">
        <h3 className="font-display text-lg leading-snug font-semibold">{receta.nombre}</h3>
        <p className={`text-sm ${TEXTO_SUAVE}`}>
          {receta.categoria} · {etiquetaDe(DIFICULTADES, receta.dificultad)} · {receta.tiempo} min ·{' '}
          {receta.raciones} {receta.raciones === 1 ? 'serving' : 'servings'}
        </p>

        {receta.dieta !== 'none' && (
          <p className="self-start rounded-full border border-current px-2.5 text-sm font-bold text-salvia-oscura dark:text-salvia-clara">
            🌱 {etiquetaDe(DIETAS, receta.dieta)}
          </p>
        )}

        {receta.alergenos.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5" aria-label="Allergens">
            {receta.alergenos.map((alergeno) => (
              <li
                key={alergeno}
                className={`rounded-full border border-borde-fuerte px-2 text-xs dark:border-borde-noche-fuerte ${TEXTO_SUAVE}`}
              >
                {etiquetaDe(ALERGENOS, alergeno)}
              </li>
            ))}
          </ul>
        ) : (
          <p className={`text-sm ${TEXTO_SUAVE}`}>No allergens listed.</p>
        )}

        {/* <details> se abre y cierra con teclado sin JavaScript. */}
        <details>
          <summary className={RESUMEN}>Ingredients ({receta.ingredientes.length})</summary>
          <ul className="mt-1.5 list-disc pl-5">
            {receta.ingredientes.map((ingrediente, i) => (
              <li key={i}>{ingrediente}</li>
            ))}
          </ul>
        </details>
        <details>
          <summary className={RESUMEN}>Instructions</summary>
          <p className="mt-1.5 leading-relaxed whitespace-pre-line">{receta.instrucciones}</p>
        </details>

        {fecha && <p className={`mt-auto text-xs ${TEXTO_SUAVE}`}>Shared on {fecha}</p>}
      </div>
    </article>
  );
}

// "accion" es el botón de la cabecera y "children" lo que va entre la cabecera y la lista (el formulario).
export function ListaMisRecetas({ accion, children }) {
  // Misma clave que invalida el formulario al guardar: así la lista se actualiza sola.
  const misRecetas = useQuery({
    queryKey: ['misRecetas'],
    queryFn: ({ signal }) => obtenerMisRecetas(signal),
    // select transforma lo que ve el componente sin tocar la caché: las más nuevas primero.
    select: ({ recetas, descartadas }) => ({
      recetas: recetas.toSorted((a, b) => b.creadaEn.localeCompare(a.creadaEn)),
      descartadas,
    }),
  });

  const total = misRecetas.data?.recetas.length;
  const descartadas = misRecetas.data?.descartadas.length ?? 0;

  return (
    <section aria-labelledby="mis-recetas-titulo" aria-busy={misRecetas.isFetching}>
      {/* Flex: título y "Updating…" a la izquierda; ml-auto empuja el botón a la derecha */}
      <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-3">
        <h2 id="mis-recetas-titulo" className="font-display text-2xl font-semibold text-tinta dark:text-crema">
          My recipes{total ? ` (${total})` : ''}
        </h2>
        {/* Se ve tras guardar: es la invalidación volviendo a pedir la lista. */}
        {misRecetas.isFetching && !misRecetas.isPending && (
          <span className={`text-sm ${TEXTO_SUAVE}`} role="status">
            Updating…
          </span>
        )}
        <div className="ml-auto">{accion}</div>
      </div>

      {children}

      {misRecetas.isPending && <Estado role="status">Loading your recipes… ⏳</Estado>}

      {misRecetas.isError && (
        <Estado error role="alert">
          {misRecetas.error.message}{' '}
          <Boton variante="secundario" className="ml-2 align-middle" onClick={() => misRecetas.refetch()}>
            Try again
          </Boton>
        </Estado>
      )}

      {/* Bonus: recetas que Zod ha rechazado al validar la respuesta del API. */}
      {descartadas > 0 && (
        <p
          className="mb-5 rounded-campo border border-current px-4 py-3 text-error dark:text-error-claro"
          role="status"
        >
          ⚠ {descartadas} {descartadas === 1 ? 'recipe was' : 'recipes were'} hidden because the data
          from the server is corrupted.
        </p>
      )}

      {misRecetas.isSuccess && total === 0 && <Estado>No recipes yet. Share your first one above! 👆</Estado>}

      {misRecetas.isSuccess && total > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {misRecetas.data.recetas.map((receta, posicion) => (
            <TarjetaMiReceta key={receta.id} receta={receta} posicion={posicion} />
          ))}
        </div>
      )}
    </section>
  );
}
