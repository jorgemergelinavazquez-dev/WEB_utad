import { useMutation, useQueryClient } from '@tanstack/react-query'
import { borrarMensaje } from './servicios'

export default function Tarjeta({ mensaje }) {
  const { id, title, body } = mensaje
  const queryClient = useQueryClient()
  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: borrarMensaje,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['mensajes'] }),
  })

  return (
    <article>
      <h2>{title}</h2>
      <p>{body}</p>
      <button disabled={isPending} onClick={() => mutate(id)} aria-label="Borrar">
        {isPending ? 'Borrando…' : '🗑️'}
      </button>
      {isError && <p>No se ha podido borrar: {error.message}</p>}
    </article>
  )
}
