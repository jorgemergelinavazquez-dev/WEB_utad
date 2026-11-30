import { useState } from 'react'
import Buscador from './Buscador'
import Detalle from './Detalle'
import Listado from './Listado'

export default function App() {
  const [id, setId] = useState(null)

  return (
    <main>
      <h1>TiendaLab</h1>
      <Buscador onElegir={setId} />
      {id !== null && <Detalle id={id} />}

      {/* Dedupe: los dos listados comparten la clave ["productos"], así que en
          Network solo sale una petición a /products. */}
      <h2>Listado</h2>
      <Listado onElegir={setId} />
      <h2>El mismo listado otra vez</h2>
      <Listado onElegir={setId} />
    </main>
  )
}
