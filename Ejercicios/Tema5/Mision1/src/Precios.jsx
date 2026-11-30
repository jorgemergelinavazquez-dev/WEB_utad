const PLANES = [
  { nombre: 'Gratis', precio: '0 €', ventajas: ['3 hábitos', 'Rachas'] },
  { nombre: 'Pro', precio: '4 €/mes', ventajas: ['Hábitos ilimitados', 'Estadísticas'], recomendado: true },
  { nombre: 'Grupo', precio: '9 €/mes', ventajas: ['5 personas', 'Retos en grupo'] },
]

export default function Precios() {
  return (
    <section id="precios" className="mx-auto max-w-5xl px-6 py-16">
      <h2 className="mb-12 text-center text-3xl font-bold">Precios</h2>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {PLANES.map(({ nombre, precio, ventajas, recomendado }) => (
          <article
            key={nombre}
            className={`relative rounded-xl border-2 bg-white p-6 dark:bg-gray-800 ${
              recomendado
                ? 'border-amber-600 lg:scale-105 dark:border-amber-400'
                : 'border-gray-200 dark:border-gray-700'
            }`}
          >
            {recomendado && (
              <span className="absolute -top-3 left-6 rounded-full bg-amber-700 px-3 text-sm font-semibold text-white dark:bg-amber-400 dark:text-gray-900">
                Recomendado
              </span>
            )}
            <h3 className="text-xl font-semibold">{nombre}</h3>
            <p className="my-4 text-3xl font-bold">{precio}</p>
            <ul className="text-gray-600 dark:text-gray-300">
              {ventajas.map((ventaja) => (
                <li key={ventaja}>{ventaja}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
