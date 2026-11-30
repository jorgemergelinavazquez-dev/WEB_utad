export default function TarjetaHabito({ habito, onHecho, onEliminar }) {
  const { id, nombre, hechoHoy, racha } = habito

  return (
    <li>
      {nombre} · Racha: {racha}{' '}
      <button disabled={hechoHoy} onClick={() => onHecho(id)}>
        {hechoHoy ? '✅ Hecho' : 'Hecho hoy'}
      </button>
      <button onClick={() => onEliminar(id)}>Eliminar</button>
    </li>
  )
}
