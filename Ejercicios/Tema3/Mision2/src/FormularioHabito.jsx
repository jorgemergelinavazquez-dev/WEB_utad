import { useState } from 'react'

export default function FormularioHabito({ onAnadir }) {
  const [texto, setTexto] = useState('')

  const enviar = (evento) => {
    evento.preventDefault()
    const nombre = texto.trim()
    if (nombre === '') return
    onAnadir(nombre)
    setTexto('')
  }

  return (
    <form onSubmit={enviar}>
      <label htmlFor="habito">Nuevo hábito:</label>
      <input id="habito" value={texto} onChange={(e) => setTexto(e.target.value)} />
      <button>Añadir</button>
    </form>
  )
}
