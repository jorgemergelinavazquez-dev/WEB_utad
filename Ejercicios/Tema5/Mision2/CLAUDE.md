# Tema 5 · Misión 2 · La galería de «DevFolio» 🖼️

🟡 Misión de clase del tema 5 (Tailwind CSS) de Programación Web 1.

## Reglas

- Es una **misión de clase** (diapositiva amarilla), no la entrega de la Arena.
- Cumple las fases y **todos** los criterios de aceptación, pero de forma básica: nada de extras. Los retos 🚀 **no** se hacen salvo que te lo pida.
- CSS/estilos: solo lo mínimo que pida la misión (p. ej. una clase para marcar algo); nada de diseño.
- Si al enunciado le faltan datos (vienen «en el cuaderno»), invéntalos tú, sencillos y coherentes con los criterios.
- Comentarios breves en español solo donde ayuden; lo que el enunciado pida anotar o explicar va como comentario.

## Dónde va

Proyecto Vite en esta misma carpeta: `npm create vite@latest . -- --template react`, `npm install tailwindcss @tailwindcss/vite`, `tailwindcss()` en `vite.config.js` y `src/index.css` con `@import "tailwindcss";`. Borra `App.css`. Solo utilidades de Tailwind, sin `tailwind.config.js`.

## Enunciado

🟡 IA como pair · ⏱ ≈ 75 min · cuaderno 5, nivel 2

🎯 **Objetivo:** rejilla de tarjetas de proyecto con microinteracciones: al pasar el ratón «pasan cosas», sin parpadeos.
🧰 **Practica:** `group`/`group-hover`, `transition`, `duration-*`, `scale`/`translate`, `overflow-hidden`, `object-cover`, `.map()`.

### Fases
1. **Datos:** array `proyectos` (título, descripción, imagen de `https://picsum.photos/seed/<algo>/600/400`, etiquetas) renderizado con `.map()` y `key`.
2. **Tarjeta base:** imagen `h-48 w-full object-cover`, título, descripción, badges `rounded-full text-xs`.
3. **Rejilla:** 1 → 2 (`sm:`) → 3 (`lg:`) columnas.
4. **group:** zoom sutil de la imagen (`group-hover:scale-105` + `overflow-hidden`), título en color de acento, flecha «→» con `group-hover:translate-x-1`. Todo con `transition duration-300`.
5. **Foco:** la tarjeta es un enlace con `focus-visible:ring-2`.

### ✅ Criterios
- Tarjetas generadas desde el array con `.map()` y `key`.
- La rejilla cambia 1 → 2 → 3 columnas según el ancho.
- El zoom no desborda la tarjeta (esquinas intactas).
- Todas las reacciones dependen del `group`, no de `hover:` sueltos.
- Transiciones suaves; nada cambia «a saltos».
- Se navega con teclado y el foco es visible.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
