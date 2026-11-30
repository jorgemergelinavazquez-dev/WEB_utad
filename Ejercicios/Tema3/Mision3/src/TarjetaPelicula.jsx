import { useContext } from 'react'
import { TemaContext } from './TemaContext'

export default function TarjetaPelicula({ pelicula }) {
  const { tema } = useContext(TemaContext)
  const { titulo, genero, año, nota } = pelicula

  return (
    <article className={tema}>
      <h2>{titulo}</h2>
      <p>{genero} · {año}</p>
      <p>Nota: {nota}</p>
    </article>
  )
}
