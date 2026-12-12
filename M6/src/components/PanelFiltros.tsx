import Link from 'next/link';
import { aQuery, alternar, estaApagada, estaElegida, GRUPOS, hayFiltros, type Filtros } from '@/lib/filtros';
import { CHAPA, CHAPA_ACTIVA, CHAPA_APAGADA, CHAPA_INACTIVA, FOCO, TEXTO_SUAVE } from '@/lib/estilos';

// Server Component: no necesita JavaScript. Cada chapa es un <Link> cuya URL ya
// lleva los filtros que quedarían al pulsarla (se calcula aquí, en el servidor,
// con alternar()). Pulsar una elegida la quita; elegir una dieta apaga las carnes.
//
// Dos presentaciones del mismo contenido:
//   - Escritorio (lg): panel siempre abierto, con los tres grupos en columnas.
//   - Móvil y tablet: plegable con <details> (sin JavaScript), porque abierto
//     ocupaba casi una pantalla antes de las recetas. Se abre solo si hay filtros
//     puestos, para que se vea lo elegido; el resumen dice cuántos hay.
// La que no toca tiene display: none (hidden), así que no se lee ni se tabula dos veces.
const CAJA = 'mb-8 rounded-ficha border border-borde bg-ficha/60 p-4 dark:border-borde-noche dark:bg-cafe-ficha/60';

export function PanelFiltros({ filtros }: { filtros: Filtros }) {
  const elegidos = filtros.ingredientes.length + filtros.tipos.length + filtros.dietas.length;

  return (
    <>
      <section aria-labelledby="titulo-filtros" className={`hidden lg:block ${CAJA}`}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 id="titulo-filtros" className="font-display text-xl font-semibold">
            Filters
          </h2>
          {hayFiltros(filtros) && <LimpiarFiltros />}
        </div>
        <Grupos filtros={filtros} prefijo="escritorio" />
      </section>

      <details open={elegidos > 0} className={`group lg:hidden ${CAJA}`}>
        {/* summary es el botón de abrir/cerrar: 44px de alto y con foco visible */}
        <summary
          className={`-m-2 flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-campo p-2 [&::-webkit-details-marker]:hidden ${FOCO}`}
        >
          <span className="font-display text-xl font-semibold">
            Filters
            {elegidos > 0 && <span className={`ml-2 font-body text-sm font-normal ${TEXTO_SUAVE}`}>· {elegidos} on</span>}
          </span>
          {/* La flecha gira al abrir (group-open). Es decoración: summary ya dice si está abierto. */}
          <span aria-hidden="true" className="text-lg motion-safe:transition-transform group-open:rotate-90">
            ▸
          </span>
        </summary>
        <div className="mt-4">
          {hayFiltros(filtros) && (
            <div className="mb-3 flex justify-end">
              <LimpiarFiltros />
            </div>
          )}
          <Grupos filtros={filtros} prefijo="movil" />
        </div>
      </details>
    </>
  );
}

// Limpia filtros Y búsqueda: vuelve a /recetas tal cual.
function LimpiarFiltros() {
  return (
    <Link
      href="/recetas"
      className={`inline-flex min-h-11 items-center gap-1 rounded-campo px-2 font-medium text-tomate-oscuro underline underline-offset-4 hover:text-tomate dark:text-tomate-claro dark:hover:text-tomate-claro-hover ${FOCO}`}
    >
      <span aria-hidden="true">✕</span> Clear filters
    </Link>
  );
}

// prefijo: los ids (para aria-labelledby) no pueden repetirse entre las dos presentaciones.
function Grupos({ filtros, prefijo }: { filtros: Filtros; prefijo: string }) {
  return (
    // Grid: los tres grupos uno debajo de otro y en columnas desde lg
    <div className="grid gap-5 lg:grid-cols-[2fr_1.6fr_1fr]">
      {GRUPOS.map(({ grupo, titulo, ayuda, opciones }) => (
        <div key={grupo} role="group" aria-labelledby={`${prefijo}-grupo-${grupo}`}>
          <h3 id={`${prefijo}-grupo-${grupo}`} className="mb-2 text-sm font-bold tracking-wide uppercase">
            {titulo} <span className={`font-normal tracking-normal normal-case ${TEXTO_SUAVE}`}>· {ayuda}</span>
          </h3>
          <ul className="flex flex-wrap gap-2">
            {opciones.map((opcion) => {
              const elegida = estaElegida(filtros, grupo, opcion.valor);
              const contenido = (
                <>
                  <span aria-hidden="true">{elegida ? '✓' : opcion.icono}</span>
                  {opcion.etiqueta}
                </>
              );

              // Apagada: se ve (tachada y gris) pero no es un enlace, así que no
              // se puede pulsar ni llegar con Tab. El lector de pantalla dice por qué.
              if (estaApagada(filtros, grupo, opcion.valor)) {
                return (
                  <li key={opcion.valor}>
                    <span aria-disabled="true" title="Not available with the chosen diet" className={`${CHAPA} ${CHAPA_APAGADA}`}>
                      {contenido}
                      <span className="sr-only"> (not available with the chosen diet)</span>
                    </span>
                  </li>
                );
              }

              return (
                <li key={opcion.valor}>
                  <Link
                    href={{ pathname: '/recetas', query: aQuery(alternar(filtros, grupo, opcion.valor)) }}
                    scroll={false} // al filtrar no salta arriba del todo
                    className={`${CHAPA} ${elegida ? CHAPA_ACTIVA : CHAPA_INACTIVA}`}
                  >
                    {contenido}
                    {/* El ✓ es visual; el lector de pantalla oye «selected, remove filter» */}
                    {elegida && <span className="sr-only"> (selected, remove filter)</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
