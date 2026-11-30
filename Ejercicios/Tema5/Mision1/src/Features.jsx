const FEATURES = [
  { icono: '📅', titulo: 'Rutinas', texto: 'Planifica tus sesiones de la semana en pocos minutos.' },
  { icono: '🔥', titulo: 'Rachas', texto: 'Mantén la motivación viendo los días seguidos que llevas estudiando.' },
  { icono: '📈', titulo: 'Progreso', texto: 'Mira cuánto has avanzado.' },
]

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="mb-8 text-center text-3xl font-bold">Qué puedes hacer</h2>
      {/* Las celdas de una fila de grid se estiran: misma altura */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {FEATURES.map(({ icono, titulo, texto }) => (
          <article key={titulo} className="rounded-xl bg-gray-100 p-6 dark:bg-gray-800">
            <p className="text-3xl">{icono}</p>
            <h3 className="mt-2 text-xl font-semibold">{titulo}</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-300">{texto}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
