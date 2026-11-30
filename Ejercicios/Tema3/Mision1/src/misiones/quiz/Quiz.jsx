import { useState } from 'react'
import { PREGUNTAS } from './preguntas'
import Resultado from './Resultado'
import './quiz.css'

export default function Quiz() {
  const [indice, setIndice] = useState(0)
  const [puntos, setPuntos] = useState(0)
  const [seleccion, setSeleccion] = useState(null)

  const reiniciar = () => {
    setIndice(0)
    setPuntos(0)
  }

  if (indice === PREGUNTAS.length) {
    return <Resultado puntos={puntos} total={PREGUNTAS.length} onReiniciar={reiniciar} />
  }

  const { texto, opciones, correcta } = PREGUNTAS[indice]
  const respondida = seleccion !== null

  const responder = (i) => {
    setSeleccion(i)
    if (i === correcta) setPuntos((p) => p + 1)
  }

  const avanzar = () => {
    setSeleccion(null)
    setIndice((i) => i + 1)
  }

  const claseOpcion = (i) => {
    if (i !== seleccion) return ''
    return i === correcta ? 'correcta' : 'incorrecta'
  }

  return (
    <section>
      <h1>Trivial de la Academia</h1>
      <p>Pregunta {indice + 1} de {PREGUNTAS.length} · Puntos: {puntos}</p>
      <h2>{texto}</h2>
      {opciones.map((opcion, i) => (
        // disabled evita responder dos veces la misma pregunta
        <button
          key={opcion}
          className={claseOpcion(i)}
          disabled={respondida}
          onClick={() => responder(i)}
        >
          {opcion}
        </button>
      ))}
      {respondida && (
        <p>
          <button onClick={avanzar}>Siguiente</button>
        </p>
      )}
    </section>
  )
}
