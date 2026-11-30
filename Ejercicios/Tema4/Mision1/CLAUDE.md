# Tema 4 · Misión 1 · Inscripción a la hackathon «HackU-tad 2026» 📋

🟡 Misión de clase del tema 4 (Formularios y peticiones HTTP) de Programación Web 1.

## Reglas

- Es una **misión de clase** (diapositiva amarilla), no la entrega de la Arena.
- Cumple las fases y **todos** los criterios de aceptación, pero de forma básica: nada de extras. Los retos 🚀 **no** se hacen salvo que te lo pida.
- CSS/estilos: solo lo mínimo que pida la misión (p. ej. una clase para marcar algo); nada de diseño.
- Si al enunciado le faltan datos (vienen «en el cuaderno»), invéntalos tú, sencillos y coherentes con los criterios.
- Comentarios breves en español solo donde ayuden; lo que el enunciado pida anotar o explicar va como comentario.

## Dónde va

Proyecto Vite en esta misma carpeta: `npm create vite@latest . -- --template react`. Limpia la plantilla (borra el CSS de ejemplo). Instala solo lo que haga falta (`react-hook-form`, `zod`, `@hookform/resolvers`, `@tanstack/react-query`).

## Enunciado

🟡 IA como pair · ⏱ 60–75 min · cuaderno 4, nivel 2

🎯 **Objetivo:** formulario multi-campo con RHF + Zod, validación cruzada y reset tras el envío.
🧰 **Practica:** `useForm`, `register`, `zodResolver`, `z.enum`, `z.literal`, `.refine`, checkbox múltiple, `reset`, `isSubmitting`.

### Fases
1. **El esquema primero** (`esquema.js`): `nombre`, `email`, `nivel` (`z.enum`: principiante/intermedia/avanzada), `lenguajes` (array, al menos uno), `github` (URL opcional), `aceptaNormas` (`z.literal(true)`).
2. **Validación cruzada:** nivel «avanzada» ⇒ `github` obligatorio. Error en `github` con `path`.
3. **El formulario:** `useForm({ resolver, defaultValues })`; `lenguajes` = checkboxes con el mismo `register` y distinto `value`.
4. **Envío y limpieza:** `setTimeout` de 1 s, «¡Inscripción recibida! 🎉», `reset()`, botón con `isSubmitting`.

💡 `defaultValues: { lenguajes: [] }` · error del array: `errors.lenguajes?.message` · URL opcional: `z.url().optional().or(z.literal(""))` · `.refine` recibe el objeto completo.

### ✅ Criterios
- Con el formulario vacío, al pulsar «Inscribirme» aparecen todos los errores y `onSubmit` no se ejecuta.
- No se puede enviar sin marcar al menos un lenguaje.
- Nivel «avanzada» + github vacío + resto correcto → error en el campo github.
- Nivel «principiante» + github vacío → se envía sin problema.
- Tras un envío correcto, el formulario queda limpio y se ve el mensaje de éxito.
- El botón muestra «Enviando…» y está deshabilitado durante el envío.
- El `<form>` tiene `noValidate` y todos los mensajes los pone Zod.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
