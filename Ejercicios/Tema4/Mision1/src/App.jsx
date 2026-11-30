import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { esquema } from './esquema'

const LENGUAJES = ['JavaScript', 'Python', 'Java', 'C++']

export default function App() {
  const [enviado, setEnviado] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(esquema),
    defaultValues: {
      nombre: '',
      email: '',
      nivel: '',
      lenguajes: [],
      github: '',
      aceptaNormas: false,
    },
  })

  const onSubmit = async () => {
    setEnviado(false)
    await new Promise((r) => setTimeout(r, 1000)) // simula el envío
    reset()
    setEnviado(true)
  }

  return (
    <main>
      <h1>Hackathon HackU-tad 2026</h1>
      {/* Si hay errores se oculta el mensaje de éxito anterior */}
      <form onSubmit={handleSubmit(onSubmit, () => setEnviado(false))} noValidate>
        <div>
          <label htmlFor="nombre">Nombre</label>
          <input id="nombre" {...register('nombre')} />
          {errors.nombre && <p>{errors.nombre.message}</p>}
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" {...register('email')} />
          {errors.email && <p>{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="nivel">Nivel</label>
          <select id="nivel" {...register('nivel')}>
            <option value="">Elige…</option>
            <option value="principiante">Principiante</option>
            <option value="intermedia">Intermedia</option>
            <option value="avanzada">Avanzada</option>
          </select>
          {errors.nivel && <p>{errors.nivel.message}</p>}
        </div>

        <fieldset>
          <legend>Lenguajes</legend>
          {LENGUAJES.map((lenguaje) => (
            <label key={lenguaje}>
              <input type="checkbox" value={lenguaje} {...register('lenguajes')} />
              {lenguaje}
            </label>
          ))}
          {errors.lenguajes && <p>{errors.lenguajes.message}</p>}
        </fieldset>

        <div>
          <label htmlFor="github">GitHub (URL)</label>
          <input id="github" {...register('github')} />
          {errors.github && <p>{errors.github.message}</p>}
        </div>

        <div>
          <label>
            <input type="checkbox" {...register('aceptaNormas')} />
            Acepto las normas
          </label>
          {errors.aceptaNormas && <p>{errors.aceptaNormas.message}</p>}
        </div>

        <button disabled={isSubmitting}>{isSubmitting ? 'Enviando…' : 'Inscribirme'}</button>
      </form>
      {enviado && <p>¡Inscripción recibida! 🎉</p>}
    </main>
  )
}
