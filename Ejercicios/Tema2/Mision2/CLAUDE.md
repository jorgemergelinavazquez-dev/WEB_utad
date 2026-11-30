# Tema 2 · Misión 2 · «Pokédex de campo»: asincronía en estado salvaje 🎓

🟡 Misión de clase del tema 2 (JavaScript avanzado) de Programación Web 1.

## Reglas

- Es una **misión de clase** (diapositiva amarilla), no la entrega de la Arena.
- Cumple las fases y **todos** los criterios de aceptación, pero de forma básica: nada de extras. Los retos 🚀 **no** se hacen salvo que te lo pida.
- CSS/estilos: solo lo mínimo que pida la misión (p. ej. una clase para marcar algo); nada de diseño.
- Si al enunciado le faltan datos (vienen «en el cuaderno»), invéntalos tú, sencillos y coherentes con los criterios.
- Comentarios breves en español solo donde ayuden; lo que el enunciado pida anotar o explicar va como comentario.

## Dónde va

Todo en esta carpeta: `pokedex.js` (el módulo) y `main.js` que lo prueba. Se ejecuta con Node 20+ (`node main.js`), añadiendo un `package.json` con `"type": "module"`.

## Enunciado

🟡 IA como pair · ⏱ 90 min · cuaderno 2, nivel 2

🎯 **Objetivo:** un módulo asíncrono que consulte Pokémon reales (PokéAPI), tolere fallos de red y cargue equipos en paralelo.
🧰 **Practica:** `fetch`, `async/await`, `try/catch`, errores personalizados, `Promise.all`, `allSettled` y `race`.

```js
const BASE = "https://api.pokeapi.co"; // ⚠️ URL incorrecta a propósito

export class ErrorPokedex extends Error {
  constructor(mensaje, codigo) {
    super(mensaje);
    this.name = "ErrorPokedex";
    this.codigo = codigo;
  }
}
```

La URL viene mal a propósito: corrígela (la buena es `https://pokeapi.co/api/v2/pokemon/`) y deja un comentario de qué estaba mal.

### Fases
1. **Consulta básica:** `obtenerPokemon(nombre)` → `{ nombre, id, tipos, peso }`, comprobando `respuesta.ok`.
2. **Errores con clase:** lanza `ErrorPokedex` con `codigo` cuando no sea ok; quien llama distingue con `instanceof` un 404 de un fallo de red.
3. **Equipo en paralelo:** `obtenerEquipo(nombres)` con `Promise.all`; mide con `console.time` frente a la versión secuencial.
4. **Tolerante a fallos:** `obtenerEquipoSeguro` con `allSettled` → `{ capturados, escapados }`.
5. **Paciencia limitada:** `conTimeout(promesa, ms)` con `Promise.race`; nada tarda más de 4 s.

### ✅ Criterios
- `obtenerPokemon("pikachu")` resuelve con `{ nombre: "pikachu", id: 25, tipos: ["electric"], … }`.
- `obtenerPokemon("misingno")` rechaza con un `ErrorPokedex` de `codigo` 404 (no con un `TypeError`).
- `Promise.all` con un equipo de 6 es claramente más rápido que la versión secuencial (mediciones en un comentario).
- `obtenerEquipoSeguro(["pikachu", "misingno", "eevee"])` resuelve con 2 capturados y 1 escapado.
- `conTimeout` funciona con cualquier promesa, no solo con las de la Pokédex.
- Ningún error acaba como unhandled rejection.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
