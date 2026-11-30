// Pantalla provisional: solo sirve para comprobar que Tailwind y el modo oscuro funcionan.
// Se sustituye por la landing en el paso 4 del plan.
export default function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-bold md:text-5xl">M5 · Pixel Perfect</h1>
        <p className="mt-4 text-slate-700 dark:text-slate-300">
          Tailwind v4 funcionando. Si el sistema está en modo oscuro, este fondo es oscuro.
        </p>
      </div>
    </main>
  )
}
