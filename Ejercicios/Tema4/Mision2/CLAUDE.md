# Tema 4 · Misión 2 · Explorador de productos «TiendaLab» 🗺️

🟡 Misión de clase del tema 4 (Formularios y peticiones HTTP) de Programación Web 1.

## Reglas

- Es una **misión de clase** (diapositiva amarilla), no la entrega de la Arena.
- Cumple las fases y **todos** los criterios de aceptación, pero de forma básica: nada de extras. Los retos 🚀 **no** se hacen salvo que te lo pida.
- CSS/estilos: solo lo mínimo que pida la misión (p. ej. una clase para marcar algo); nada de diseño.
- Si al enunciado le faltan datos (vienen «en el cuaderno»), invéntalos tú, sencillos y coherentes con los criterios.
- Comentarios breves en español solo donde ayuden; lo que el enunciado pida anotar o explicar va como comentario.

## Dónde va

Proyecto Vite en esta misma carpeta: `npm create vite@latest . -- --template react`. Limpia la plantilla (borra el CSS de ejemplo). Instala solo lo que haga falta (`react-hook-form`, `zod`, `@hookform/resolvers`, `@tanstack/react-query`).

## Enunciado

🟡 IA como pair · ⏱ 75–90 min · cuaderno 4, nivel 2 · API: `https://dummyjson.com`

🎯 **Objetivo:** listado, detalle y búsqueda con TanStack Query v5: sin parpadeos, sin peticiones duplicadas, con estados de carga decentes.
🧰 **Practica:** `QueryClientProvider`, `useQuery`, `queryKey` dependiente, `isPending` / `isError`, caché y dedupe.

Servicios de partida (venían en el cuaderno, créalos en `src/services/productos.js`): `getProductos()` (`/products`), `getProducto(id)` (`/products/{id}`), `buscarProductos(texto)` (`/products/search?q=`), todos comprobando `response.ok`.

### Fases
1. **Infraestructura:** `QueryClient` + `QueryClientProvider` en `main.jsx`.
2. **El listado:** `["productos"]`; título y precio; `isPending` e `isError`.
3. **El detalle:** al pulsar, guarda el `id` y usa `["producto", id]`.
4. **La búsqueda:** input controlado + `["productos", "busqueda", texto]`: nueva petición sin ningún `useEffect` tuyo (`enabled: texto.length > 0`).
5. **Demuestra el dedupe:** monta el listado dos veces (deja un comentario: en Network solo sale una petición).

### ✅ Criterios
- Carga, error y datos con `isPending` / `isError` / `data`.
- El detalle usa `["producto", id]` y cambia con el producto.
- El buscador dispara peticiones sin `useEffect`.
- Con dos listados, en Network solo hay una petición.
- Con una URL rota, la UI avisa y no revienta.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
