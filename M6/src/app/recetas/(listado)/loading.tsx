// Esqueleto del listado mientras el servidor pide las recetas a TheMealDB.
// Next lo envuelve en un <Suspense> automático alrededor de (listado)/page.tsx:
// la barra de categorías del layout ya se ve y aquí solo «parpadean» las fichas.
// Está DENTRO de (listado) y no en recetas/: si no, también envolvería
// /recetas/[slug] y su 404 saldría con estado 200 (trampa 3).
export default function CargandoListado() {
  return (
    <div role="status">
      <span className="sr-only">Loading recipes…</span>
      <div aria-hidden="true">
        <div className="mx-auto mb-8 h-11 w-full max-w-2xl rounded-campo bg-borde motion-safe:animate-pulse dark:bg-borde-noche" />
        <div className="mb-6 h-9 w-64 rounded-campo bg-borde motion-safe:animate-pulse dark:bg-borde-noche" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className="rounded-ficha border-2 border-dashed border-borde bg-ficha p-3 dark:border-borde-noche dark:bg-cafe-ficha"
            >
              <div className="aspect-4/3 rounded-xs bg-borde motion-safe:animate-pulse dark:bg-borde-noche" />
              <div className="mt-3 h-4 w-1/3 rounded-full bg-borde motion-safe:animate-pulse dark:bg-borde-noche" />
              <div className="mt-2 h-5 w-3/4 rounded-full bg-borde motion-safe:animate-pulse dark:bg-borde-noche" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
