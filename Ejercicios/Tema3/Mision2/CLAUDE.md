# Tema 3 · Misión 2 · Forja de hábitos 🔥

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

🎯 **Objetivo:** gestor de hábitos donde el estado vive en el padre y los hijos solo reciben datos y funciones.
🧰 **Practica:** levantar el estado, flujo unidireccional, inmutabilidad, input controlado.

```
AppHabitos         ← dueña del estado (array de hábitos)
├── FormularioHabito ← input controlado + «Añadir»
├── ListaHabitos     ← recibe hábitos y funciones por props
│   └── TarjetaHabito ← «Hecho hoy» y «Eliminar»
└── PanelResumen     ← totales DERIVADOS
```

Cada hábito: `{ id, nombre, hechoHoy, racha }`.

### Fases
1. Versión estática con props.
2. Estado arriba y «Hecho hoy» con `map` + spread (suma racha).
3. Añadir (`crypto.randomUUID()`) y eliminar (`filter`).
4. Resumen derivado («X de Y hoy», mejor racha).

### ✅ Criterios
- El array vive en un único `useState` en el padre.
- Los hijos modifican el estado solo vía funciones recibidas por props.
- Ninguna operación muta: solo spread, `map` y `filter`.
- El formulario limpia el input tras añadir y rechaza hábitos vacíos.
- `PanelResumen` tiene cero `useState`.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
