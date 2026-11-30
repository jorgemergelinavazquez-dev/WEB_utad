import { useState } from 'react'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import ListaProductos from './ListaProductos'
import { buscarProductos } from './services/productos'

export default function Buscador({ onElegir }) {
  const [texto, setTexto] = useState('')

  // Al cambiar el texto cambia la clave y Query lanza la petición: sin useEffect
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['productos', 'busqueda', texto],
    queryFn: () => buscarProductos(texto),
    enabled: texto.length > 0,
    placeholderData: keepPreviousData, // sin parpadeo entre búsquedas
  })

  const resultados = () => {
    if (texto.length === 0) return null
    if (isPending) return <p>Buscando…</p>
    if (isError) return <p>La búsqueda ha fallado ({error.message})</p>
    if (data.length === 0) return <p>Sin resultados</p>
    return <ListaProductos productos={data} onElegir={onElegir} />
  }

  return (
    <section>
      <label htmlFor="busqueda">Buscar: </label>
      <input id="busqueda" value={texto} onChange={(e) => setTexto(e.target.value)} />
      {resultados()}
    </section>
  )
}
