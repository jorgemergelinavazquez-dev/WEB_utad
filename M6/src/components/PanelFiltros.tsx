import Link from 'next/link';
import { aQuery, alternar, estaApagada, estaElegida, GRUPOS, hayFiltros, type Filtros } from '@/lib/filtros';
import { CHAPA, CHAPA_ACTIVA, CHAPA_APAGADA, CHAPA_INACTIVA, FOCO, TEXTO_SUAVE } from '@/lib/estilos';

// Server Component: no necesita JavaScript. Cada chapa es un <Link> cuya URL ya
// lleva los filtros que quedarían al pulsarla (se calcula aquí, en el servidor,
// con alternar()). Pulsar una elegida la quita; elegir una dieta apaga las carnes.
export function PanelFiltros({ filtros }: { filtros: Filtros }) {
  return (
    <section aria-labelledby="titulo-filtros" className="mb-8 rounded-ficha border border-borde bg-ficha/60 p-4 dark:border-borde-noche dark:bg-cafe-ficha/60">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 id="titulo-filtros" className="font-display text-xl font-semibold">
          Filters
        </h2>
        {/* Limpia filtros Y búsqueda: vuelve a /recetas tal cual */}
        {hayFiltros(filtros) && (
          <Link
            href="/recetas"
            className={`inline-flex min-h-11 items-center gap-1 rounded-campo px-2 font-medium text-tomate-oscuro underline underline-offset-4 hover:text-tomate dark:text-tomate-claro dark:hover:text-tomate-claro-hover ${FOCO}`}
          >
            <span aria-hidden="true">✕</span> Clear filters
          </Link>
        )}
      </div>

      {/* Grid: los tres grupos uno debajo de otro en móvil y en columnas desde lg */}
      <div className="grid gap-5 lg:grid-cols-[2fr_1.6fr_1fr]">
        {GRUPOS.map(({ grupo, titulo, ayuda, opciones }) => (
          <div key={grupo} role="group" aria-labelledby={`grupo-${grupo}`}>
            <h3 id={`grupo-${grupo}`} className="mb-2 text-sm font-bold tracking-wide uppercase">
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
                      {/* El ✓ es visual; el lector de pantalla oye «selected, tap to remove» */}
                      {elegida && <span className="sr-only"> (selected, remove filter)</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
