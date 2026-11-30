import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { z } from 'zod'
import { crearMensaje } from './servicios'

const esquema = z.object({
  title: z.string().trim().min(5, 'El título necesita al menos 5 caracteres'),
  body: z.string().trim().min(10, 'El cuerpo necesita al menos 10 caracteres'),
})

export default function FormularioMensaje() {
  const queryClient = useQueryClient()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(esquema), defaultValues: { title: '', body: '' } })

  const { mutate, isPending, isError, isSuccess, error } = useMutation({
    mutationFn: crearMensaje,
    onSuccess: () => {
      reset()
      // Al devolver la promesa, isPending dura hasta que termina el refetch
      return queryClient.invalidateQueries({ queryKey: ['mensajes'] })
    },
  })

  return (
    <form onSubmit={handleSubmit((datos) => mutate(datos))} noValidate>
      <div>
        <label htmlFor="title">Título</label>
        <input id="title" {...register('title')} />
        {errors.title && <p>{errors.title.message}</p>}
      </div>
      <div>
        <label htmlFor="body">Mensaje</label>
        <textarea id="body" {...register('body')} />
        {errors.body && <p>{errors.body.message}</p>}
      </div>
      <button disabled={isPending}>{isPending ? 'Publicando…' : 'Publicar'}</button>
      {isError && <p>No se ha podido publicar: {error.message}</p>}
      {isSuccess && <p>¡Mensaje publicado!</p>}
    </form>
  )
}
