import { useState } from 'react'

export default function BotonTema() {
  const [oscuro, setOscuro] = useState(false)

  const alternar = () => {
    document.documentElement.classList.toggle('dark', !oscuro)
    setOscuro(!oscuro)
  }

  return (
    <button
      onClick={alternar}
      aria-label="Cambiar tema"
      className="fixed top-4 right-4 z-10 cursor-pointer rounded-full bg-gray-200 p-3 dark:bg-gray-700"
    >
      {oscuro ? '☀️' : '🌙'}
    </button>
  )
}
