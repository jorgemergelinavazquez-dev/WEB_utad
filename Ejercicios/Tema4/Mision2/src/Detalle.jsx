import { useQuery } from '@tanstack/react-query'
import { getProducto } from './services/productos'

export default function Detalle({ id }) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['producto', id],
    queryFn: () => getProducto(id),
  })

  if (isPending) return <p>Cargando detalle…</p>
  if (isError) return <p>No se ha podido cargar el detalle ({error.message})</p>

  return (
    <article>
      <h2>Detalle: {data.title}</h2>
      <p>{data.description}</p>
      <p>{data.price} $</p>
    </article>
  )
}
