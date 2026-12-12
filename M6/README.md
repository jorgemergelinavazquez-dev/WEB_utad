# M6 · Boss Final — Recipe Box en Next.js 16

> **Producción (Vercel):** **https://recipebox-weld.vercel.app**
> (rama de producción `M6`, Root Directory `M6`, variable `MEALDB_URL` configurada en Vercel)

Mi **Recipe Box** (buscador de recetas con la API de TheMealDB, de la M3 a la M5) pasada a **Next.js 16 con App Router**. Tiene rutas de verdad, datos pedidos en el servidor con Server Components, una ruta dinámica para el detalle de cada receta (`/recetas/[slug]`) y **mi propio API** con Route Handlers (`/api/recetas`) para «My recipes», en lugar de json-server. Mantiene el diseño «Cuaderno de cocina» de la M5 con Tailwind CSS v4.

La interfaz está en inglés (TheMealDB solo tiene recetas en inglés); el código, los comentarios y este README, en español.

## Qué ha cambiado respecto a la M4 y la M5

| | M4 / M5 | M6 |
|---|---|---|
| Herramienta | Vite + React (SPA) | **Next.js 16** (App Router, Turbopack) + React 19 |
| Lenguaje | JavaScript | **TypeScript** |
| Navegación | Pestañas con un `useState` (`vista`) | **Rutas de verdad** con `<Link>`: `/recetas`, `/favoritas`, `/mis-recetas` |
| Detalle de receta | Modal (`<dialog>` con `useEffect` y `useRef`) | **Página propia** `/recetas/[slug]` (Server Component, URL compartible) |
| Datos de TheMealDB | `fetch` en el cliente con TanStack Query | `fetch` **en el servidor** (Server Components `async`), con caché elegida por petición |
| Búsqueda y filtros | Una búsqueda y un filtro por categoría de los resultados | **Catálogo completo** (791 recetas) filtrado en el servidor: Ingredients, Meal type y Diet combinables, más la búsqueda por nombre; todo el estado en la URL |
| Buscador | Client Component con `useState` y `onSubmit` | `<form method="get">` normal: **Server Component** |
| «My recipes» | json-server | **Mi API** (`/api/recetas`, Route Handlers) con almacén en memoria; el **mismo esquema Zod** en el formulario y en el servidor |
| Tests | — | **Vitest + React Testing Library**: 147 tests y 100 % de cobertura |
| Despliegue | — | **Vercel** |

## Cómo arrancar

Hace falta Node.js 20 o superior.

```bash
npm install
cp .env.example .env.local   # en Windows: copy .env.example .env.local
npm run dev                  # http://localhost:3000
```

`.env.local` lleva una sola variable, `MEALDB_URL=https://www.themealdb.com/api/json/v1/1`, sin `NEXT_PUBLIC_`: solo la lee el servidor.

| Script | Para qué |
|---|---|
| `npm run build` y `npm start` | Versión de producción en local |
| `npm run lint` | ESLint |
| `npm test` | Vitest en modo watch |
| `npm run test:run` | Toda la suite una vez |
| `npm run test:coverage` | La suite con el informe de cobertura; falla si algo baja del 100 % |

## Rutas

| URL | Fichero | Qué muestra | Tipo |
|---|---|---|---|
| `/` | `app/page.tsx` | Portada: cartel, buscador y «Surprise me» | Estática (SSG) |
| `/recetas` | `app/recetas/(listado)/page.tsx` | Listado con búsqueda (`?q=`) y filtros (`?ingrediente=`, `?tipo=`, `?dieta=`, `?mostrar=`) | Dinámica (lee `searchParams`) |
| `/recetas/[slug]` | `app/recetas/[slug]/page.tsx` | **Ruta dinámica**: detalle de una receta | Dinámica (`await params`) |
| `/recetas/aleatoria` | `app/recetas/aleatoria/page.tsx` | Elige una receta al azar y redirige a ella (307) | Dinámica (`cache: 'no-store'`) |
| `/favoritas` | `app/favoritas/page.tsx` | Favoritas guardadas en este navegador | Estática; la lista se pinta en el cliente |
| `/mis-recetas` | `app/mis-recetas/page.tsx` | Formulario «Share your recipe» y recetas del API | Estática; los datos los pide el cliente |
| `/api/recetas` y `/api/recetas/[id]` | `app/api/recetas/…/route.ts` | Mi API (ver más abajo) | Dinámicas |

**Layouts anidados:**
- `app/layout.tsx` (raíz): `<html>`, fuentes, script del tema, cabecera con navegación y pie.
- `app/recetas/layout.tsx`: envuelve el listado y el detalle con el resumen del catálogo («791 recipes from 37 cuisines»), que llega en streaming dentro de un `<Suspense>`.
- `app/mis-recetas/layout.tsx`: monta TanStack Query solo en esa ruta.

**El grupo de rutas `(listado)`** no cambia la URL. Sirve para que el `loading.tsx` del listado envuelva solo el listado y no el detalle (ver «Errores y 404»).

**El slug** es `52772-teriyaki-chicken-casserole`: el id de TheMealDB delante y el nombre detrás, en minúsculas, sin tildes y con guiones (`src/lib/slug.ts`).
- Sin id (`/recetas/abc`), la página da 404 **sin preguntar a TheMealDB**.
- Si el id existe pero el nombre no es el suyo (`/recetas/52772-loquesea` o `/recetas/52772`), redirige con un **308** a la URL buena.

## Estructura

```
M6/
├── src/
│   ├── app/            rutas: page, layout, loading, error, not-found y api/…/route.ts
│   ├── components/     Server Components por defecto; los de cliente llevan 'use client'
│   ├── lib/            lógica pura (slug, filtros, transformación de TheMealDB, tema)
│   │                   y acceso a datos: mealdb.ts (solo servidor), almacen.ts (API),
│   │                   mis-recetas-api.ts y favoritas.ts (cliente)
│   └── schemas/        Zod: receta.ts y opciones.ts (compartidos por formulario y API)
├── vitest.config.mts   tests: jsdom, alias @/ y cobertura con umbral del 100 %
├── CLAUDE.md           instrucciones para el agente (Claude Code)
└── PROMPTS.md          registro de todo lo que le pedí a la IA
```

Los tests (`*.test.ts` y `*.test.tsx`) van al lado de lo que prueban.

## Servidor y cliente

**Todo es Server Component salvo 9 hojas interactivas.** `'use client'` está lo más abajo posible: las barras, fichas, detalle y páginas que contienen esas hojas siguen siendo de servidor.

| Client Component | Por qué tiene que ser de cliente |
|---|---|
| `BotonTema` | Lee y escribe `localStorage`, cambia `<html>` y responde a `onClick` |
| `EnlaceNav` | Necesita `usePathname()` para marcar la pestaña actual (`aria-current`); un layout no conoce la ruta |
| `BotonFavorito` | Lee y escribe `localStorage` y responde a `onClick` (va dentro de la ficha y del detalle, que son Server) |
| `ListaFavoritas` | Las favoritas solo están en `localStorage` |
| `ContadorFavoritas` | El «(3)» de la pestaña, también de `localStorage` |
| `FormularioReceta` | React Hook Form: estado del formulario y eventos; `useMutation` para el `POST` |
| `ListaMisRecetas` | `useQuery` y `useMutation` (TanStack Query) contra mi API, y la confirmación de borrar |
| `Providers` | `QueryClientProvider` usa contexto de React; crea el `QueryClient` con `useState` para no compartir la caché entre usuarios en el servidor |
| `error.tsx` | Lo exige Next.js: es un *error boundary* de React |

**Lo que se queda en el servidor, y por qué:**
- **Las peticiones a TheMealDB** (`src/lib/mealdb.ts`, con `import 'server-only'`): la URL va en `MEALDB_URL` sin `NEXT_PUBLIC_` y nunca llega al navegador. El build fallaría si un Client Component importara ese archivo.
- **El filtrado del catálogo** (`src/lib/filtros.ts`): cada chapa de filtro es un `<Link>` cuya URL ya trae los filtros que quedarían al pulsarla, calculada en el servidor. No hace falta JavaScript en el cliente, el botón Atrás funciona y un filtro se puede compartir.
- **El buscador** es un `<form action="/recetas" method="get">`. Lleva los filtros activos como campos ocultos para que buscar no los quite.
- **El detalle, las fichas, el panel de filtros y las páginas** solo pintan.

**La frontera es de datos.** De servidor a cliente solo pasan objetos planos (la receta a `BotonFavorito`, el `href` a `EnlaceNav`) y *children* ya pintados (las páginas dentro de `Providers`); nunca funciones.

**Comprobado en producción**, descargando el JavaScript de cada página: TanStack Query, React Hook Form y Zod **solo** llegan a `/mis-recetas`, y `mealdb.ts`, la URL de TheMealDB, `almacen.ts` y `filtros.ts` no llegan a ninguna página.

Dos detalles que no se ven a simple vista:
- **El tema y las favoritas no parpadean.** El servidor no conoce `localStorage`. El tema lo pone un script en el `<head>` antes de pintar (`<html suppressHydrationWarning>`), y el botón del tema tiene las dos etiquetas y el CSS (`dark:`) enseña la buena. La estrella de favorita es invisible hasta hidratar, para no enseñar una ☆ que luego cambie a ★.
- **`ListaFavoritas` (cliente) reutiliza `TarjetaReceta` y `ListaRecetas`**, que no llevan directiva. Al importarlas desde el cliente pasan a ser de cliente, y funciona porque no usan nada exclusivo del servidor; en el listado siguen siendo Server Components.

## Mi API (Route Handlers)

El almacén vive en `globalThis` (`src/lib/almacen.ts`) y no en un array del módulo, porque Next empaqueta por separado las páginas y los Route Handlers. Empieza con una semilla: la tortilla de patatas del `db.json` de la M4.

| Método | Ruta | Qué hace | Códigos |
|---|---|---|---|
| `GET` | `/api/recetas` | Lista las recetas | **200** |
| `POST` | `/api/recetas` | Crea una receta | **201** con la receta y la cabecera `Location: /api/recetas/<id>` · **400** `{ error: 'Invalid JSON' }` si el cuerpo no es JSON · **400** `{ error: 'Invalid recipe', formErrors, fieldErrors }` si no pasa Zod |
| `GET` | `/api/recetas/[id]` | Una receta | **200** · **404** `{ error: 'Not found' }` |
| `DELETE` | `/api/recetas/[id]` | Borra una receta | **204** sin cuerpo (`new Response(null, { status: 204 })`) · **404** |
| Otros (`PUT`, `PATCH`…) | | No existen | **405**: lo responde Next.js solo |

- **El servidor nunca se fía del cliente.** El `POST` valida con el **mismo** `esquemaReceta` que usa el formulario, porque cualquiera puede llamar al API con `curl` saltándose el formulario. Se guardan los datos ya limpios de Zod (recortados, números, ingredientes en array), no lo que mandó el cliente.
- **El esquema acepta su propia salida.** El formulario manda al API el resultado validado y el servidor lo vuelve a validar sin que falle; hay un test para ello.
- **El `id` y la fecha los pone el servidor** (`crypto.randomUUID()` y `new Date().toISOString()`).
- **El email se guarda pero el API nunca lo devuelve.** Si el `GET` lo incluyera, cualquiera podría leer los emails de todos.
- **Lo consume la propia app**, desde el cliente con TanStack Query («My recipes»). Tras crear o borrar se hace `invalidateQueries(['misRecetas'])`. Los Server Components no llaman a su propio API: durante el build no hay servidor al que llamar.
- **¿Por qué Route Handler y no Server Action** (que los apuntes recomiendan para mutaciones internas)? Porque el enunciado pide un Route Handler consumido desde la propia app, y así el API también sirve para clientes externos.

Todos los códigos están comprobados con `curl` en local y en producción.

## Data fetching, caché y errores

Todas las peticiones a TheMealDB se hacen en el servidor, con `async`/`await` en Server Components, a través de `src/lib/mealdb.ts`. No hay `useEffect` para pedir datos.

| Petición | Caché | Por qué |
|---|---|---|
| Catálogo completo (`search.php?f=a…z,0…9`, 36 peticiones de 6 en 6) | `next: { revalidate: 86400 }` (un día) | Cambia muy poco. Con él se filtra y busca sin volver a preguntar a TheMealDB |
| Detalle (`lookup.php?i=`) | `next: { revalidate: 3600 }` (una hora) | Una receta casi nunca cambia |
| Aleatoria (`random.php`) | `cache: 'no-store'` | Si se guardara, «Surprise me» daría siempre la misma |

**¿Por qué descargar el catálogo completo?** En TheMealDB cada receta tiene **una sola categoría**: una receta es «Pasta» o «Pork», nunca las dos. Su API gratuita no deja filtrar por varias cosas a la vez. Con los ingredientes de cada receta sí se pueden combinar filtros: «Pasta» cuenta la categoría Pasta **o** los ingredientes de pasta, y la dieta se calcula a partir de los ingredientes.

`cache()` de React evita pedir dos veces lo mismo en una visita: el catálogo, en el layout y la página; la receta, en `generateMetadata` y la página. `generateMetadata` pone el nombre de la receta como título de la pestaña.

**Errores y 404:**
- **`notFound()`** en `/recetas/[slug]`, si el slug no trae id o TheMealDB no conoce la receta, pinta `recetas/[slug]/not-found.tsx` con un **404 de verdad**. Ese archivo lleva su propio `metadata`, porque al llamar a `notFound()` Next descarta el `generateMetadata` de la página. Las URL que no existen van a `app/not-found.tsx`.
- **La trampa del `loading.tsx`.** Un `loading.tsx` envuelve su carpeta y todas sus subrutas. Si estuviera en `recetas/`, la respuesta de `/recetas/99999` empezaría a enviarse con el esqueleto (y con estado **200**) antes de saber que la receta no existe. Por eso el listado y su `loading.tsx` están en el grupo `(listado)` y el detalle da un 404 real. Comprobado con `curl` en `npm start` y en Vercel: 404, y 308 o 307 en las redirecciones.
- **`error.tsx`** (raíz, `'use client'`) recoge los errores inesperados, como TheMealDB caído, y se pinta dentro del layout, así que la cabecera y el tema siguen funcionando.
  - **«Try again» usa `retry()`.** En Next 16.3+ `retry()` vuelve a pedir los datos al servidor; `reset()`, el de los apuntes (escritos para Next 16.2), solo vuelve a pintar y no arreglaría un fallo de red.
  - **En producción Next oculta el mensaje real del error.** Se enseña el `digest` («Error code») para buscarlo en los logs.
- **`mealdb.ts` lanza un `Error` con `cause`** si no hay red, si la respuesta no es `ok` o si no llega JSON. Lleva `unstable_rethrow` para no tragarse las señales internas de Next (ver «Tests de regresión»).
- **El resumen del catálogo del layout de `/recetas` es un adorno.** Va en `<Suspense>` y, si TheMealDB falla, no se pinta, en lugar de tumbar también el detalle o el 404.
- **Con TheMealDB caído** (probado con una `MEALDB_URL` rota):
  - El detalle responde **500** con la página de error.
  - El listado responde **200** con la página de error, porque el esqueleto de `loading.tsx` ya ha empezado a enviarse: es la misma regla que la del 404.
  - `/recetas/abc` sigue dando **404**.

## Tests

**147 tests en 23 archivos, con 100 % de cobertura** en sentencias, ramas, funciones y líneas de **todo** `src/` (43 archivos, sin excluir nada). `vitest.config.mts` lleva `thresholds` al 100, así que `npm run test:coverage` falla si un cambio futuro deja código sin probar.

**La cobertura es un detector de agujeros, no un certificado.** Ejecutar no es comprobar (U7 §11), así que cada test nuevo se validó con **mutaciones**: romper a propósito el código que protege (por ejemplo, que la pestaña activa se marque con cualquier ruta que empiece igual, que elegir una dieta no quite las carnes, o que la redirección sea 307 en vez de 308) y comprobar que se pone en rojo.

**Cómo se prueba:**
- Componentes con React Testing Library + user-event, buscando por rol y etiqueta como lo haría una persona, sin `data-testid`.
- `getBy` para lo que tiene que estar, `queryBy` para lo que no y `findBy` para lo asíncrono.
- **Solo se simulan las fronteras:** `fetch` (`vi.stubGlobal` + `vi.unstubAllGlobals`), TheMealDB (`@/lib/mealdb`), `localStorage`, `matchMedia`, `usePathname`, `next/font` (necesita compilar con Next) y `server-only`. Lo que se prueba nunca se simula.
- **Server Components `async`:** React Testing Library no los pinta, así que se llaman como funciones y se pinta lo que devuelven. `notFound()` y los `redirect` se comprueban por el error que lanzan (`digest` `NEXT_HTTP_ERROR_FALLBACK;404` o `NEXT_REDIRECT;replace;<url>;308;`), que es lo que Next convierte en el código HTTP.
- **Route Handlers:** se llaman como funciones con un `Request`, sin servidor (`// @vitest-environment node`), con `reiniciarAlmacen()` en `beforeEach`.
- **TanStack Query:** `wrapper` con un `QueryClient` nuevo por test y `retry: false`.

| Archivo | Qué se prueba | Qué bug cazaría |
|---|---|---|
| `lib/slug.test.ts` | Tildes y símbolos, guiones repetidos, nombre vacío; `idDesdeSlug` con `"abc"`, `""`, `"-52772"`, `"52772abc"`; y `idDesdeSlug(crearSlug(id, nombre)) === id` | Un enlace de la app que lleve a un 404, o un slug raro que pida a TheMealDB algo sin sentido |
| `lib/filtros.test.ts` | Dentro de un grupo suman y entre grupos se combinan; búsqueda sin tildes; dieta por ingredientes (caldo de pollo y salsa de pescado no son vegetarianos; queso de cabra sí; leche de coco y berenjena son veganas); elegir dieta quita y apaga las carnes; URL escritas a mano; `?categoria=` antiguo | Filtros que no combinen como decidí, o una carne que se cuele en un filtro vegetariano |
| `lib/mealdb-transformar.test.ts` | `meals: null` da `[]`; se descartan las recetas sin foto o sin categoría; de los 20 pares de ingredientes se filtran los vacíos; datos incompletos | Fichas rotas o ingredientes vacíos en el detalle |
| `schemas/receta.test.ts` | El formulario se convierte en datos limpios; **el esquema acepta su propia salida**; rechaza `javascript:` en la imagen; reglas entre campos (vegana con huevo, Beef vegetariana); email vacío o mal escrito | Un `POST` correcto rechazado con 400, o un enlace peligroso guardado |
| `lib/mealdb.test.ts` | **Regresión** (abajo); sin red, HTTP 500, sin JSON y sin `MEALDB_URL`; `pedirReceta`; la aleatoria sin caché; el catálogo con 36 iniciales, sin repetidas y ordenado | Errores silenciosos o «Surprise me» siempre igual |
| `app/api/recetas/route.test.ts` | Todos los códigos del API, sin email en las respuestas, `id` y fecha puestos por el servidor | Un código de estado equivocado, o que se filtren los emails |
| `lib/mis-recetas-api.test.ts` | Descarta y cuenta las recetas corruptas que manda el API (bonus de la M4); AbortError; errores con y sin campos | Una receta corrupta que rompa la lista o llegue a un `<img src>` |
| `lib/tema.test.ts` | Tema guardado, valor raro, JSON roto; y que **el texto del script del `<head>`** pone el mismo tema que `leerTemaPreferido` | Que el tema antes de hidratar y el de después no coincidan |
| `components/*.test.tsx` | `BotonTema`, `EnlaceNav`, `BotonFavorito` (también con `localStorage` bloqueado e invisible en el HTML del servidor), `ListaFavoritas` y el contador, `Buscador` (`toHaveFormValues` con los filtros), `PanelFiltros` (URL de cada chapa y carnes apagadas sin enlace) | Que las piezas interactivas dejen de hacer lo que se ve en pantalla |
| `components/FormularioReceta.test.tsx` | Enviar vacío da errores, foco en el primero y ningún `fetch`; datos válidos mandan un único `POST` con los datos limpios por Zod; error del servidor bajo su campo; sin red; «Saving…»; «Clear form»; reglas entre campos visibles | Un formulario que mande datos sin validar o pierda los errores del servidor |
| `components/ListaMisRecetas.test.tsx` | Carga, datos de la ficha, foto solo si es `http(s)`, recetas corruptas avisadas, error con «Try again», **confirmación de borrar** (foco en «Keep it», Escape cancela, «Yes, delete» manda el `DELETE`), «Updating…» | Borrar sin confirmar, o una lista que no se actualice |
| `app/**/*.test.tsx` | Listado (filtros combinados, mensajes vacíos, «Show more», títulos), detalle (render, **308**, **404** sin pedir nada), aleatoria (**307**), layout raíz, 404 y páginas estáticas | Romper una ruta o un código de estado |

**Tests de regresión.** La U7 pide que todo bug arreglado deje su test. Aparecieron dos bugs reales:
1. **El build se rompía en `/recetas/aleatoria`** (paso 5), y este test siguió la liturgia completa: rojo → arreglo → verde.
   - **Causa:** el `try/catch` de `pedirJSON` capturaba el error interno con el que el `fetch` con `no-store` le dice a Next «esta ruta es dinámica» y lo convertía en «Couldn't reach TheMealDB.». Next no reconocía su señal y `npm run build` fallaba.
   - **Test:** en `mealdb.test.ts` primero se escribió el test que simula ese error (`DynamicServerError`) y exige que pase tal cual. **Salió en rojo** por ese motivo exacto.
   - **Arreglo:** `unstable_rethrow(error)` en el `catch`, como indica la documentación. El test pasó a verde.
2. **Con TheMealDB caído, `/recetas/abc` daba 500 en vez de 404** (paso 6).
   - **Causa:** el layout de `/recetas` esperaba al catálogo antes de que la página pudiera decidir el 404.
   - **Arreglo:** el resumen pasó a `ResumenCatalogo`, dentro de `<Suspense>` y sin lanzar el error.
   - **Test, con honestidad:** `ResumenCatalogo.test.ts` **se escribió después del arreglo**, no antes, y se comprobó con una mutación (quitando el `try/catch` sale rojo).

## Limitaciones

**«My recipes» se guarda en la memoria del servidor, no en una base de datos.** El almacén (`src/lib/almacen.ts`) es un array en `globalThis`:

- **En local** (`npm run dev` o `npm start`) hay un solo proceso, así que lo que creas se mantiene hasta que paras el servidor.
- **En Vercel**, las rutas del servidor se ejecutan como **funciones serverless**: Vercel arranca copias (instancias) cuando llegan peticiones, puede tener varias a la vez y las apaga cuando no hay tráfico. **Cada instancia tiene su propia memoria.** Por eso una receta creada con un `POST` puede no aparecer en un `GET` que atiende otra instancia, y todo vuelve a la semilla (la tortilla de patatas) cuando la instancia se apaga y en cada despliegue.

**Comprobado en producción el 12/12/2026:** un `POST /api/recetas` respondió **201** (con su `Location`) a las 23:11:21; a los pocos segundos, `GET /api/recetas/<id>` dio **404** diez veces seguidas y la lista solo tenía la semilla. En una prueba anterior, con todo atendido por la misma instancia «caliente», la receta sí aparecía en las 20 lecturas: depende de qué instancia conteste.

Es lo esperable sin base de datos. En una aplicación real se guardaría en una base de datos (por ejemplo Postgres, Redis o un almacén clave-valor) y el resto del código no cambiaría: solo `almacen.ts`.

Otras limitaciones:
- **La dieta se calcula con listas de palabras** sobre los ingredientes (con excepciones como «goat cheese», «coconut milk» o «fish sauce», todas probadas). Puede equivocarse con un ingrediente que no esté en las listas.
- **Las favoritas solo están en el navegador** donde se guardan (`localStorage`).
- **El esqueleto de carga solo se ve con JavaScript.** El buscador funciona sin React, pero los resultados llegan en streaming detrás del esqueleto y sin JavaScript no se ven.

## Uso de IA

**Modo agente.** El código lo ha escrito **Claude Code** con el modelo **Claude Opus 5.5**, y la preparación se hizo con **Claude en el chat de claude.ai**, también con Opus 5.5. Mi trabajo ha sido **dirigir, revisar, probar y decidir**. El registro completo, con cada prompt literal, lo que hizo la IA, sus errores y cómo se detectaron, está en **[PROMPTS.md](PROMPTS.md)** (entradas 0 a 17).

### Qué instrucciones le di
- **Un `CLAUDE.md`** preparado antes de empezar con el chat: la misión, la rúbrica, las rutas previstas, las reglas de servidor y cliente, el API con sus códigos, la caché, las trampas de Next.js 16 sacadas de los apuntes, los tests, Vercel y un plan de 13 pasos. Reglas de trabajo: solo en `M6/`, consultar la documentación de Next que viene en `node_modules` antes de escribir código (como pide `AGENTS.md`), explicarme lo que no sea obvio, y apuntar en `PROMPTS.md` cada petición con sus errores.
- **Un paso cada vez.** Después de cada uno, lint, build y tests, un mensaje de commit propuesto y el commit lo hacía yo.
- **Le pasé los apuntes de la U6 y la U7** para que comparara el proyecto con ellos y guardara las diferencias en el `CLAUDE.md`. Las principales: los apuntes son de Next 16.2 y usamos 16.5, de ahí `retry` en vez de `reset`; y `next/font` está fuera del temario.

### Dónde se equivocó la IA y cómo lo detecté
| Error | Cómo se detectó |
|---|---|
| **El botón del tema volvía al estado inicial** al recargar o cambiar de pestaña en modo oscuro. La IA lo había visto y lo dio por «aceptable» | **Lo vi yo en el navegador** (entrada 3) |
| **El diseño de filtros del paso 4** (una sola categoría) no permitía «pasta y cerdo», mezclaba la dieta con los ingredientes y no tenía forma de limpiar | **Lo vi yo probando la web** (entrada 7) |
| **El aviso de borrar usaba `window.confirm()`**, que pone «localhost:3000 dice» | **Lo vi yo** (entrada 12) |
| **Un `try/catch` rompía `npm run build`** (se tragaba la señal interna de Next) | Falló el build → test de regresión (entrada 6) |
| **El layout esperaba al catálogo** y, con TheMealDB caído, `/recetas/abc` daba 500 en vez de 404 | Prueba con `curl` y una `MEALDB_URL` rota (entrada 9) |
| Escribió que el buscador «funciona sin JavaScript» | Su propia prueba con el JavaScript desactivado lo desmintió (entrada 5) |
| `aria-invalid` en cada radio (copiado de la M5) | `npm run lint`, regla `jsx-a11y` (entrada 11) |
| El botón «✕ Close form» ilegible con el ratón encima | Captura de pantalla en oscuro (entrada 11) |
| El mensaje de error de alérgenos salía con el texto técnico de Zod | Respuesta del `curl` (entrada 10) |
| Faltaba el título de la pestaña en el 404 y en la página de error | `curl` y navegador (entradas 6 y 9) |
| Faltaba la limpieza entre tests de React Testing Library (sin `globals: true`) | Un test en rojo (entrada 12) |
| **Una aserción hueca** («sin foto no hay imagen» buscaba un rol que esa imagen nunca tiene) | Al fallar su test hermano (entrada 17) |
| Un error de tipos en un test que **habría roto el despliegue** (el build comprueba los tipos de los tests) | `tsc` antes del commit (entrada 17) |
| Al crear el proyecto, la opción `--reset` se quedó esperando una pregunta; la instalación de Vitest chocó con `@types/node` 20 | Salida de la terminal y de npm (entradas 1 y 4) |

La IA también se equivocó varias veces **en sus propias pruebas** (selectores que cogían otro elemento, esperas, expresiones regulares sobre el HTML). Esos fallos están apuntados como tales en `PROMPTS.md` para no confundirlos con fallos de la app.

### Qué decidí yo
- **Revisar las opciones de `create-next-app` antes de ejecutarlo.** Así quedó explícito `--no-cache-components` (trampa 1 de los apuntes), y después se comprobó en `next.config.ts`.
- **Que el botón del tema muestre el modo que tengo puesto** y no el siguiente, al revés que en la M5.
- **El diseño de los filtros** (ver Autopsia), y que **la búsqueda y los filtros se combinen**.
- **Que al elegir una dieta las carnes queden apagadas** y no desaparezcan.
- **El panel de filtros plegable en móvil**, propuesto por la IA y aceptado por mí.
- **Quitar el aviso del navegador** al borrar.
- **El 100 % de cobertura.** Antes de tocar nada le pedí que analizara por qué no se llegaba y qué soluciones había, y después que intentara las tres causas si era factible. Lo fue, sin excluir nada de la medición.
- **El despliegue en Vercel** lo hice yo, siguiendo su guía.

Decisiones que tomó la IA y que acepté:
- Que el API **no devuelva el email**.
- `next/font` para las fuentes: fuera del temario de la U6, pero no prohibido; sirve las fuentes desde el propio dominio y viene en la plantilla.
- `retry()` en `error.tsx`.

## Autopsia

**Cómo se combinan los filtros (entrada 7 de `PROMPTS.md`).**

**Lo que pasó.** En el paso 4 la IA hizo los filtros como en la M5: una barra con las 14 categorías de TheMealDB y una sola categoría a la vez. Probando la web vi tres problemas:
1. No podía buscar algo con pasta y cerdo.
2. Vegetariano y vegano estaban mezclados con las carnes y con «Side» o «Starter».
3. No había forma de quitar un filtro ni de limpiarlos.

Pedí tres grupos (ingredientes, tipo de comida y dieta), quitar un filtro al volver a pulsarlo, un botón para limpiar y que, al elegir vegetariano, las carnes se quedaran **apagadas** en lugar de desaparecer.

**Lo que descubrió la IA.** Antes de diseñar, la IA miró los datos. En TheMealDB **cada receta tiene una sola categoría**, así que cruzar categorías («Pasta y Pork») siempre da 0. Me propuso descargar el catálogo completo con los ingredientes (791 recetas) y que, dentro de Ingredients, «Pasta + Pork» exigiera **los dos** ingredientes a la vez (3 recetas).

**Lo que decidí yo.** **Dentro de un grupo, los filtros suman**: «Pasta + Pork» son las recetas con pasta **o** con cerdo (136). Cuando elijo dos ingredientes busco ideas de cualquiera de los dos, no la intersección, que deja casi nada. **Entre grupos sí se combinan**: «Pasta + Vegetarian» son las recetas con pasta y vegetarianas (12). Además, para «Pasta» cuenta también la categoría Pasta de TheMealDB, no solo el ingrediente que se llame «pasta». Y elegí que la búsqueda por nombre y los filtros se combinen, en vez de borrarse el uno al otro.

**La alternativa que descarté**, y por qué:
- **La opción sencilla (filtros por categoría, sin descargar el catálogo).** Como cada receta tiene una sola categoría, «Pasta + Vegetarian» o «Vegetarian + Dessert» darían siempre 0: la dieta no se podría combinar con nada.
- **La propuesta de la IA de exigir todos los ingredientes.** Combinar dos ingredientes daría casi siempre 0 o 3 resultados, que no sirven para buscar ideas.

**Lo que aprendí:**
- **La frontera servidor/cliente.** Como todo el estado de los filtros vive en la URL y se calcula en el servidor, los filtros no necesitan ningún Client Component: el `EnlaceCategoria` con `useSearchParams` y `<Suspense>` del paso 4 se borró.
- **Testear la lógica.** Toda la lógica quedó en una función pura (`src/lib/filtros.ts`) con sus tests: suma dentro del grupo, combinación entre grupos y dieta que apaga las carnes.
- **El coste.** Para combinar filtros hay que pedir el catálogo entero: 36 peticiones a TheMealDB, cacheadas un día.
