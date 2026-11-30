import { z } from 'zod'

const URL = 'https://jsonplaceholder.typicode.com/posts'

const esquemaMuro = z.array(
  z.object({
    id: z.number(),
    // Sabotaje: con esta línea en vez de la anterior, parse lanza un error y la
    // query acaba en isError (tarda unos 7 s porque Query reintenta)
    // id: z.string(),
    title: z.string(),
    body: z.string(),
    userId: z.number(),
  }),
)

async function pedir(url, opciones) {
  const respuesta = await fetch(url, opciones)
  if (!respuesta.ok) {
    throw new Error(`HTTP: ${respuesta.status}`)
  }
  return respuesta.json()
}

export async function getMensajes() {
  const datos = await pedir(`${URL}?_limit=10`)
  return esquemaMuro.parse(datos)
}

export function crearMensaje(datos) {
  return pedir(URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...datos, userId: 1 }),
  })
}

export function borrarMensaje(id) {
  return pedir(`${URL}/${id}`, { method: 'DELETE' })
}
