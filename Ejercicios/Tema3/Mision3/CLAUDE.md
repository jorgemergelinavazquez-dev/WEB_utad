# Tema 3 · Misión 3 · Videoclub Nébula 🎬

🟡 Misión de clase del tema 3 (React core) de Programación Web 1.

## Reglas

- Es una **misión de clase** (diapositiva amarilla), no la entrega de la Arena.
- Cumple las fases y **todos** los criterios de aceptación, pero de forma básica: nada de extras. Los retos 🚀 **no** se hacen salvo que te lo pida.
- CSS/estilos: solo lo mínimo que pida la misión (p. ej. una clase para marcar algo); nada de diseño.
- Si al enunciado le faltan datos (vienen «en el cuaderno»), invéntalos tú, sencillos y coherentes con los criterios.
- Comentarios breves en español solo donde ayuden; lo que el enunciado pida anotar o explicar va como comentario.

## Dónde va

Proyecto Vite en esta misma carpeta: `npm create vite@latest . -- --template react`. Limpia la plantilla (borra el CSS de ejemplo).

## Enunciado

🟡 IA como pair · ⏱ 2–3 h · cuaderno 3, nivel 2

🎯 **Objetivo:** buscador con filtros sobre datos locales, tema claro/oscuro global y `useEffect` solo donde está justificado.
🧰 **Practica:** estado derivado (filtrado en el render), `useContext`, `useEffect` con criterio, composición.

### Fases
1. **Catálogo:** `Catalogo` → `TarjetaPelicula` en rejilla (8 películas inventadas en `PELICULAS`: titulo, genero, año, nota).
2. **Búsqueda derivada:** input por título + `<select>` de género. La lista visible se calcula en el render. Prohibido guardarla en estado o filtrar con un efecto.
3. **Tema con contexto:** `TemaContext` con `{ tema, alternarTema }`; botón 🌙/☀️ en `Cabecera`; las tarjetas leen el tema con `useContext`.
4. **Un efecto justificado:** sincronizar `document.title` y `localStorage`; leer el tema inicial con `useState(() => localStorage.getItem("tema") ?? "claro")`.

```js
PELICULAS.filter((p) =>
  p.titulo.toLowerCase().includes(busqueda.toLowerCase()) &&
  (genero === "todos" || p.genero === genero))
```

CSS mínimo: rejilla y dos clases de tema (`claro`/`oscuro`, solo fondo y color).

### ✅ Criterios
- La lista filtrada no está en ningún `useState`.
- Búsqueda y género se combinan.
- El tema llega a las tarjetas por `useContext`, sin prop drilling.
- El único `useEffect` es el de título/localStorage.
- Con cero resultados, mensaje amable.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
