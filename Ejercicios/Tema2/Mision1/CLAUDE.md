# Tema 2 · Misión 1 · «Aurora FM»: el gestor de playlists inmutable 📻

🟡 Misión de clase del tema 2 (JavaScript avanzado) de Programación Web 1.

## Reglas

- Es una **misión de clase** (diapositiva amarilla), no la entrega de la Arena.
- Cumple las fases y **todos** los criterios de aceptación, pero de forma básica: nada de extras. Los retos 🚀 **no** se hacen salvo que te lo pida.
- CSS/estilos: solo lo mínimo que pida la misión (p. ej. una clase para marcar algo); nada de diseño.
- Si al enunciado le faltan datos (vienen «en el cuaderno»), invéntalos tú, sencillos y coherentes con los criterios.
- Comentarios breves en español solo donde ayuden; lo que el enunciado pida anotar o explicar va como comentario.

## Dónde va

Todo en esta carpeta: `index.html` mínimo que carga `main.js` con `<script type="module" src="main.js"></script>`, y el módulo `playlist.js`. JavaScript puro. (Para que funcionen los módulos, ábrelo con un servidor local: `npx serve .` o Live Server.)

## Enunciado

🟡 IA como pair · ⏱ 90 min · cuaderno 2, nivel 2

🎯 **Objetivo:** un módulo de playlist donde ninguna función modifique los datos originales, y que sobreviva a un cierre del navegador.
🧰 **Practica:** métodos inmutables, map/filter/reduce, `Object.groupBy`, `structuredClone`, JSON y `localStorage`.

```js
// playlist.js — datos de partida (5 canciones)
export const cancionesIniciales = [
  { id: 1, titulo: "Midnight City", artista: "M83",
    genero: "synthpop", duracion: 243, favorita: false },
  // …
];
```

Las otras 4 canciones vienen en el cuaderno y no las tengo: invéntalas tú de forma que **la suma de las 5 duraciones sea 1285 s («21:25»)** y que haya géneros `clásica`, `rock` y `synthpop`.

### Fases
1. **Operaciones básicas:** `agregar`, `eliminar`, `alternarFavorita` → devuelven un array nuevo.
2. **Consultas:** `duracionTotal` (`"mm:ss"`, con `reduce`), `ordenarPor` (`toSorted`), `porGenero` (`Object.groupBy`).
3. **Instantáneas:** `crearInstantanea` con `structuredClone`; demuestra en consola que la copia es independiente.
4. **Persistencia:** `guardar`/`cargar` en `localStorage` (clave `"aurora-fm"`); JSON corrupto → `cancionesIniciales`, con `try/catch`.
5. **Demo:** `main.js` importa el módulo, encadena operaciones, guarda, recarga y lo muestra en consola.

### ✅ Criterios
- Ninguna función muta sus argumentos: `console.log` del original antes y después lo demuestra.
- `duracionTotal(cancionesIniciales)` devuelve `"21:25"`.
- `porGenero` agrupa en clásica, rock y synthpop.
- Modificar una instantánea de `structuredClone` no toca la lista original (ni sus objetos anidados).
- `cargar()` no lanza excepción aunque guardes basura a mano en `"aurora-fm"`.
- Todo en un módulo ES con `export`/`import`.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
