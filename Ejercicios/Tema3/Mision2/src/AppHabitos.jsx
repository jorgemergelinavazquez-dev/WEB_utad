import { useState } from 'react'
import FormularioHabito from './FormularioHabito'
import ListaHabitos from './ListaHabitos'
import PanelResumen from './PanelResumen'

const INICIALES = [
  { id: 'h1', nombre: 'Leer 20 minutos', hechoHoy: false, racha: 3 },
  { id: 'h2', nombre: 'Salir a andar', hechoHoy: false, racha: 5 },
  { id: 'h3', nombre: 'Programar', hechoHoy: true, racha: 8 },
]

export default function AppHabitos() {
  const [habitos, setHabitos] = useState(INICIALES)

  const anadir = (nombre) => {
    const nuevo = { id: crypto.randomUUID(), nombre, hechoHoy: false, racha: 0 }
    setHabitos((actuales) => [...actuales, nuevo])
  }

  const marcarHecho = (id) => {
    setHabitos((actuales) =>
      actuales.map((h) =>
        h.id === id && !h.hechoHoy ? { ...h, hechoHoy: true, racha: h.racha + 1 } : h
      )
    )
  }

  const eliminar = (id) => {
    setHabitos((actuales) => actuales.filter((h) => h.id !== id))
  }

  return (
    <main>
      <h1>Forja de hábitos 🔥</h1>
      <FormularioHabito onAnadir={anadir} />
      <ListaHabitos habitos={habitos} onHecho={marcarHecho} onEliminar={eliminar} />
      <PanelResumen habitos={habitos} />
    </main>
  )
}
