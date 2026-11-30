import FormularioMensaje from './FormularioMensaje'
import Muro from './Muro'

// jsonplaceholder simula las escrituras: el refetch devuelve siempre los mismos
// mensajes, pero se ve el ciclo mutación → invalidación → refetch.
export default function App() {
  return (
    <main>
      <h1>Ágora</h1>
      <FormularioMensaje />
      <Muro />
    </main>
  )
}
