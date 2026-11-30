# Tema 5 · Misión 3 · «Aurora UI», tu librería de componentes 🧱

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

🎯 **Objetivo:** un pequeño sistema de diseño propio: `<Boton>`, `<Badge>`, `<Card>` e `<Input>` con variantes, tokens en `@theme` y combinación segura de clases.
🧰 **Practica:** `@theme`, `clsx` + `tailwind-merge`, patrón de variantes, componentes por props. Instala `clsx` y `tailwind-merge`.

### Fases
1. **Tokens:** rampa `--color-aurora-50…700` (en `oklch`), `--font-display`, `--radius-card`.
2. `cn()` en `src/nivel2/aurora/cn.js`, con `rounded-card` registrado (`extendTailwindMerge`).
3. `<Boton>`: variantes `solido`/`contorno`/`fantasma`, tamaños `sm`/`md`/`lg`, `className` sobrescribible.
4. `<Badge>` (colores) y `<Card>` (`rounded-card`, sombra, `dark:`).
5. `<Input>` con etiqueta, estado de error y foco accesible.
6. `Showcase.jsx` con todas las variantes.

### ✅ Criterios
- Los cuatro componentes viven en `src/nivel2/aurora/` y se usan solo vía props.
- `bg-aurora-*`, `font-display` y `rounded-card` funcionan (tokens de `@theme`).
- `cn()` resuelve conflictos: `className="px-8"` elimina el `px-4` base y `rounded-none` el `rounded-card`.
- Ninguna variante se construye concatenando trozos (`bg-${color}` prohibido).
- `disabled` y foco por teclado cuidados en botón e input.
- La Showcase renderiza todo sin errores en consola.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
