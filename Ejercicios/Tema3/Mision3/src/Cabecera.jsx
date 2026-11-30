import { useContext } from 'react'
import { TemaContext } from './TemaContext'

export default function Cabecera() {
  const { tema, alternarTema } = useContext(TemaContext)

  return (
    <header className={tema}>
      <h1>Videoclub Nébula 🎬</h1>
      <button onClick={alternarTema} aria-label="Cambiar tema">
        {tema === 'claro' ? '🌙' : '☀️'}
      </button>
    </header>
  )
}
