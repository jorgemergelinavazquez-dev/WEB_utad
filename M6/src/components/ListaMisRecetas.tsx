'use client';
// Client Component: useQuery (GET /api/recetas) y useMutation (DELETE) de
// TanStack Query contra mi API, más el onClick de «Delete».

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { Boton } from '@/components/Boton';
import { Estado } from '@/components/Estado';
import { FOCO, TEXTO_SUAVE, retrasoEntrada } from '@/lib/estilos';
import { borrarReceta, obtenerMisRecetas } from '@/lib/mis-recetas-api';
import { ALERGENOS, DIETAS, DIFICULTADES, etiquetaDe } from '@/schemas/opciones';
import type { RecetaGuardada } from '@/schemas/receta';

// Solo se pintan imágenes con http(s): nunca un "javascript:" venido del servidor.
const esUrlWeb = (url: string) => /^https?:\/\//i.test(url);

const formatoFecha = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

// Resumen de <details> con foco visible y 44px de alto (24px de texto + 20px de relleno).
const RESUMEN = `cursor-pointer rounded-xs py-2.5 font-semibold ${FOCO}`;

type PropsTarjeta = { receta: RecetaGuardada; posicion: number; borrando: boolean; onBorrar: () => void };

// Misma ficha de recetario que TarjetaReceta: borde discontinuo y casi recta.
function TarjetaMiReceta({ receta, posicion, borrando, onBorrar }: PropsTarjeta) {
  // Confirmación DENTRO de la ficha. Antes era window.confirm(), pero ese aviso
  // es del navegador: siempre pone «localhost:3000 dice» (o el dominio) y no se
  // puede cambiar ni dar estilo.
  const [confirmando, setConfirmando] = useState(false);
  const botonBorrar = useRef<HTMLButtonElement>(null);
  const botonNo = useRef<HTMLButtonElement>(null);
  const devolverFoco = useRef(false);

  // Mover el foco es hablar con el DOM: efecto. Al preguntar, el foco va a
  // «Keep it» (la opción segura); al cancelar, vuelve a «Delete».
  useEffect(() => {
    if (confirmando) botonNo.current?.focus();
    else if (devolverFoco.current) {
      devolverFoco.current = false;
      botonBorrar.current?.focus();
    }
  }, [confirmando]);

  const cancelar = () => {
    devolverFoco.current = true;
    setConfirmando(false);
  };

  return (
    <article
      className="flex flex-col rounded-ficha border-2 border-dashed border-borde-fuerte bg-ficha p-3 text-tinta shadow-ficha motion-safe:animate-entrada dark:border-borde-noche-fuerte dark:bg-cafe-ficha dark:text-crema dark:shadow-ficha-noche"
      style={retrasoEntrada(posicion)}
      aria-busy={borrando}
    >
      {esUrlWeb(receta.imagen) ? (
        <img src={receta.imagen} alt="" loading="lazy" className="aspect-16/10 w-full rounded-xs object-cover" />
      ) : (
        <div className="grid aspect-16/10 w-full place-items-center rounded-xs bg-tomate/10 text-5xl dark:bg-tomate-claro/10" aria-hidden="true">
          🍲
        </div>
      )}

      {/* flex-1 + mt-auto en el pie: el pie queda abajo aunque las fichas de la fila midan distinto */}
      <div className="mt-3 flex flex-1 flex-col gap-2.5">
        <h3 className="font-display text-lg leading-snug font-semibold">{receta.nombre}</h3>
        <p className={`text-sm ${TEXTO_SUAVE}`}>
          {receta.categoria} · {etiquetaDe(DIFICULTADES, receta.dificultad)} · {receta.tiempo} min · {receta.raciones}{' '}
          {receta.raciones === 1 ? 'serving' : 'servings'}
        </p>

        {receta.dieta !== 'none' && (
          <p className="self-start rounded-full border border-current px-2.5 text-sm font-bold text-salvia-oscura dark:text-salvia-clara">
            🌱 {etiquetaDe(DIETAS, receta.dieta)}
          </p>
        )}

        {receta.alergenos.length > 0 ? (
          <ul className="flex flex-wrap gap-1.5" aria-label="Allergens">
            {receta.alergenos.map((alergeno) => (
              <li key={alergeno} className={`rounded-full border border-borde-fuerte px-2 text-xs dark:border-borde-noche-fuerte ${TEXTO_SUAVE}`}>
                {etiquetaDe(ALERGENOS, alergeno)}
              </li>
            ))}
          </ul>
        ) : (
          <p className={`text-sm ${TEXTO_SUAVE}`}>No allergens listed.</p>
        )}

        {/* <details> se abre y se cierra con el teclado sin JavaScript. */}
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

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
          <p className={`text-xs ${TEXTO_SUAVE}`}>Shared on {formatoFecha.format(new Date(receta.creadaEn))}</p>
          {confirmando && !borrando ? (
            // role="group" con nombre: el lector de pantalla anuncia «Delete Gazpacho?» al entrar.
            <div
              role="group"
              aria-label={`Delete ${receta.nombre}?`}
              className="flex w-full flex-wrap items-center gap-2"
              onKeyDown={(evento) => evento.key === 'Escape' && cancelar()}
            >
              <span className="text-sm font-semibold">Delete this recipe?</span>
              <Boton className="px-3! text-sm" onClick={onBorrar}>
                Yes, delete
              </Boton>
              <Boton ref={botonNo} variante="secundario" className="text-sm" onClick={cancelar}>
                Keep it
              </Boton>
            </div>
          ) : (
            // El nombre de la receta va en el texto accesible: «Delete Gazpacho», no cinco «Delete» iguales.
            <Boton
              ref={botonBorrar}
              variante="enlace"
              onClick={() => setConfirmando(true)}
              disabled={borrando}
              aria-label={`Delete ${receta.nombre}`}
            >
              {borrando ? 'Deleting…' : 'Delete'}
            </Boton>
          )}
        </div>
      </div>
    </article>
  );
}

export function ListaMisRecetas() {
  const queryClient = useQueryClient();

  // Misma clave que invalida el formulario al crear: así la lista se actualiza sola.
  const misRecetas = useQuery({
    queryKey: ['misRecetas'],
    queryFn: ({ signal }) => obtenerMisRecetas(signal),
  });

  const borrar = useMutation({
    mutationFn: borrarReceta,
    // Tras borrar (bien o mal), se vuelve a pedir la lista para que coincida con el servidor.
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['misRecetas'] }),
  });

  const total = misRecetas.data?.recetas.length ?? 0;
  const descartadas = misRecetas.data?.descartadas ?? 0;

  return (
    <section aria-labelledby="lista-titulo" aria-busy={misRecetas.isFetching} className="mt-10">
      <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2 id="lista-titulo" className="font-display text-2xl font-semibold text-tinta dark:text-crema">
          Shared recipes{total ? ` (${total})` : ''}
        </h2>
        {/* Se ve tras crear o borrar: es la invalidación volviendo a pedir la lista. */}
        {misRecetas.isFetching && !misRecetas.isPending && (
          <span className={`text-sm ${TEXTO_SUAVE}`} role="status">
            Updating…
          </span>
        )}
      </div>

      {misRecetas.isPending && <Estado role="status">Loading your recipes… ⏳</Estado>}

      {misRecetas.isError && (
        <Estado error role="alert">
          {misRecetas.error.message}{' '}
          <Boton variante="secundario" className="ml-2 align-middle" onClick={() => misRecetas.refetch()}>
            Try again
          </Boton>
        </Estado>
      )}

      {borrar.isError && (
        <p className="mb-5 rounded-campo border border-current px-4 py-3 text-error dark:text-error-claro" role="alert">
          <span aria-hidden="true">⚠ </span>
          {borrar.error.message}
        </p>
      )}

      {/* Bonus de la M4: recetas que Zod ha rechazado al validar la respuesta del API. */}
      {descartadas > 0 && (
        <p className="mb-5 rounded-campo border border-current px-4 py-3 text-error dark:text-error-claro" role="status">
          ⚠ {descartadas} {descartadas === 1 ? 'recipe was' : 'recipes were'} hidden because the data from the server is
          corrupted.
        </p>
      )}

      {misRecetas.isSuccess && total === 0 && <Estado>No recipes yet. Share your first one above! 👆</Estado>}

      {misRecetas.isSuccess && total > 0 && (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {misRecetas.data.recetas.map((receta, posicion) => (
            <li key={receta.id} className="grid">
              <TarjetaMiReceta
                receta={receta}
                posicion={posicion}
                borrando={borrar.isPending && borrar.variables === receta.id}
                onBorrar={() => borrar.mutate(receta.id)}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
