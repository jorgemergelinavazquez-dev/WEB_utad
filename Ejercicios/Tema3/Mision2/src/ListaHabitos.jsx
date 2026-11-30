import TarjetaHabito from './TarjetaHabito'

export default function ListaHabitos({ habitos, onHecho, onEliminar }) {
  return (
    <ul>
      {habitos.map((habito) => (
        <TarjetaHabito
          key={habito.id}
          habito={habito}
          onHecho={onHecho}
          onEliminar={onEliminar}
        />
      ))}
    </ul>
  )
}
