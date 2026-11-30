export default function Resultado({ puntos, total, onReiniciar }) {
  // Derivado de los puntos: no se guarda en el estado
  const porcentaje = (puntos / total) * 100

  let mensaje = 'Toca repasar React'
  if (porcentaje === 100) {
    mensaje = '¡Perfecto!'
  } else if (porcentaje >= 50) {
    mensaje = '¡Bien hecho!'
  }

  return (
    <section>
      <h1>Resultado</h1>
      <p>{puntos} de {total} aciertos</p>
      <p>{mensaje}</p>
      <button onClick={onReiniciar}>Jugar otra vez</button>
    </section>
  )
}
