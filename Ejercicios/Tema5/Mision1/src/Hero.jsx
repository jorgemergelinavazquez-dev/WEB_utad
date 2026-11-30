export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-6 bg-amber-50 px-6 text-center dark:bg-gray-950">
      <h1 className="text-4xl font-bold md:text-6xl">Lumen: estudia cada día</h1>
      <p className="max-w-xl text-lg text-gray-600 dark:text-gray-300">
        Crea hábitos de estudio, sigue tu progreso y llega a los exámenes sin agobios.
      </p>
      <div className="flex flex-col gap-4 sm:flex-row">
        <a
          href="#precios"
          className="rounded-lg bg-amber-700 px-6 py-3 font-semibold text-white hover:bg-amber-800 dark:bg-amber-400 dark:text-gray-900 dark:hover:bg-amber-300"
        >
          Empezar gratis
        </a>
        <a
          href="#features"
          className="rounded-lg border border-amber-700 px-6 py-3 font-semibold text-amber-700 hover:bg-amber-100 dark:border-amber-400 dark:text-amber-400 dark:hover:bg-gray-800"
        >
          Saber más
        </a>
      </div>
    </section>
  )
}
