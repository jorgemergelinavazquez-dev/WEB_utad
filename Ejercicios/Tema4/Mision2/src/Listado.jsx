import { useQuery } from '@tanstack/react-query'
import ListaProductos from './ListaProductos'
import { getProductos } from './services/productos'

export default function Listado({ onElegir }) {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['productos'],
    queryFn: getProductos,
  })

  if (isPending) return <p>Cargando productos…</p>
  if (isError) return <p>No se han podido cargar los productos ({error.message})</p>

  return <ListaProductos productos={data} onElegir={onElegir} />
}
