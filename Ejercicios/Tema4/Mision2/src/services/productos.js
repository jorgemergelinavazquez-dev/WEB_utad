// Para probar el error: cambia BASE por una URL rota. El aviso tarda unos
// segundos porque Query reintenta 3 veces antes de rendirse.
const BASE = 'https://dummyjson.com'

async function pedir(ruta) {
  const response = await fetch(BASE + ruta)
  if (!response.ok) {
    throw new Error(`HTTP: ${response.status}`)
  }
  return response.json()
}

export const getProductos = async () => (await pedir('/products')).products

export const getProducto = (id) => pedir(`/products/${id}`)

export const buscarProductos = async (texto) =>
  (await pedir(`/products/search?q=${encodeURIComponent(texto)}`)).products
