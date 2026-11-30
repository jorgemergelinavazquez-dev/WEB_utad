# Tema 5 · Misión 1 · La landing de «Lumen» 💡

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

🟡 IA como pair · ⏱ ≈ 90 min · cuaderno 5, nivel 2

🎯 **Objetivo:** landing completa (hero, features, precios) responsive y con modo oscuro, para una app de hábitos de estudio.
🧰 **Practica:** Flexbox/Grid, tipografía, `md:`/`lg:`, `dark:`, `@custom-variant`.

```css
/* Fase 1: src/index.css — modo oscuro por clase */
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));
```

### Fases
1. **Tema:** activar `dark` por clase en `<html>`.
2. **Hero:** `min-h-screen`, titular `text-4xl md:text-6xl`, dos botones. En móvil se apilan; desde `sm:` en fila.
3. **Features:** rejilla de 3 tarjetas, 1 columna en móvil y 3 desde `lg:`, misma altura, `gap-*`.
4. **Precios:** el plan Pro destaca (`lg:scale-105`, borde de color, etiqueta «Recomendado») sin romper la rejilla.
5. **Modo oscuro:** botón fijo arriba a la derecha y pares `dark:` en toda la página.

### ✅ Criterios
- Se ve bien a 375, 768 y 1280 px sin scroll horizontal.
- El hero centra con Flexbox y los botones cambian de disposición según el breakpoint.
- Las features usan grid con `gap-*` y colapsan a una columna en móvil.
- El plan Pro destaca sin CSS propio.
- Todos los colores tienen su par `dark:` y el botón de tema funciona.
- Ningún valor arbitrario `[...]` en toda la página.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
