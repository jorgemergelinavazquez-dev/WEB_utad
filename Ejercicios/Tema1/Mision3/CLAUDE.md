# Tema 1 · Misión 3 · La tarjeta holográfica 🪪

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

🎯 **Objetivo:** tarjeta de presentación que reacciona a eventos, cambia de tema y esconde un secreto.
🧰 **Practica:** `mouseover`/`mouseout`/`input`/`keydown`, `classList`, arrays y un closure de verdad.

### Fases
1. **Holografía:** `mouseover` añade brillo, `mouseout` la quita.
2. **Edición en vivo:** `input` actualiza `#nombre`; vacío → «Tu nombre».
3. **El alternador (closure):** `crearAlternador(temas)` devuelve una función que da el siguiente tema y vuelve al principio (`%`). El índice es privado.
4. **Conectar el botón:** quitar la clase del tema actual, poner la nueva.
5. **El secreto:** `keydown` en `document`, tecla `h` → lema «✨ Modo holograma desbloqueado».

Aquí sí hace falta un `styles.css` mínimo: una clase `brillo` y 2–3 clases de tema (solo color de fondo y texto).

### ✅ Criterios
- Brilla al entrar el ratón y deja de brillar al salir.
- El nombre se actualiza tecla a tecla; vacío → texto por defecto.
- `crearAlternador` usa un closure: el índice no es global.
- Dos alternadores con arrays distintos son independientes (demuéstralo en consola).
- El ciclo de temas es infinito.
- La tecla `h` desbloquea el secreto.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
