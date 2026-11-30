import { useState } from 'react'
import { PELICULAS } from './peliculas'
import TarjetaPelicula from './TarjetaPelicula'

const GENEROS = [...new Set(PELICULAS.map((p) => p.genero))]

export default function Catalogo() {
  const [busqueda, setBusqueda] = useState('')
  const [genero, setGenero] = useState('todos')

  // Se calcula en cada render: ni estado ni efecto
  const visibles = PELICULAS.filter((p) =>
    p.titulo.toLowerCase().includes(busqueda.toLowerCase()) &&
    (genero === 'todos' || p.genero === genero))

  return (
    <main>
      <label htmlFor="busqueda">Título: </label>
      <input id="busqueda" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
      <label htmlFor="genero"> Género: </label>
      <select id="genero" value={genero} onChange={(e) => setGenero(e.target.value)}>
        <option value="todos">Todos</option>
        {GENEROS.map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      {visibles.length === 0 ? (
        <p>No hemos encontrado ninguna película. ¡Prueba con otra búsqueda!</p>
      ) : (
        <div className="rejilla">
          {visibles.map((pelicula) => (
            <TarjetaPelicula key={pelicula.id} pelicula={pelicula} />
          ))}
        </div>
      )}
    </main>
  )
}
