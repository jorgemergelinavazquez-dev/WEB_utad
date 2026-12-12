# CLAUDE.md — M6 · Boss Final: Next.js

## Quién soy y qué es esto
- Soy Jorge Mergelina, estudiante de 3º en U-tad. Esta es la entrega final de la asignatura **Programación Web 1**: misión **M6 · Boss Final: Next.js** («Servidor y cliente, unidos por fin»), de la Unidad 6 (Next.js). Los tests son de la Unidad 7 y dan puntos extra.
- He elegido el **modo con agente de código** (tú, Claude Code). Esto tiene una consecuencia importante: **la defensa va sobre mi supervisión**, es decir, qué instrucciones te di, dónde te equivocaste y cómo lo detecté. Por eso el registro de `PROMPTS.md` es obligatorio y tiene que ser honesto (ver «Registro de prompts y supervisión»).
- En esta asignatura el profesor deja programar con IA. No se espera que yo escriba el código a mano, pero sí que lo entienda y lo defienda sin abrirlo. Cuando hagas algo que no sea obvio, explícamelo en dos o tres frases. Si algo de Next.js es nuevo para mí, dime en qué sección de los apuntes está (te pongo el índice abajo).
- Háblame en español.

## Plazos (muy justos)
- **Entrega:** martes 15 de diciembre de 2026 a las 23:59. La URL de GitHub se sube en WebI Arena (pestaña «Entregar») y la misma URL en la tarea de Blackboard.
- **Defensa:** miércoles 16 de diciembre, en clase. Es un cuestionario de 25 minutos sobre **mi** código, sin abrirlo, con una hoja A4 escrita a mano. Las respuestas se contrastan con el repo y el README; si algo no cuadra, hay defensa en persona (demo de 5 minutos y preguntas sobre el código y los tests).
- Empezamos el sábado 12 por la tarde. **Prioridad:** primero que la rúbrica de 70 puntos esté completa y desplegada; los tests, después; los adornos, al final.

## Qué es la M6 (decidido)
**Pasar mi Recipe Box (M4 + diseño de la M5) a Next.js 16 con App Router.** No es una app nueva: es la misma Recipe Box, pero ahora con rutas de verdad, datos pedidos en el servidor y **un API propio** que sustituye a json-server.

Enunciado: «Una aplicación Next.js 16 con App Router que combine Server Components, una ruta dinámica y un Route Handler propio (tu propio mini-API) consumido desde la propia app. Integra lo aprendido en todas las misiones anteriores.»

Objetivos de la rúbrica:
- App Router con layouts anidados y rutas dinámicas (`[slug]`, con `await params`).
- Server Components por defecto; `'use client'` solo donde hay interactividad.
- Un Route Handler (`app/api/...`) consumido desde la propia app, con métodos y códigos de estado correctos.
- Data fetching en el servidor con manejo de errores (`notFound()`, `error.tsx`).

### Rúbrica (100 pts + extra)
| Bloque | Qué se evalúa | Pts |
|---|---|---|
| App Router | Estructura de rutas y layouts correcta, incluida una ruta dinámica | 20 |
| Server vs Client | Frontera servidor/cliente bien trazada; `'use client'` justificado | 15 |
| Route Handlers | API propio con métodos y códigos de estado correctos | 15 |
| Data fetching | Fetch en servidor, estados de error y not-found manejados | 10 |
| Proyecto redondo | Cohesión, ambición y detalles que lo hacen memorable | 10 |
| Checks automáticos | README, declaración de IA, repo limpio, **≥ 5 commits**, dependencia `next`, ficheros `.tsx`/`.ts`, estructura | 30 |
| Bonus | Desplegada en **Vercel** y URL de producción en el README | extra |
| Extra Unidad 7 (hasta +5) | Tests con Vitest (y React Testing Library) sobre mi Boss Final: lógica con casos límite, comportamiento y no implementación, aserciones que comprueban de verdad. Sin archivos `*.test.*` en el repo no hay extra, diga lo que diga el README | +5 |

La nota no pasa de 100. La rúbrica de 70 la evalúa una IA leyendo el código y el README, así que **el README tiene que explicar las decisiones** (sobre todo cada `'use client'` y cada código de estado).

## El repositorio
- Repo `WEB_utad` (GitHub: jorgemergelinavazquez-dev/WEB_utad). Una carpeta y una rama por misión: M1…M5, `Ejercicios` (rama `EJ`).
- Ruta local: `C:\001Jorge\U-tad\3º AÑO\WEB\WEB_utad\M6`
- **Trabajo solo dentro de `M6/`, en la rama `M6`** (creada a partir de `M5`). `M4/` y `M5/` se usan solo para **leer y copiar**; no se tocan nunca, igual que las demás carpetas.
- Uso GitHub Desktop para commits y push. Tú propones el mensaje de commit al acabar cada paso; yo lo hago. La rama `M6` hay que publicarla en GitHub Desktop («Publish branch») la primera vez.
- En la raíz del repo hay un `.gitignore` que filtra `node_modules/`, `dist/`, `.next/`, `next-env.d.ts`, `.env*` (menos `.env.example`), `.claude/` y `Claude outputs/`. No lo quites.
- La URL que entrego será la de la carpeta en la rama: `https://github.com/jorgemergelinavazquez-dev/WEB_utad/tree/M6/M6`.

## Punto de partida
- `M6/` solo tiene este `CLAUDE.md`, `PROMPTS.md` (con la entrada 0, la preparación hecha en el chat) y un `README.md` en borrador. **No hay proyecto todavía**: lo creas tú en el paso 1.
- `create-next-app` se niega a crear el proyecto en una carpeta que ya tenga archivos como estos. Por eso **se crea en una carpeta temporal fuera del repo y luego se mueve** (ver paso 1). **Nunca** sobrescribas `CLAUDE.md`, `PROMPTS.md` ni `README.md` de `M6/`. Si la plantilla trae su propio `CLAUDE.md` o `README.md`, se descartan.
- Si la plantilla trae `AGENTS.md`, se queda y **léelo**: en Next.js 16 suele apuntar a la documentación de la versión instalada dentro de `node_modules/next/dist/docs/`. Si dudas de una API de Next.js, consulta esa documentación antes que lo que recuerdes, porque muchas cosas cambiaron en la 15 y la 16.

## Lo que se reutiliza de la M4 y la M5
Todo está en `M5/` (que ya incluye lo de la M4). Se copia y se **pasa a TypeScript** (`.tsx`/`.ts`): el check automático lo pide y los apuntes de Next.js trabajan con TypeScript.
- **Diseño «Cuaderno de cocina» de la M5:** el `@theme` de `M5/src/index.css` (tokens de color, fuentes Fraunces + DM Sans, radios, sombras, `@utility`, `@keyframes` y `--animate-*`) pasa a `src/app/globals.css`, debajo del `@import "tailwindcss";` que trae la plantilla. También `M5/src/estilos.js` (grupos de clases) → `src/lib/estilos.ts`.
- **Modo oscuro:** igual que en la M5: `@custom-variant dark (&:where([data-tema=oscuro], [data-tema=oscuro] *));`, clave `recetario:tema` en `localStorage` guardada **en JSON** (`"oscuro"`/`"claro"`, con comillas), y el script anti-parpadeo de `M5/index.html` metido en el `<head>` del layout raíz. Como ese script cambia `<html>` antes de que React hidrate, `<html>` lleva `suppressHydrationWarning`.
- **Zod:** `M5/src/schemas/opciones.js` y `receta.js` → `src/schemas/opciones.ts` y `receta.ts`. **El mismo esquema se usa en dos sitios:** en el formulario (cliente, con `zodResolver`) y en el `POST` del Route Handler (servidor). Es una idea clave para la defensa: el servidor nunca se fía del cliente.
- **TheMealDB:** la transformación de `M5/src/services/mealdb.js` (`extraerIngredientes`, `transformarRecetas`) pasa a `src/lib/` como funciones puras; las peticiones pasan al servidor (ver «Data fetching»).
- **Componentes:** `TarjetaReceta`, `ListaRecetas`, `DetalleReceta` (deja de ser un modal: ahora es la página `/recetas/[slug]`), `Buscador`, `FiltroCategoria`, `FormularioReceta`, `ListaMisRecetas`, `BotonTema`, `Boton`, `Estado`, `Pestanas` (pasa a ser la navegación con `<Link>`). Se adaptan, no se reescriben desde cero.
- **«My recipes»:** json-server desaparece. Ahora es mi propio API en `src/app/api/recetas/`. Se sigue usando **TanStack Query** en el cliente para la lista y el formulario (`useQuery` + `useMutation` + `invalidateQueries`), como en la M4.
- **`db.json`:** su receta válida (la tortilla de patatas) es la semilla del almacén en memoria. La receta corrupta de la demo de Zod no se copia.
- La interfaz sigue en inglés (TheMealDB solo tiene recetas en inglés). Código, comentarios y README en español.

## Stack
- **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript**, **Tailwind CSS v4** (CSS-first, sin `tailwind.config.*`), **ESLint** (el de la plantilla).
- Zod 4, React Hook Form + `@hookform/resolvers`, `@tanstack/react-query` (solo en «My recipes»).
- Tests: `vitest` (5), `@vitejs/plugin-react`, `resolve.tsconfigPaths: true` para el alias `@/` (Vite 8 lo hace solo; el plugin `vite-tsconfig-paths` se quitó en el paso 3 porque Vitest avisaba de que sobraba), `jsdom`, `@testing-library/react`, `@testing-library/dom`, `@testing-library/jest-dom`, `@testing-library/user-event`.
- Node 20 o superior.

## Estructura de rutas (la idea; ajústala si hace falta y avísame)
```
M6/src/
├── app/
│   ├── layout.tsx                 # raíz: <html lang="en">, fuentes, script del tema, cabecera con <Link>, pie
│   ├── page.tsx                   # portada (hero): titular, buscador y «Surprise me»
│   ├── globals.css                # @import "tailwindcss" + @custom-variant dark + @theme de la M5
│   ├── not-found.tsx              # 404 de cualquier URL que no existe (si no, sale la de Next en inglés genérico)
│   ├── error.tsx                  # 'use client' (obligatorio): error inesperado con botón «Try again»
│   ├── recetas/
│   │   ├── layout.tsx             # LAYOUT ANIDADO: barra de categorías (pedidas en el servidor)
│   │   ├── (listado)/             # grupo de rutas: no cambia la URL (/recetas)
│   │   │   ├── page.tsx           # búsqueda (?q=) o categoría (?categoria=), con searchParams
│   │   │   └── loading.tsx        # esqueleto SOLO del listado (ver «Trampas», punto 3)
│   │   ├── [slug]/
│   │   │   ├── page.tsx           # RUTA DINÁMICA: detalle; await params; notFound(); generateMetadata
│   │   │   └── not-found.tsx      # «This recipe doesn't exist»
│   │   └── aleatoria/
│   │       └── page.tsx           # «Surprise me»: pide random.php y hace redirect() al slug
│   ├── mis-recetas/
│   │   ├── layout.tsx             # monta el QueryClientProvider (Providers.tsx) solo aquí
│   │   └── page.tsx               # Server Component que coloca el formulario y la lista (Client)
│   ├── favoritas/
│   │   └── page.tsx               # favoritas guardadas en localStorage (lista Client)
│   └── api/
│       └── recetas/
│           ├── route.ts           # GET (lista) · POST (crear)
│           └── [id]/
│               └── route.ts       # GET (una) · DELETE (borrar)
├── components/                    # Server por defecto; los Client llevan 'use client' en la 1.ª línea
├── lib/                           # lógica pura (testeable) + acceso a TheMealDB y al almacén
│   ├── slug.ts                    # crearSlug(id, nombre) e idDesdeSlug(slug)
│   ├── mealdb-transformar.ts      # funciones puras: extraerIngredientes, transformarRecetas
│   ├── mealdb.ts                  # fetch a TheMealDB (solo servidor: import 'server-only')
│   ├── almacen.ts                 # «base de datos» en memoria en globalThis + reiniciar para tests
│   └── estilos.ts
└── schemas/                       # Zod: opciones.ts, receta.ts
```

### El slug de `[slug]`
- La URL del detalle es `/recetas/52772-teriyaki-chicken-casserole`: el id de TheMealDB delante y el nombre detrás para que sea legible.
- `crearSlug(id, nombre)`: minúsculas, sin tildes (`normalize('NFD')` y quitar diacríticos), todo lo que no sea letra o número → guion, sin guiones repetidos ni al principio o al final.
- `idDesdeSlug(slug)`: devuelve el id numérico del principio o `null` si no hay (`"abc"`, `""`, `"-52772"`…). Si es `null`, la página llama a `notFound()` **sin** hacer la petición.
- Si el id existe pero el nombre del slug no coincide (`/recetas/52772-loquesea`), `redirect()` (o `permanentRedirect()`) al slug correcto. Es un detalle de «proyecto redondo».

## Server vs Client: reglas para esta app
- **Todo es Server Component salvo lo que necesita estado, efectos, eventos o APIs del navegador.** Empuja `'use client'` lo más abajo posible, solo en las hojas interactivas.
- **Lista definitiva de Client Components (revisada en el paso 10, entrada 14 de `PROMPTS.md`: son 9 y no sobra ninguno).** Cada uno se justifica en el README en una línea. Comprobado en `npm start` qué JavaScript descarga cada página: TanStack Query, React Hook Form y Zod **solo** en `/mis-recetas` (~770 KB frente a ~570 KB del resto, sin comprimir); `mealdb.ts`, la URL de TheMealDB, `almacen.ts` y `filtros.ts` en **ninguna**; el módulo de favoritas en todas (por el contador de la pestaña). `favoritas.ts` es un módulo de hooks sin directiva: solo lo importan Client Components.
  - `BotonTema`: `localStorage` y `onClick`.
  - `BotonFavorito`: `localStorage` y `onClick` (en la tarjeta y en el detalle, que son Server).
  - `ListaFavoritas`: lee `localStorage`.
  - `ContadorFavoritas` (añadido en el paso 9): el número de favoritas en la pestaña «Favorites», leído de `localStorage`.
  - `FormularioReceta`: React Hook Form, estado y eventos.
  - `ListaMisRecetas`: `useQuery` / `useMutation` contra mi API.
  - `Providers`: `QueryClientProvider` (crea el `QueryClient` con `useState` para no compartirlo entre peticiones).
  - `error.tsx`: lo exige Next.js.
  - ~~`EnlaceCategoria`~~: existió en el paso 4 (`useSearchParams` + `<Suspense>`) y se quitó en el paso 5. Los filtros los calcula la página en el servidor a partir de `searchParams`, así que no hace falta ningún Client Component para ellos.
  - `EnlaceNav` (añadido en el paso 2): `usePathname()` para poner `aria-current="page"` y el estilo de pestaña activa. La barra `Navegacion` sigue siendo Server Component.
- **El buscador no necesita JavaScript:** es un `<form action="/recetas" method="get">` con un `<input name="q">`. Al enviarlo el navegador va a `/recetas?q=...` y el Server Component lee `searchParams`. Si se hace así, queda como Server Component y hay que contarlo en el README.
- **La frontera es de datos:** de un Server Component a un Client Component solo pasan datos serializables (textos, números, arrays, objetos planos). **Nunca funciones** (da el error «Functions cannot be passed directly to Client Components»). Un Client Component puede recibir Server Components como `children`; por eso `Providers` envuelve las páginas sin convertirlas en cliente.
- Nada de `window`, `localStorage` ni hooks en Server Components.
- Nada de secretos en Client Components. La URL de TheMealDB va en `MEALDB_URL`, **sin** `NEXT_PUBLIC_`, y solo se lee en `src/lib/mealdb.ts`.

## Route Handlers (mi API)
- Almacén en memoria en `src/lib/almacen.ts`, **guardado en `globalThis`**, no en un `const recetas = []` del módulo. Next.js empaqueta por separado las páginas y los Route Handlers, y cada paquete tendría su propia copia del array. Patrón de los apuntes:
  `const almacen = globalThis as typeof globalThis & { __recetas?: RecetaGuardada[] }; const recetas = (almacen.__recetas ??= [semilla]);`
- Exportar también `reiniciarAlmacen()` para que cada test empiece con los datos de la semilla.
- `GET /api/recetas` → **200** con el array.
- `POST /api/recetas` →
  - cuerpo que no es JSON (`request.json()` lanza) → **400** `{ error: 'Invalid JSON' }`;
  - no pasa `esquemaReceta.safeParse` → **400** con los errores por campo (`z.flattenError(error).fieldErrors`);
  - correcto → **201** con la receta creada (`id` con `crypto.randomUUID()` y `creadaEn` con `new Date().toISOString()`) y la cabecera `Location: /api/recetas/<id>`.
- `GET /api/recetas/[id]` → **200** o **404** `{ error: 'Not found' }`.
- `DELETE /api/recetas/[id]` → **204** sin cuerpo (`new Response(null, { status: 204 })`) o **404**.
- Si se pide un método que no está exportado, Next.js ya responde **405**: no hace falta programarlo, pero se cuenta en el README.
- En `[id]/route.ts` también se hace `await params` (`{ params }: { params: Promise<{ id: string }> }`).
- **Los Server Components no hacen `fetch` a mi propio API** (durante el build no hay servidor al que llamar, y es una vuelta innecesaria). Si un Server Component necesita las recetas, llama directamente a `src/lib/almacen.ts`. El API lo consume el **cliente**: `ListaMisRecetas` y `FormularioReceta` con TanStack Query. Así se cumple «consumido desde la propia app».
- Tras el `POST` y el `DELETE`, `invalidateQueries({ queryKey: ['misRecetas'] })`, como en la M4.

## Data fetching (TheMealDB en el servidor)
- Las peticiones a TheMealDB se hacen en Server Components (`async` + `await`), a través de `src/lib/mealdb.ts`. Nada de `useEffect` para pedir datos.
- Si la respuesta no es `ok`, se lanza un `Error` (con `cause`) → lo recoge el `error.tsx` más cercano.
- Si TheMealDB devuelve `meals: null` en el detalle → `notFound()`.
- Caché, elegida a propósito y explicada en el README:
  - categorías (casi nunca cambian): `next: { revalidate: 86400 }`;
  - detalle de una receta: `next: { revalidate: 3600 }`;
  - búsqueda: la página ya es dinámica porque lee `searchParams`;
  - receta aleatoria: `cache: 'no-store'` (si no, sería siempre la misma).
- `generateMetadata` en `[slug]` para que el título de la pestaña sea el nombre de la receta. Se puede reutilizar la misma función de petición en la página y en los metadatos; si hace falta evitar la petición doble, `cache()` de React.
- Imágenes de TheMealDB con `<img>` normal (el componente `next/image` queda fuera del temario). Si ESLint avisa con `@next/next/no-img-element`, se desactiva esa regla en `eslint.config.mjs` con un comentario que explique por qué. Siempre con `alt`.

## Trampas de Next.js 16 que hay que evitar (vienen en los apuntes)
1. **Cache Components:** al crear el proyecto, **No** a los valores recomendados y **No** a Cache Components. Con ellos la app funciona en `npm run dev` pero falla en `npm run build`. Comprueba que `next.config.ts` **no** tiene `cacheComponents` ni `partialPrefetching`; si están, se borran.
2. **`params` y `searchParams` son `Promise`:** siempre `const { slug } = await params;`. En Next.js 16 sin `await` da error.
3. **`loading.tsx` y el 404:** un `loading.tsx` envuelve su carpeta y todas sus subrutas. Si estuviera en `recetas/loading.tsx`, la respuesta de `/recetas/99999` empezaría a enviarse con el esqueleto y **estado 200** antes de saber que la receta no existe. Por eso el listado y su `loading.tsx` van en el grupo `recetas/(listado)/`, y el detalle devuelve un **404 de verdad**. Compruébalo con `npm run build && npm start` y `curl -I` (o mirando la pestaña Red).
4. **`useSearchParams` en un Client Component** dentro de una ruta estática obliga a envolverlo en `<Suspense>`; si no, falla el build.
5. **`error.tsx` siempre lleva `'use client'`.** Un `not-found.tsx` dentro de una carpeta solo se pinta cuando esa página llama a `notFound()`; las URL que no existen van al `not-found.tsx` raíz.
6. `useRouter`, `usePathname` y `useSearchParams` vienen de **`next/navigation`**, nunca de `next/router`.
7. Una carpeta no puede tener a la vez `page.tsx` y `route.ts`. Por eso el API vive en `app/api/`.
8. Tailwind v4: nada de `tailwind.config.*` ni `@tailwind base;`. Los nombres que cambiaron de la v3 a la v4 están en el `CLAUDE.md` de la M5 (`shadow-xs`, `ring-3`, `outline-hidden`, `bg-linear-to-r`, `cursor-pointer` en botones…).

## Apuntes U6 y U7 frente al proyecto (revisado el 2026-12-12 con los PDF; entrada 13 de `PROMPTS.md`)
Los apuntes son de Next.js **16.2**; el proyecto usa **16.5.1**. Diferencias y preguntas probables en la defensa:
- **`window` / `localStorage`** (U6 §5 y §13): prohibidos en Server Components porque **no existen en el servidor**, no por seguridad. La regla de seguridad es otra: secretos solo en el servidor (sin `NEXT_PUBLIC_`). En el código solo se usan en Client Components, efectos, eventos o la suscripción de `useSyncExternalStore`.
- **`next/font`** (U6 §1 dice que `next/font` y `next/image` «quedan fuera del alcance»): lo usamos para Fraunces y DM Sans porque sirve las fuentes desde el propio dominio, sin pedir nada a Google, y es lo que trae la plantilla. No está prohibido, pero hay que justificarlo en el README. `next/image` no se usa (`<img>` con la regla de ESLint desactivada y su comentario).
- **`error.tsx`**: los apuntes usan `reset`; en 16.5 la documentación instalada usa **`retry`** (estable desde 16.3), que vuelve a pedir los datos al servidor; `reset` solo vuelve a pintar. Usamos `retry`.
- **`Response.json`** en vez de `NextResponse.json` (los apuntes): equivalentes; `Response` es el estándar web.
- **Server Actions vs Route Handlers** (U6 §9 y §13, «Server Actions para mutaciones internas»): «My recipes» usa un Route Handler + TanStack Query porque **el enunciado exige un Route Handler consumido desde la propia app**, y así el API también sirve con `curl`. No hay Server Actions (no los pide la rúbrica).
- **«Un Client Component no puede importar un Server Component»** (U6 §5): `ListaFavoritas` (Client) importa `ListaRecetas` y `TarjetaReceta`, que no llevan directiva. Al importarlos desde el cliente pasan a ser cliente; funciona porque no usan nada del servidor (ni `async` ni `server-only`). En el listado siguen siendo Server Components.
- **Estrategias de render** (U6 §2, §8 y §11), para la tabla del README:
  - `/`, `/favoritas` y `/mis-recetas`: estáticas (SSG); las dos últimas pintan los datos en el cliente.
  - `/recetas`: dinámica (SSR) por `searchParams`, con el catálogo en Data Cache (`revalidate: 86400`).
  - `/recetas/[slug]`: dinámica, con la receta en `revalidate: 3600` (ISR del dato).
  - `/recetas/aleatoria`: dinámica por `no-store`.
  - `/api/*`: dinámicas (los Route Handlers no se cachean en 16).
  - `generateStaticParams` no se usa: serían 791 páginas en el build.
- **Tests** (U7):
  - **Limpieza entre tests:** RTL «limpia automáticamente tras cada test» **solo con `globals: true`**; aquí se hace con `afterEach(cleanup)` en `vitest.setup.ts` (lo destapó un test en rojo, entrada 12).
  - **Regresiones:** `mealdb.test.ts` siguió la liturgia completa (rojo → arreglo → verde). `ResumenCatalogo.test.ts` se escribió después del arreglo y se comprobó con una mutación (quitando el `try/catch` sale rojo). Contarlo así en el README.
  - **Hecho en el paso 12:** cobertura con `@vitest/coverage-v8` (`npm run test:coverage`), usada para encontrar agujeros y no como nota; y test de `FormularioReceta` como el ejercicio 9 de la U7 (`getByLabelText`, `findByText`, `vi.stubGlobal('fetch')` + `vi.unstubAllGlobals()`, `wrapper` con un `QueryClient` nuevo por test y `retry: false`).
  - **CI:** GitHub Actions (U7 §11) iría en `.github/` en la raíz del repo, fuera de `M6/`: no se hace salvo que Jorge lo pida.
  - **Prácticas que ya se cumplen:** queries por rol y etiqueta (sin `data-testid`), `user-event` y no `fireEvent`, `findBy` para lo asíncrono, se simulan las fronteras (`fetch`, `server-only`) y nunca lo que se prueba, y los casos límite van en sus tests.

## Tests (Unidad 7, puntos extra)
**Mejor pocos y bien elegidos que muchos de relleno:** en la defensa me pueden preguntar por qué esos casos y qué bug cazaría cada uno. Cada test tiene que poder fallar si el código se rompe; nada de mockear lo que se está probando.
- Configuración (hecha en el paso 3): `vitest.config.mts` con `plugins: [react()]`, `resolve: { tsconfigPaths: true }`, `test.environment: 'jsdom'` y `setupFiles: ['./vitest.setup.ts']` (con `import '@testing-library/jest-dom/vitest'`). Scripts `"test": "vitest"` y `"test:run": "vitest run"`.
- Los tests van al lado de lo que prueban (`slug.ts` + `slug.test.ts`). Los de Route Handlers llevan arriba `// @vitest-environment node` (usan `Request` y `Response` de Node).
- Lo que se prueba:
  1. **`src/lib/slug.test.ts`** (lógica pura y casos límite): tildes y símbolos (`"Crème Brûlée & Co!"`), guiones repetidos, nombre vacío; `idDesdeSlug` con slug normal, solo id, sin id (`"abc"`), vacío y `"-52772"`. Y que `idDesdeSlug(crearSlug(id, nombre)) === id`.
  2. **`src/lib/mealdb-transformar.test.ts`**: `meals: null` → `[]`; recetas sin imagen o sin categoría se descartan; los 20 pares de ingredientes vacíos se filtran.
  3. **`src/app/api/recetas/route.test.ts`** (una función, un `Request`, un estado): `POST` válido → 201 y la receta aparece en el `GET`; `POST` que no pasa Zod → 400 con el campo que falla; cuerpo que no es JSON → 400; `GET`/`DELETE` de un id que no existe → 404; `DELETE` → 204 y después `GET` → 404. `reiniciarAlmacen()` en `beforeEach`.
  4. **Un Client Component con React Testing Library + user-event**, por rol y etiqueta (nada de `data-testid`): `BotonFavorito` (al pulsar cambia su nombre accesible o `aria-pressed` y se guarda en `localStorage`) o `FormularioReceta` (enviar vacío muestra los errores con `findByText`; con datos válidos se llama al `POST`, simulando `fetch` con `vi.stubGlobal` y `vi.unstubAllGlobals()` en `afterEach`). Si el componente usa TanStack Query, `wrapper` con un `QueryClient` nuevo por test y `retry: false`.
  - Los Server Components `async` no se prueban con React Testing Library (no los pinta).
- **Test de regresión:** si durante el trabajo aparece un bug real, antes de arreglarlo se escribe el test que lo reproduce (en rojo), se arregla (verde) y se queda en la suite. Se documenta en el README. Avísame cuando pase para apuntarlo.
- `npm run test:run` tiene que pasar en verde antes de cada commit que toque código probado.

## Despliegue en Vercel (bonus)
- Importar el repo `WEB_utad` en vercel.com con **Root Directory = `M6`**.
- En Settings → Git, **Production Branch = `M6`** (si no, la producción sería `main` y M6 solo tendría previews).
- Variable de entorno `MEALDB_URL` en Settings → Environment Variables (las variables no viajan con el repo).
- La URL de producción va al principio del README.
- Esto lo hago yo en la web de Vercel; tú me guías paso a paso cuando lleguemos.

## Limitación que hay que explicar en el README
El almacén de «My recipes» vive en la memoria del proceso del servidor. En local (`npm run dev` o `npm start`) hay un solo proceso, así que lo que creas se mantiene hasta que paras el servidor. En Vercel, las rutas del servidor se ejecutan como **funciones serverless**: Vercel arranca copias (instancias) cuando llegan peticiones, puede tener varias a la vez y las apaga cuando no hay tráfico, y cada una tiene **su propia memoria**. Por eso una receta creada con un `POST` puede no salir en un `GET` que atiende otra instancia, y todo vuelve a la semilla cuando la instancia se apaga o en cada despliegue. Es lo esperable sin base de datos; en producción real se usaría una (por ejemplo Postgres, Redis o un KV). Se pone en una sección «Limitaciones» del README.

## Plan de trabajo y progreso (ir actualizando: ⬜ → ✅)
0. ✅ **Comprobar la rama** (creada desde el chat en GitHub Desktop; compruébalo igualmente). Antes de nada, `git branch --show-current` en la raíz del repo. Tiene que salir `M6`. Si sale `M5`, crea la rama desde ahí con `git switch -c M6` (los archivos nuevos de `M6/` vienen con ella, porque todavía no están en ningún commit). Si `git` no está instalado en la terminal, avísame y la creo yo en GitHub Desktop (New branch → `M6`, a partir de `M5`).
1. ✅ **Crear el proyecto.** Mira antes `npx create-next-app@latest --help` y usa las opciones equivalentes a las de los apuntes: TypeScript sí, ESLint, React Compiler no, Tailwind sí, `src/` sí, App Router sí, **Cache Components no**, alias por defecto, npm, **sin git** (`--disable-git`) y sin instalar (`--skip-install`). Créalo en `C:\001Jorge\U-tad\3º AÑO\WEB\m6-base` (fuera del repo; ojo con las comillas por la «º», la «Ñ» y los espacios), copia su contenido a `M6/` **sin pisar** `CLAUDE.md`, `PROMPTS.md` ni `README.md`, pon `"name": "m6"` en `package.json`, haz `npm install` en `M6/` y borra `m6-base`. Revisa `next.config.ts` (trampa 1). Comprueba que `npm run dev`, `npm run lint` y `npm run build` funcionan con la página de ejemplo.
2. ✅ **Base de diseño** (2026-12-12, entrada 2 de `PROMPTS.md`; `estilos.ts` adelantado del paso 3; nuevo Client Component `EnlaceNav` para marcar la pestaña actual con `usePathname`): `globals.css` con el `@theme` de la M5 y el modo oscuro; layout raíz con fuentes, script del tema, cabecera con `<Link>` y pie; `BotonTema`.
3. ✅ **Lógica pura y esquemas** (2026-12-12, entrada 4 de `PROMPTS.md`): `src/lib/slug.ts`, `mealdb-transformar.ts` (más `transformarResumenes` para `filter.php`, que no trae categoría, y `transformarCategorias`), `estilos.ts` (ya del paso 2) y `src/schemas/` pasados a TypeScript. El campo `ingredientes` del esquema acepta texto **o** array, para que el servidor pueda volver a validar lo que manda el formulario. Vitest montado y adelantados los tests 1 y 2 de la sección «Tests», más `src/schemas/receta.test.ts` (23 tests en verde).
4. ✅ (2026-12-12, entrada 5 de `PROMPTS.md`: `/recetas` sin parámetros enseña `search.php?s=` vacío, que devuelve 25 recetas variadas; con `?q=` manda la búsqueda y se ignora la categoría; `EnlaceCategoria` con `useSearchParams` dentro de `<Suspense>`; el sello «Surprise me» es un `<Link prefetch={false}>`) **TheMealDB en el servidor:** `src/lib/mealdb.ts` con su caché; portada; `recetas/layout.tsx` con las categorías; `(listado)/page.tsx` con `?q=` y `?categoria=`; `loading.tsx`; tarjetas y lista.
5. ✅ (2026-12-12, entradas 6 y 7 de `PROMPTS.md`. Bug real: el `try/catch` de `pedirJSON` capturaba la señal interna de Next del `fetch` con `no-store` y rompía el build; arreglado con `unstable_rethrow` y **test de regresión** en `src/lib/mealdb.test.ts`. Comprobado con `curl` en `npm start`: 200 / 308 / 404 de verdad / 307. **Filtros rediseñados por Jorge:** catálogo completo (`search.php?f=a…z,0…9`, 791 recetas, caché de un día) filtrado en el servidor con `src/lib/filtros.ts`: grupos Ingredients, Meal type y Diet; dentro de un grupo suman y entre grupos se combinan; dieta calculada por ingredientes; con una dieta, las carnes quedan apagadas; búsqueda y filtros se combinan; «Clear filters» y «Show more». Ya no hay `EnlaceCategoria` ni `<Suspense>`: el panel es Server Component) **Ruta dinámica:** `recetas/[slug]/page.tsx` con `await params`, `notFound()`, redirección al slug correcto y `generateMetadata`; su `not-found.tsx`; `recetas/aleatoria`.
6. ✅ (2026-12-12, entrada 9 de `PROMPTS.md`. `error.tsx` usa **`retry()`** (estable desde Next 16.3: vuelve a pedir los datos), no `reset()` (solo vuelve a pintar). Comprobado en `npm start` con `MEALDB_URL` rota (HTTP 404 y sin red): el detalle da 500 y la página de error se ve dentro del layout; el listado responde 200 porque el esqueleto de `loading.tsx` ya ha empezado a enviarse (lo mismo que el 404 de la trampa 3); la portada sigue funcionando. Bug arreglado con test de regresión: el layout de `/recetas` esperaba al catálogo y con TheMealDB caído `/recetas/abc` daba 500; ahora el resumen del catálogo es `ResumenCatalogo`, va en `<Suspense>` y no pinta nada si falla) **Errores:** `not-found.tsx` y `error.tsx` raíz. Probar un error de TheMealDB (por ejemplo, una `MEALDB_URL` falsa) y una URL inexistente.
7. ✅ (2026-12-12, entrada 10 de `PROMPTS.md`: todos los códigos comprobados con `curl` contra `npm run dev`; adelantado el test 3 de «Tests», `src/app/api/recetas/route.test.ts`, con 9 casos; **el API nunca devuelve el email** (`sinEmail`): se guarda pero no sale; el 400 de Zod devuelve `{ error, formErrors, fieldErrors }`) **Mi API:** `almacen.ts`, `api/recetas/route.ts` y `api/recetas/[id]/route.ts` con todos los códigos. Probarlo con `curl` (o `Invoke-RestMethod` en PowerShell) y enseñarme las respuestas.
8. ✅ (2026-12-12, entrada 11 de `PROMPTS.md`: la página es Server Component y queda estática; el formulario se pliega con un `<details>` nativo en vez de un `useState`; las hojas Client son `Providers`, `FormularioReceta` y `ListaMisRecetas`; `src/lib/mis-recetas-api.ts` llama al API desde el navegador y valida con Zod lo que llega; si el `POST` devuelve un 400 de Zod, los errores se pintan en su campo con `setError`; borrar pide confirmación con `confirm()`) **«My recipes»:** `Providers`, `FormularioReceta` (React Hook Form + Zod) y `ListaMisRecetas` (TanStack Query) contra mi API, con borrar.
9. ✅ (2026-12-12, entrada 12 de `PROMPTS.md`: almacén `src/lib/favoritas.ts` con `useSyncExternalStore` (clave `recetario:favoritas` de la M5; el snapshot es el texto guardado); hojas Client `BotonFavorito` (invisible hasta hidratar, `aria-pressed` con nombre fijo), `ListaFavoritas` y `ContadorFavoritas` (en la pestaña); test 4 de «Tests» hecho con `BotonFavorito.test.tsx`; `cleanup()` de React Testing Library en `vitest.setup.ts`. A petición de Jorge, el borrado de «My recipes» ya no usa `window.confirm()` (que pone «localhost:3000 dice»), sino una confirmación dentro de la ficha) **Favoritas:** `BotonFavorito` y `/favoritas`.
10. ✅ (2026-12-12, entrada 14 de `PROMPTS.md`: 9 `'use client'`, todos necesarios; los hooks y eventos que aparecen en archivos sin directiva son solo comentarios; ninguna función cruza la frontera, solo datos y children; JavaScript por página comprobado en producción) **Revisión de la frontera servidor/cliente:** lista de todos los `'use client'` y por qué; comprobar que ninguno sobra.
11. ✅ **Despliegue en Vercel** (me guías) y URL en el README. Hecho el 2026-12-12 (entrada 15 de `PROMPTS.md`): **https://recipebox-weld.vercel.app**, con rama de producción `M6`, Root Directory `M6` y `MEALDB_URL` en Vercel. Comprobado en producción:
    - Páginas 200, 308 y 307, y **404 de verdad**.
    - API 201, 400, 405, 204 y 404, sin email en las respuestas.
    - Consola limpia en Chrome.
    - **Limitación de memoria demostrada:** un `POST` dio 201 a las 23:11:21 y después el `GET` de esa receta dio 404 diez veces seguidas (contestaba otra instancia). Ya está escrita en «Limitaciones» del README.
    - Cada push a `M6` vuelve a desplegar solo.
12. ✅ **Tests** (sección «Tests»). Hecho el 2026-12-12 (entradas 16 y 17 de `PROMPTS.md`).
    - **Ahora: 147 tests en 23 archivos y 100 % de cobertura** en sentencias, ramas, funciones y líneas de **todo** `src/` (43 archivos, **sin excluir nada**), con `coverage.thresholds` al 100 en `vitest.config.mts`: `npm run test:coverage` falla si algo queda sin probar.
    - **Recorrido:** primero 64 tests y 72 % (entrada 16). Jorge preguntó por qué no llegaba al 100 % (entrada 17); el diagnóstico encontró tres causas y se resolvieron las tres:
      1. Páginas de `app/`: las `async` se llaman como funciones y se pinta lo que devuelven; `notFound()` y los `redirect` se comprueban por su `digest` (`NEXT_HTTP_ERROR_FALLBACK;404`, `NEXT_REDIRECT;replace;<url>;308;`); el layout raíz con `renderToStaticMarkup`.
      2. Componentes con lógica sin test.
      3. Casos que faltaban.
    - **Solo se simulan las fronteras:** `@/lib/mealdb` (TheMealDB), `fetch`, `localStorage`, `matchMedia`, `usePathname`, `next/font/google` (necesita compilar con Next) y `server-only`. `next/link` funciona en jsdom sin simularlo.
    - **Mutaciones:** cuatro a la vez (`EnlaceNav` con prefijo, dieta que no quita carnes, tema que no se reaplica, 307 en vez de 308); cada una la cazó su test.
    - **Duración:** ~19 s (sobre todo los tests del formulario, que escriben tecla a tecla con user-event).
    - **Ojo:** `next build` comprueba los tipos también de los tests; un error de tipos en un test rompe el despliegue (pasó y se arregló antes del commit).
    - **Inventario para el README:**
      - `slug`, `mealdb-transformar`, `receta` (esquema que acepta su propia salida, rechaza `javascript:`, regla vegana).
      - `filtros` (suma dentro del grupo, combinación entre grupos, dieta por ingredientes, apagar carnes).
      - `mealdb` (**regresión** `DynamicServerError`; sin red, HTTP 500, sin `MEALDB_URL`; `pedirCatalogo` con 36 iniciales, repetidas y orden).
      - `route.test` (todos los códigos del API).
      - `ResumenCatalogo` (**regresión** del 500 en vez de 404).
      - `BotonFavorito` (`aria-pressed`, `localStorage`, dos botones sincronizados).
      - `FormularioReceta` (enviar vacío → errores con foco y sin `fetch`; válido → `POST` con los datos limpios por Zod; 400 del servidor → error en su campo).
      - `mis-recetas-api` (descarta las recetas corruptas, el bonus de la M4).
      - `ListaMisRecetas` (confirmación de borrar con foco y Escape; «Yes, delete» → `DELETE` y desaparece).
    - **Mutaciones comprobadas:** cada test nuevo se puso en rojo rompiendo a propósito el código que protege.
13. ✅ (2026-12-13, entrada 18 de `PROMPTS.md`)
    - **README completo:** URL de producción; qué cambia respecto a la M4 y la M5; cómo arrancar; rutas; estructura; tabla de los 9 `'use client'`; tabla del API; caché y errores; tests con su porqué y las dos regresiones; limitaciones medidas en Vercel; **Uso de IA** con los errores reales de `PROMPTS.md` y cómo se detectaron; **Autopsia elegida por Jorge: cómo se combinan los filtros**.
    - **Revisión final:** lint, `tsc`, 147 tests al 100 % y build en verde; `npm start` da 200, 308, 404 de verdad y 307; nada prohibido versionado; 13 commits.
    - **Cierre:** README completo, `npm run lint`, `npm run build` y `npm run test:run` sin errores, comprobar el 404 de verdad en `npm start`, repo limpio y al menos 5 commits con sentido.

## Notas de trabajo
- Los comandos de terminal me piden permiso; leer archivos no. Para leer, usa tu herramienta de lectura y no la terminal, y agrupa los comandos para pedir permiso las menos veces posibles.
- Estoy en Windows. Si PowerShell no deja ejecutar `npm`, usa `npm.cmd`.
- **Nunca** `npm audit fix --force`.
- Después de cada paso: `npm run lint` y `npm run build` (y `npm run test:run` cuando haya tests), y propónme un mensaje de commit pequeño y con sentido. Necesito **al menos 5 commits** para el check.
- Si un paso te sale mal a la primera (build roto, test en rojo, un error que veo yo en el navegador), dilo claramente: eso va al registro y es material de la defensa.
- Si yo edito este archivo con otra herramienta, comprueba que no se han perdido las secciones de progreso.

## Registro de prompts y supervisión (obligatorio)
- Después de cada petición mía, añade una entrada al final de `M6/PROMPTS.md` con:
  - **Fecha**
  - **Prompt:** mi prompt literal (copiado tal cual, con erratas)
  - **Qué hizo:** lo que hiciste tú
  - **Archivos tocados**
  - **Errores de la IA y cómo se detectaron:** lo que te salió mal o tuve que corregir, y **cómo se vio** (lo vi yo en el navegador, falló el build, falló el lint, se puso un test en rojo, lo vi leyendo el código, lo dicen los apuntes…). Si no hubo, «Ninguno».
  - **Cambios / rechazos:** lo que cambié o rechacé, incluidos los permisos de herramientas rechazados.
- Numerar las entradas (`## 1. Título corto`) y separarlas con `---`, como en la M5.
- La entrada 0 (la preparación en el chat de claude.ai) ya está. No la toques; tu primera entrada es la 1.
- Ve apuntando también **candidatos para la Autopsia** (una decisión mía o algo que te corregí, con la alternativa descartada y por qué) en una lista al final de `PROMPTS.md`.

## Entrega: README.md de la M6
Hay un borrador con las secciones; **no** copiar el de la M5. Tiene que llevar:
- URL de producción en Vercel (arriba del todo).
- Qué es (la Recipe Box en Next.js) y qué ha cambiado respecto a la M4 y la M5.
- Cómo arrancar (`npm install`, `.env.local` desde `.env.example`, `npm run dev`; tests con `npm run test:run`).
- **Rutas:** tabla con cada URL, el fichero y si es estática o dinámica.
- **Servidor y cliente:** tabla con cada `'use client'` y su motivo, y qué se queda en el servidor y por qué.
- **Mi API:** tabla con método, ruta, qué hace y códigos de estado.
- **Data fetching y errores:** qué caché usa cada petición y por qué; cómo se manejan el 404 y los errores (incluida la trampa del `loading.tsx`).
- **Tests:** qué se prueba, por qué esos casos y qué bug cazaría cada uno; el test de regresión si lo hay.
- **Limitaciones:** la memoria en Vercel (sección de arriba).
- **Uso de IA:** modo agente. Qué instrucciones le di (este `CLAUDE.md` y los prompts), **dónde se equivocó la IA y cómo lo detecté**, y qué decidí yo. Enlazar a `PROMPTS.md`. Modelos: Claude (chat de claude.ai) y Claude Code, modelo Claude Opus 5.5.
- **Autopsia:** una decisión mía o algo que le corregí a la IA, la alternativa que descarté y por qué.

**Muy importante:** la defensa la corrige una IA comparando mis respuestas con el README. La pregunta de «Uso de IA» y «Autopsia» solo puede apoyarse en lo que está escrito ahí. Así que en esas dos secciones tiene que estar **todo lo que yo vaya a contar**, con ejemplos concretos y verdaderos sacados de `PROMPTS.md`. Nada inventado.

## Índice de los apuntes de la Unidad 6 (para citar secciones)
1. ¿Qué es Next.js? · 2. CSR, SSR, SSG e ISR · 3. create-next-app · 4. App Router: page, layout, loading, error, not-found, route; `[id]`; grupos `(carpeta)` · 5. Server vs Client Components y la frontera de datos · 6. Layouts anidados y metadatos · 7. `<Link>` y `useRouter` · 8. Data fetching, caché (`no-store`, `revalidate`, `force-cache` + `tags`) y streaming con Suspense · 9. Server Actions · 10. Route Handlers · 11. `params`, `searchParams`, `generateStaticParams`, `dynamic` · 12. Tailwind, variables de entorno y Vercel · 13. Buenas prácticas.

Unidad 7: 3. AAA y matchers (`toBe` vs `toEqual`, `toThrow` con flecha) · 4. funciones puras y casos límite · 5. `vi.fn`, `vi.spyOn`, temporizadores falsos · 6–8. React Testing Library, queries por rol, `getBy`/`queryBy`/`findBy`, user-event · 9. `vi.stubGlobal('fetch')` · 10. `renderHook` y formularios · 11. cobertura y regresión.
