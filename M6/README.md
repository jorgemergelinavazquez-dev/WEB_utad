# M6 · Boss Final — Recipe Box en Next.js 16

> **Producción (Vercel):** **https://recipebox-weld.vercel.app**
> (rama de producción `M6`, Root Directory `M6`, variable `MEALDB_URL` configurada en Vercel)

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

**«My recipes» se guarda en la memoria del servidor, no en una base de datos.** El almacén (`src/lib/almacen.ts`) es un array en `globalThis`:

- **En local** (`npm run dev` o `npm start`) hay un solo proceso, así que lo que creas se mantiene hasta que paras el servidor.
- **En Vercel**, las rutas del servidor se ejecutan como **funciones serverless**: Vercel arranca copias (instancias) cuando llegan peticiones, puede tener varias a la vez y las apaga cuando no hay tráfico. **Cada instancia tiene su propia memoria.** Por eso una receta creada con un `POST` puede no aparecer en un `GET` que atiende otra instancia, y todo vuelve a la semilla (la tortilla de patatas) cuando la instancia se apaga y en cada despliegue.

**Comprobado en producción el 12/12/2026:** un `POST /api/recetas` respondió **201** (con su `Location`) a las 23:11:21; a los pocos segundos, `GET /api/recetas/<id>` dio **404** diez veces seguidas y la lista solo tenía la semilla. En una prueba anterior, con todo atendido por la misma instancia «caliente», la receta sí aparecía en las 20 lecturas: depende de qué instancia conteste.

Es lo esperable sin base de datos. En una aplicación real se guardaría en una base de datos (por ejemplo Postgres, Redis o un almacén clave-valor) y el resto del código no cambiaría: solo `almacen.ts`.

## Uso de IA

_Pendiente: modo agente (Claude Code). Instrucciones que le di, dónde se equivocó y cómo lo detecté, qué decidí yo. Registro completo en [PROMPTS.md](PROMPTS.md)._

## Autopsia

_Pendiente._
