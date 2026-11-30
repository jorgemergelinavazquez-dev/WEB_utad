# Tema 1 · Misión 1 · El oráculo de los números 🔮

🟡 Misión de clase del tema 1 (Introducción a JavaScript) de Programación Web 1.

## Reglas

- Es una **misión de clase** (diapositiva amarilla), no la entrega de la Arena.
- Cumple las fases y **todos** los criterios de aceptación, pero de forma básica: nada de extras. Los retos 🚀 **no** se hacen salvo que te lo pida.
- CSS/estilos: solo lo mínimo que pida la misión (p. ej. una clase para marcar algo); nada de diseño.
- Si al enunciado le faltan datos (vienen «en el cuaderno»), invéntalos tú, sencillos y coherentes con los criterios.
- Comentarios breves en español solo donde ayuden; lo que el enunciado pida anotar o explicar va como comentario.

## Dónde va

Todo en esta carpeta: `index.html`, `styles.css` (solo si hace falta) y `app.js` enlazado con `<script src="app.js" defer></script>`. JavaScript puro, sin librerías.

## Enunciado

🟡 IA como pair · ⏱ 60–90 min · cuaderno 1, nivel 2

🎯 **Objetivo:** el juego «Adivina el número» (1–100) completo en el navegador.
🧰 **Practica:** const/let, `Number()` y `===`, condicionales, template literals, `querySelector`, `textContent`, evento `click`.

```js
// app.js — el oráculo elige su número secreto:
const secreto = Math.floor(Math.random() * 100) + 1;
console.log("(psst... el secreto es", secreto, ")");
```

### Fases
1. **Conexión:** `app.js` carga con `defer`; selecciona input, botón y párrafos.
2. **Primera consulta:** click → lee el valor, `Number()`, muéstralo.
3. **El oráculo responde:** mayor / menor / correcto; valor vacío o fuera de 1–100 → aviso sin gastar intento.
4. **El marcador:** `let intentos` visible en pantalla.
5. **Fin de partida:** al acertar, `boton.disabled = true`.

### ✅ Criterios
- El script se carga con `defer` y no hay errores en consola.
- Vacío o fuera de rango: aviso y no incrementa intentos.
- Pistas mayor/menor correctas en todos los casos.
- El contador se actualiza en cada consulta válida.
- Al acertar: mensaje con los intentos y botón desactivado.
- Ningún `console.log` con el secreto en la versión final.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
