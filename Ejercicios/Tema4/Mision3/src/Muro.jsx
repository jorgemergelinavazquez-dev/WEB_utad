import { useQuery } from '@tanstack/react-query'
import Tarjeta from './Tarjeta'
import { getMensajes } from './servicios'

export default function Muro() {
  const { data, isPending, isError, error, isFetching } = useQuery({
    queryKey: ['mensajes'],
    queryFn: getMensajes,
  })

  if (isPending) return <p>Cargando mensajes…</p>
  if (isError) return <p>No se ha podido cargar el muro: {error.message}</p>

  return (
    <section>
      {isFetching && <p>Actualizando…</p>}
      {data.map((mensaje) => (
        <Tarjeta key={mensaje.id} mensaje={mensaje} />
      ))}
    </section>
  )
}
