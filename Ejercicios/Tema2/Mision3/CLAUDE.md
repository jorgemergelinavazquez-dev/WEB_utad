# Tema 2 · Misión 3 · «Operación TypeScript»: la gran migración 🛡️

🟡 Misión de clase del tema 2 (JavaScript avanzado) de Programación Web 1.

## Reglas

- Es una **misión de clase** (diapositiva amarilla), no la entrega de la Arena.
- Cumple las fases y **todos** los criterios de aceptación, pero de forma básica: nada de extras. Los retos 🚀 **no** se hacen salvo que te lo pida.
- CSS/estilos: solo lo mínimo que pida la misión (p. ej. una clase para marcar algo); nada de diseño.
- Si al enunciado le faltan datos (vienen «en el cuaderno»), invéntalos tú, sencillos y coherentes con los criterios.
- Comentarios breves en español solo donde ayuden; lo que el enunciado pida anotar o explicar va como comentario.

## Dónde va

Proyecto Vite Vanilla + TypeScript en esta misma carpeta: `npm create vite@latest . -- --template vanilla-ts`. Borra el contenido de ejemplo.

## Enunciado

🟡 IA como pair · ⏱ 75 min · cuaderno 2, nivel 2

🎯 **Objetivo:** migrar el módulo de Aurora FM (la Misión 1, en `../Mision1/playlist.js`; si no existe, créalo igual: agregar, eliminar, alternarFavorita, duracionTotal, ordenarPor, porGenero, crearInstantanea, guardar, cargar) a un proyecto Vite (Vanilla + TypeScript) completamente tipado.
🧰 **Practica:** npm, `package.json`, Vite, tipos básicos, `interface`, uniones, `readonly` y genéricos.

### Fases
1. **El andamio:** proyecto Vite, `npm run dev`; localiza los scripts y el `.gitignore` (explícalo en un `NOTAS.md` corto).
2. **La forma de los datos:** `src/tipos.ts` con `interface Cancion` (`readonly id`) y `type CampoOrden`.
3. **Migración:** `playlist.js` → `src/playlist.ts`, todas las firmas anotadas.
4. **Rompe cosas a propósito:** `ordenarPor("precio")`, reasignar `id`, canción sin `duracion`. Déjalas comentadas con el mensaje exacto del error al lado.
5. **Un genérico propio:** `ultima<T>(lista: T[]): T | undefined` usado con `Cancion[]` y con `string[]`.

### ✅ Criterios
- `npm run dev` levanta y `npm run build` compila sin errores.
- Todas las funciones públicas con tipos explícitos en parámetros y retorno.
- Los tres errores provocados aparecen subrayados antes de ejecutar.
- `ultima` funciona con dos tipos distintos sin `any`.
- Ningún `any` en el proyecto.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
