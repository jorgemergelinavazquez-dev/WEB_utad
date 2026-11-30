# Tema 3 · Misión 1 · Trivial de la Academia 🚀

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

🟡 IA como pair · ⏱ 90–120 min · cuaderno 3, nivel 2

🎯 **Objetivo:** un quiz completo con estado, puntuación y pantalla de resultados.
🧰 **Practica:** varios `useState`, «pantallas» por renderizado condicional, listas con `key`, estado derivado, inmutabilidad.

```js
// src/misiones/quiz/preguntas.js
export const PREGUNTAS = [
  { id: "q1",
    texto: "¿Qué hook añade memoria a un componente?",
    opciones: ["useEffect", "useState", "useRef", "useContext"],
    correcta: 1 },
  // … q2, q3, q4  (invéntalas, de React)
];
```

### Fases
1. **Pantalla de pregunta:** `Quiz.jsx` con `indice` y `puntos`; texto y opciones como botones (lista con `key`).
2. **Responder y avanzar:** acierto → +1; siempre → siguiente pregunta.
3. **Pantalla final:** si `indice` llega al final, componente `Resultado` («N de M aciertos», mensaje por porcentaje, «Jugar otra vez» que reinicia ambos estados).
4. **Feedback visual:** estado `seleccion` (índice pulsado o `null`) para marcar la opción verde/roja antes de avanzar (botón «Siguiente»). La clase de cada botón se calcula en el render; un `.css` mínimo con `.correcta` y `.incorrecta`.

### ✅ Criterios
- El quiz avanza pregunta a pregunta y la puntuación es correcta.
- La pantalla final muestra los aciertos y permite reiniciar.
- Los botones de opciones se generan con `.map()` y `key` estable.
- El porcentaje/mensaje final se deriva de `puntos`, sin guardarse en estado.
- No hay warnings en la consola.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
