// Todo se calcula a partir de los hábitos: no necesita estado
export default function PanelResumen({ habitos }) {
  const hechos = habitos.filter((h) => h.hechoHoy).length
  // El 0 evita que Math.max dé -Infinity si no hay hábitos
  const mejorRacha = Math.max(0, ...habitos.map((h) => h.racha))

  return (
    <section>
      <p>{hechos} de {habitos.length} hoy</p>
      <p>Mejor racha: {mejorRacha}</p>
    </section>
  )
}
