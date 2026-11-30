# Tema 4 · Misión 3 · El muro de mensajes «Ágora» 🔄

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

🟡 IA como pair · ⏱ 75–90 min · cuaderno 4, nivel 2 · API: `https://jsonplaceholder.typicode.com/posts`

🎯 **Objetivo:** CRUD parcial (listar, crear, borrar) con `useMutation`, invalidación y validación de respuestas con Zod.
🧰 **Practica:** `useMutation`, `onSuccess`, `invalidateQueries`, `useQueryClient`, esquemas Zod sobre respuestas.

`servicios.js` de partida (venía en el cuaderno, créalo): `getMensajes()` que hace `esquemaMuro.parse(datos)` (array de `{ id: z.number(), title, body, userId }`, con `?_limit=10`), `crearMensaje(datos)` (POST) y `borrarMensaje(id)` (DELETE).

### Fases
1. **El muro:** `["mensajes"]` y tarjetas con `title` y `body`.
2. **Sabotea la respuesta:** deja comentada la línea `id: z.string()` que lleva la query a `isError` (tarda unos 7 s porque Query reintenta).
3. **Publicar:** RHF + Zod (título ≥ 5, cuerpo ≥ 10) → mutación que invalida `["mensajes"]`.
4. **Borrar:** botón 🗑️ con una segunda mutación que también invalida.
5. **Feedback total:** `isPending` en botones, `error.message`, éxito al publicar.

💡 jsonplaceholder simula las escrituras (responde `id: 101`, no persiste): lo que importa es mutación → invalidación → refetch.

### ✅ Criterios
- La respuesta del muro pasa por `esquemaMuro.parse`.
- Romper el esquema lleva la query a `isError`.
- No se publica con título o cuerpo cortos.
- Al publicar se ve el refetch en Network.
- Borrar dispara un DELETE y también invalida.
- Ninguna acción deja la UI congelada sin feedback.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
