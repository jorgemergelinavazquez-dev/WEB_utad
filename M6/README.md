# M6 · Boss Final — Recipe Box en Next.js 16

> **Producción (Vercel):** _pendiente_

Mi **Recipe Box** (buscador de recetas con la API de TheMealDB, de la M3–M5) pasada a **Next.js 16 con App Router**: rutas de verdad, datos pedidos en el servidor con Server Components, una ruta dinámica para el detalle de cada receta y **mi propio API** (Route Handlers) para «My recipes», en lugar de json-server. Mantiene el diseño «Cuaderno de cocina» de la M5 con Tailwind CSS v4.

## Qué ha cambiado respecto a la M4 y la M5

_Pendiente: tabla M5 → M6 (Vite → Next.js, JavaScript → TypeScript, modal → ruta `/recetas/[slug]`, json-server → Route Handlers, fetch en el cliente → fetch en el servidor…)._

## Cómo arrancar

```bash
npm install
cp .env.example .env.local   # en Windows: copy .env.example .env.local
npm run dev                  # http://localhost:3000
```

Otros scripts: `npm run build`, `npm start`, `npm run lint`, `npm test` (modo watch) y `npm run test:run`.

## Rutas

_Pendiente: tabla con URL, fichero, qué muestra y si es estática o dinámica._

## Estructura

_Pendiente._

## Servidor y cliente

_Pendiente: tabla con cada `'use client'` y su motivo; qué se queda en el servidor y por qué._

## Mi API (Route Handlers)

_Pendiente: tabla con método, ruta, qué hace y códigos de estado._

## Data fetching, caché y errores

_Pendiente: caché de cada petición a TheMealDB y por qué; `notFound()`, `not-found.tsx`, `error.tsx` y el detalle del `loading.tsx` en el grupo `(listado)`._

## Tests

_Pendiente: qué se prueba, por qué esos casos y qué bug cazaría cada uno; test de regresión._

## Limitaciones

_Pendiente: «My recipes» se guarda en memoria del servidor; en Vercel cada instancia serverless tiene su propia memoria y se reinicia._

## Uso de IA

_Pendiente: modo agente (Claude Code). Instrucciones que le di, dónde se equivocó y cómo lo detecté, qué decidí yo. Registro completo en [PROMPTS.md](PROMPTS.md)._

## Autopsia

_Pendiente._
