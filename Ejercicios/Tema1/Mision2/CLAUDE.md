# Tema 1 · Misión 2 · La forja de claves 🔐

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

🎯 **Objetivo:** generador de contraseñas con longitud y materiales configurables (letras, cifras, símbolos).
🧰 **Practica:** funciones con parámetros, bucles, strings e indexación, booleanos, checkboxes, `classList`.

### Fases
1. **La receta:** `forjarClave(longitud, usarNumeros, usarSimbolos)` → string. Función pura: no toca el DOM.
2. **El alfabeto:** letras + `"0123456789"` + `"!@#$%&*?"` según los booleanos.
3. **El martillo aleatorio:** `Math.floor(Math.random() * alfabeto.length)`.
4. **La entrega:** botón → `Number()`, `.checked`, mostrar en `#clave`.
5. **Control de calidad:** longitud fuera de 4–32 → aviso.

### ✅ Criterios
- `forjarClave` es pura y devuelve siempre un string.
- La clave tiene exactamente la longitud pedida.
- Sin casillas marcadas, solo letras.
- Cada pulsación genera una clave distinta.
- Longitud fuera de rango: aviso y sin clave.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
