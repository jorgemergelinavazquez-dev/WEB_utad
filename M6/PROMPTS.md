# Registro de prompts · M6

Registro de todo lo que le he pedido a la IA durante la M6 (Boss Final, modo agente).
Cada entrada lleva la fecha, mi prompt copiado literalmente (con sus erratas), qué hizo la IA, qué archivos tocó, los errores de la IA y cómo los detecté, y si le cambié o rechacé algo.

---

## 0. Preparación (Claude en el chat de claude.ai, modelo Claude Opus 5.5)
- **Fecha:** 2026-12-12
- **Prompts:**
  > mira el brain que tienes de la unidad 6 y 7, igualmente te paso yo esto ahora

  (con capturas del enunciado de la M6, de «Hacia la Arena · Misión M6» y de los puntos extra de la U7)

  > En Vercel, los datos en memoria se pierden o cambian entre peticiones. Es normal, pero conviene decirlo en el README. explica esto mejor, quiero seguir con la recipe box, y quiero que sea con claude code, para ello quiero que prepares un claude.md con todo lo necesario. Quiero que igual q con la m5 crees todo lo que necesito una rama del git y las caprtas,dev,api o lo que sea necesario si tienes duda de ago preguntame

  > ya he iniciado sesion
- **Qué hizo:** Leyó en mi Brain los apuntes de la Unidad 6 (Next.js) y la Unidad 7 (testing) y la nota de la asignatura, y me resumió lo que pide la rúbrica junto con las trampas de Next.js 16 que vienen en los apuntes. Me propuso pasar la Recipe Box a Next.js. Me explicó por qué en Vercel la memoria del servidor no es fiable (funciones serverless, cada instancia con su propia memoria). Después creó la carpeta `M6/` con este registro, el `CLAUDE.md` (misión, rúbrica, rutas previstas, reglas de servidor y cliente, API con sus códigos de estado, caché, trampas de Next.js 16, tests, Vercel y plan por pasos) y el borrador del `README.md`. No creó el proyecto de Next.js: lo crea Claude Code con `create-next-app` en el paso 1. Para la rama, primero intentó escribirla directamente en `.git`, pero las herramientas remotas no lo permiten. Cuando inicié sesión en GitHub Desktop en el ordenador nuevo, añadió allí el repo local y creó la rama `M6` a partir de `M5` llevándose los tres archivos nuevos.
- **Archivos tocados:** `CLAUDE.md`, `PROMPTS.md`, `README.md` (los tres nuevos) y la rama `M6`.
- **Errores de la IA y cómo se detectaron:** Ninguno.
- **Cambios / rechazos:** Ninguno.

---

## 1. Paso 0 y paso 1: comprobar la rama y crear el proyecto Next.js 16 (Claude Code, Claude Opus 5.5)
- **Fecha:** 2026-12-12
- **Prompts:**
  > Lee M6/CLAUDE.md entero: es la misión M6 y trabajamos siempre en la carpeta M6. Haz el paso 0 (comprobar o crear la rama M6) y el paso 1 (crear el proyecto Next.js 16 fuera del repo y moverlo a M6 sin pisar CLAUDE.md, PROMPTS.md ni README.md). Antes de ejecutar create-next-app, enséñame las opciones que vas a usar. Al acabar, comprueba dev, lint y build, apunta la entrada 1 en PROMPTS.md y propónme el mensaje del primer commit.

  > sí, adelante con esas opciones
- **Qué hizo:**
  - **Paso 0:** comprobó con `git branch` que la rama actual ya era `M6`, creada a partir de `M5` y todavía sin publicar. No hizo falta crearla.
  - **Opciones:** miró `create-next-app --help` (versión 16.5.1) y me enseñó en una tabla las opciones y su motivo: `--ts --eslint --tailwind --src-dir --app --import-alias "@/*" --no-react-compiler --no-cache-components --use-npm --skip-install --disable-git --agents-md --no-agent-feedback --yes`. No usó `--rspack`, así que el empaquetador es Turbopack. Esperó a que le diera el visto bueno.
  - **Creación y copia:** creó el proyecto en `C:\001Jorge\U-tad\3º AÑO\WEB\m6-base`, fuera del repo, y lo copió a `M6/`. Descartó el `README.md` de la plantilla; la plantilla no traía `CLAUDE.md`. Comprobó que `CLAUDE.md`, `PROMPTS.md` y `README.md` tenían el mismo tamaño y la misma fecha que antes.
  - **Ajustes:** puso `"name": "m6"` en `package.json`. Añadió `!.env.example` al `.gitignore` de la plantilla, porque ignoraba `.env*` sin excepción y, al tener prioridad sobre el de la raíz, habría dejado fuera el futuro `.env.example`.
  - **Instalación y limpieza:** ejecutó `npm install` en `M6/` (0 vulnerabilidades) y borró `m6-base`.
  - **Revisión de la configuración:** `next.config.ts` no tiene `cacheComponents` ni `partialPrefetching` (trampa 1) y `package.json` no tiene el React Compiler. Tailwind v4 se conecta mediante el loader `@tailwindcss/turbopack` en `next.config.ts`, y por eso no hay `postcss.config.mjs`. Leyó el `AGENTS.md`, que pide consultar la documentación de `node_modules/next/dist/docs/` antes de escribir código.
  - **Comprobaciones:** `npm run lint` pasó sin avisos. `npm run build` compiló y generó `/` y `/_not-found` como estáticas. `npm run dev` arrancó y `GET /` respondió 200 con la página de ejemplo. `git status` confirma que no se suben `node_modules/`, `.next/` ni `next-env.d.ts`.
- **Archivos tocados:** todos los de la plantilla, nuevos en `M6/`: `package.json`, `package-lock.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`, `AGENTS.md`, `public/*.svg`, `src/app/layout.tsx`, `page.tsx`, `globals.css` y `favicon.ico`. También `CLAUDE.md` (paso 1 marcado ✅) y `PROMPTS.md` (esta entrada).
- **Errores de la IA y cómo se detectaron:**
  - La primera ejecución llevaba `--reset` para no arrastrar preferencias guardadas. Pero `--reset` abre su propia pregunta interactiva («Would you like to reset the saved preferences?») y el comando se quedó ahí sin crear nada. Se vio en la salida de la terminal. Se repitió sin `--reset`, solo con las opciones explícitas y `--yes`, y funcionó.
  - Por otro lado, al instalar salieron avisos `ERESOLVE overriding peer dependency`. No son un fallo: la plantilla instala ESLint 10, mientras que algunos plugins de `eslint-config-next` (`eslint-plugin-import`, `jsx-a11y`, `react`) declaran compatibilidad hasta ESLint 9. Como `npm run lint` funciona, se dejó tal cual y **no** se ejecutó `npm audit fix --force`.
- **Cambios / rechazos:** Ninguno. Aprobé las opciones tal como me las propuso.

---

## 2. Paso 2: base de diseño (tema, fuentes, layout raíz y BotonTema)
- **Fecha:** 2026-12-12
- **Prompt:**
  > hecho el commit, sigue con el paso 2
- **Qué hizo:**
  - **Documentación primero:** antes de escribir código leyó la documentación que viene con Next 16 (`node_modules/next/dist/docs/`), como pide `AGENTS.md`. Leyó las guías de fuentes, iconos de la app y la de cómo evitar el parpadeo antes de hidratar. De esa última sacó dos cosas: el `<script>` del tema va en el `<head>` del layout raíz con `suppressHydrationWarning` en `<html>`, y en desarrollo el modo estricto de React vuelve a montar `<html>` y borra el `data-tema`, así que hay que volver a ponerlo con `useLayoutEffect`.
  - **`globals.css`:** copió el `@theme` de la M5 entero (colores de los dos temas, madera, pizarra y tiza; radios, sombras, renglones, mantel, `@keyframes` y `--animate-*`), el `@custom-variant dark` con `data-tema` y todas las `@utility`. Las fuentes pasan a un `@theme inline` que apunta a las variables de `next/font`.
  - **Fuentes:** Fraunces (normal y cursiva) y DM Sans, con el eje `opsz`, cargadas con `next/font/google` en el layout. Se descargan al compilar y se sirven desde el propio dominio, en lugar del `<link>` a Google Fonts de la M5.
  - **`src/lib/tema.ts`:** clave `recetario:tema` en JSON (igual que en la M4 y la M5), `leerTemaPreferido()` y el texto del script anti-parpadeo. Si lo guardado no es `"claro"` ni `"oscuro"`, manda el tema del sistema.
  - **Layout raíz:**
    - `<html lang="en">` con las variables de las fuentes, `scheme-light dark:scheme-dark` y `suppressHydrationWarning`.
    - El script del tema en el `<head>` y el mantel en el `<body>`.
    - La hoja de cuaderno con una cabecera: enlace «Recipe Box» a `/`, `BotonTema` y la navegación.
    - El pie con el enlace a TheMealDB.
    - Metadatos con plantilla de título (`%s · Recipe Box`).
  - **`BotonTema` (Client):** lee el tema de `<html>` con `useSyncExternalStore`, con un `MutationObserver` y un valor fijo «claro» para el servidor, de modo que no hay error de hidratación. Al pulsarlo cambia `data-tema` y lo guarda en `localStorage`.
  - **Navegación:** `Navegacion` (Server) con las pestañas de cuaderno de la M5 convertidas en `<Link>` a `/recetas`, `/favoritas` y `/mis-recetas`. Añadió `EnlaceNav` (Client), que no estaba en la lista del `CLAUDE.md`: solo usa `usePathname()` para poner `aria-current="page"` y el estilo de pestaña activa.
  - **Otros cambios:**
    - Adelantó `src/lib/estilos.ts` del paso 3, porque `FOCO` hacía falta ya.
    - Portada provisional con el cartel de madera o la pizarra y la frase; el buscador llega en el paso 4.
    - El favicon de la M5 pasa a `src/app/icon.svg`.
    - Borró el `favicon.ico` de Next y los SVG de ejemplo de la plantilla.
  - **Comprobaciones:** `npm run lint` y `npm run build` pasaron sin errores. Después probó con Chrome sin ventana (puppeteer-core, con el script fuera del repo), en `npm run dev` y en `npm start`:
    - Con el sistema en claro sale el tema claro, y el botón cambia a oscuro y guarda `"oscuro"`.
    - Al recargar, el tema ya está en oscuro cuando se crea el `<body>`, así que no hay parpadeo.
    - Con el sistema en oscuro y nada guardado sale oscuro.
    - Un valor roto en `localStorage` se ignora.
    - Fraunces y DM Sans cargadas, sin scroll horizontal a 360px y sin avisos en la consola de desarrollo. En producción solo aparecen los 404 de las precargas de las rutas que todavía no existen.
- **Archivos tocados:** `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/icon.svg` (nuevo), `src/lib/tema.ts` (nuevo), `src/lib/estilos.ts` (nuevo), `src/components/BotonTema.tsx` (nuevo), `src/components/Navegacion.tsx` (nuevo), `src/components/EnlaceNav.tsx` (nuevo). Borrados: `src/app/favicon.ico` y `public/*.svg` de la plantilla. También `CLAUDE.md` (paso 2 ✅ y `EnlaceNav` en la lista de Client Components) y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:** en el código de la app, ninguno. Sí falló tres veces el script con el que comprobaba el resultado:
  - Para medir el fondo de la hoja usó el selector `body > div`, que en desarrollo coge el indicador de Next y no la hoja. Se vio porque el resultado salía transparente mientras la captura mostraba la hoja.
  - En producción esperó a que la red quedara inactiva, cosa que nunca pasa porque Next precarga las rutas de los `<Link>`. La prueba se cortó por tiempo.
  - Con la espera cambiada a «load», el caso «sistema oscuro» dio el botón con el texto equivocado. Parecía un fallo de la app, pero al repetirlo esperando a que React hidratara salió bien las tres veces: la prueba leía el botón antes de tiempo.
  - Queda un detalle aceptado: hasta que React hidrata, el botón muestra el texto del tema claro (es lo que pinta el servidor, que no conoce `localStorage`). Los colores de la página sí salen bien desde el principio.
- **Cambios / rechazos:** Ninguno.

---

## 3. Ver la página y arreglar el botón del tema
- **Fecha:** 2026-12-12
- **Prompts:**
  > dame el link para que vea la pagina

  > dejalo arrancado, quiero que el voton sea lo contrario, si esta en dark te diga dark y al reves para que muestre que modo tienesp puesto, ademas al recargar la pagina o cambiar de pestaña el boton cambia a al estado inicial (solo se nnota cuando estas en el modo oscuro)
- **Qué hizo:**
  - **Servidor:** arrancó `npm run dev` en segundo plano y me dio `http://localhost:3000`. Lo dejó encendido, como le pedí.
  - **Texto del botón:** `BotonTema` ahora muestra el tema que tienes puesto («🌙 Dark» en oscuro, «☀️ Light» en claro) en lugar del tema al que vas a cambiar, como en la M5.
  - **Salto al recargar:** el texto ya no sale de un estado de React. Se pintan las dos etiquetas y el CSS enseña solo la que corresponde con `dark:`, según el `data-tema` que el script del `<head>` pone antes de pintar. Por eso el botón sale bien desde el primer momento, sin esperar a que React hidrate. Desaparece el `useSyncExternalStore`: al hacer clic, el tema actual se lee directamente de `<html>`.
  - **Accesibilidad:** cada etiqueta lleva un texto solo para lectores de pantalla («Dark theme, switch to light»). La que está oculta tiene `display: none`, así que no cuenta para el nombre accesible.
  - **Comprobaciones:** probado con Chrome sin ventana contra el servidor de desarrollo.
    - Bloqueando todo el JavaScript de React (lo que se ve antes de hidratar), con el tema oscuro guardado o con el sistema en oscuro, el botón ya dice «Dark».
    - Con React: claro → clic → oscuro guardado como `"oscuro"`. Al recargar sigue diciendo «Dark» desde que llega el HTML.
    - Ir a `/recetas` (todavía un 404) y volver a `/` mantiene «Dark», y otro clic vuelve a claro.
    - El nombre accesible cambia con el tema. `npm run lint` y `npm run build` pasan.
- **Archivos tocados:** `src/components/BotonTema.tsx` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:** en la entrada 2 la IA ya había visto que el botón mostraba el texto del tema claro hasta que React hidrataba. Lo apuntó como «detalle aceptado», pensando que solo duraba un instante. **Lo detecté yo en el navegador:** en modo oscuro, al recargar y al cambiar de pestaña, el botón volvía al estado inicial y se notaba. Las pestañas todavía llevan a rutas que no existen, así que Next recarga la página entera y el fallo se ve en cada clic. La causa es que el servidor no puede leer `localStorage` y el HTML llegaba siempre con el texto del tema claro. Se arregló haciendo que el texto dependa del CSS y no de JavaScript. No se escribió test de regresión porque todavía no está montado Vitest (paso 12) y este fallo ocurre antes de hidratar, algo que jsdom no reproduce. Se comprobó con el navegador bloqueando el JavaScript.
- **Cambios / rechazos:** Cambié el criterio del botón: que muestre el tema actual y no el siguiente, al revés que en la M5.

---

## 4. Paso 3: lógica pura, esquemas Zod en TypeScript y primeros tests
- **Fecha:** 2026-12-12
- **Prompt:**
  > hecho el commit, sigue con el paso 3
- **Qué hizo:**
  - **Dependencias:** instaló `zod` y las de los tests (`vitest` 5, `@vitejs/plugin-react`, `jsdom`, Testing Library). Vitest 5 exige `@types/node` 22 o superior y la plantilla traía la 20, así que la subió a `^22` en lugar de forzar la instalación con `--force` o `--legacy-peer-deps`. `@types/node` son solo los tipos de Node; la app corre en Node 26 en local y 22 o superior en Vercel.
  - **`src/lib/slug.ts`:** `crearSlug(id, nombre)` (minúsculas, sin tildes con `normalize('NFD')`, todo lo que no sea letra o número pasa a un guion, sin guiones repetidos ni en los extremos; si el nombre se queda vacío, solo el id) e `idDesdeSlug(slug)` (dígitos del principio seguidos de un guion o del final; si no, `null`).
  - **`src/lib/mealdb-transformar.ts`:** tipos del JSON de TheMealDB y de la app, más `extraerIngredientes` y `transformarRecetas`, que vienen de la M5. Añadió dos funciones que hacían falta para el paso 4:
    - `transformarResumenes`: `filter.php?c=...` solo trae id, nombre y foto, sin categoría, así que `transformarRecetas` las habría descartado todas.
    - `transformarCategorias`: para `list.php?c=list`.
  - **`src/schemas/opciones.ts` y `receta.ts`:** los esquemas de la M5 pasados a TypeScript, con `as const` para que los tipos solo admitan los valores exactos. Hay un cambio de diseño en `ingredientes`, que ahora acepta el texto del `<textarea>` **o** un array: el formulario manda al API el resultado ya validado (con los ingredientes en array) y el servidor lo vuelve a validar con el mismo esquema. Sin ese cambio, el `POST` de una receta correcta habría dado 400. Exporta los tipos `RecetaFormulario`, `RecetaNueva` y `RecetaGuardada`.
  - **Vitest:** `vitest.config.mts` (jsdom y archivo de setup con `jest-dom`) y los scripts `test` y `test:run`. Al principio usó el plugin `vite-tsconfig-paths`, como decía el `CLAUDE.md`, pero Vitest avisó de que Vite 8 ya resuelve el alias `@/` con `resolve.tsconfigPaths: true`. Quitó el plugin y puso un import con `@/` en un test para comprobar que el alias seguía funcionando.
  - **Tests (23 en verde):**
    - `slug.test.ts`: tildes y símbolos, guiones repetidos, nombre vacío, `idDesdeSlug` con slug normal, solo id, `"abc"`, `""`, `"-52772"` y `"52772abc"`, y que `idDesdeSlug(crearSlug(id, nombre))` devuelve el id.
    - `mealdb-transformar.test.ts`: `meals: null` da `[]`; se descartan las recetas sin foto o sin categoría; de los 20 pares de ingredientes se filtran los vacíos (`""`, `null` o solo espacios); resúmenes con la categoría pedida; categorías sin vacíos ni repetidos.
    - `receta.test.ts`: la conversión del formulario, que el esquema acepta su propia salida (lo que manda el cliente pasa en el servidor), que rechaza una imagen `javascript:` y que rechaza una receta vegana con huevo.
  - **Prueba de mutación:** rompió a propósito `idDesdeSlug` para que no exigiera el guion tras el id. El test «letras pegadas al id» falló (`expected '52772' to be null`) y después restauró el código.
  - **Comprobaciones:** `npm run lint`, `tsc --noEmit` y `npm run build` sin errores.
- **Archivos tocados:** `package.json` y `package-lock.json` (zod, dependencias de tests, `@types/node` a la 22, scripts), `vitest.config.mts`, `vitest.setup.ts`, `src/lib/slug.ts`, `src/lib/slug.test.ts`, `src/lib/mealdb-transformar.ts`, `src/lib/mealdb-transformar.test.ts`, `src/schemas/opciones.ts`, `src/schemas/receta.ts` y `src/schemas/receta.test.ts` (todos nuevos salvo los dos primeros). También `CLAUDE.md` (paso 3 ✅ y configuración de Vitest actualizada) y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:**
  - Lanzó la instalación de Vitest sin mirar antes la compatibilidad con `@types/node` 20 y npm la rechazó (`ERESOLVE`). Se vio en la salida de npm y se arregló subiendo `@types/node`, sin forzar.
  - Configuró Vitest con el plugin `vite-tsconfig-paths`, que ya sobraba con Vite 8. Lo avisó el propio Vitest al pasar los tests.
  - En `transformarCategorias`, `filter(n => !!n)` no le indicaba a TypeScript que ya no quedaban `undefined`. Lo vio la IA leyendo su código antes de compilar y lo arregló con un predicado de tipo.
  - El primer intento de la prueba de mutación lo hizo reescribiendo el archivo con PowerShell, que estropeó la codificación: la suite ni cargó («no tests») y no demostraba nada. Se vio en la salida de Vitest y se repitió con la herramienta de edición, y entonces el test falló por el motivo correcto.
- **Cambios / rechazos:** Ninguno.

---

## 5. Paso 4: TheMealDB en el servidor, portada con buscador, listado y categorías
- **Fecha:** 2026-12-12
- **Prompt:**
  > hecho el commit, sigue con el paso 4
- **Qué hizo:**
  - **Documentación primero:** leyó en la documentación de Next 16 las guías de caché sin Cache Components, `page` (`searchParams` como `Promise` y el tipo `PageProps`), `loading` y `server-only`. Probó a mano qué devuelve TheMealDB en cada caso: `search.php?s=` vacío devuelve 25 recetas variadas; una búsqueda o una categoría inexistentes y un id inexistente devuelven `meals: null`.
  - **`.env.example` y `.env.local`:** `MEALDB_URL`, sin `NEXT_PUBLIC_`. El `.env.local` no se sube a git.
  - **`src/lib/mealdb.ts`** (con `import 'server-only'`):
    - `pedirJSON` lanza un `Error` con `cause` si no hay red, si la respuesta no es `ok` o si no llega JSON. Si falta `MEALDB_URL`, el error lo dice claramente.
    - Caché por petición: categorías `revalidate: 86400`; receta y categoría `revalidate: 3600`; búsqueda sin caché (la página ya es dinámica); aleatoria `cache: 'no-store'`.
    - Dejó hechas `pedirReceta` (con `cache()` de React, para que la página y `generateMetadata` no la pidan dos veces) y `pedirRecetaAleatoria`, que se usarán en el paso 5.
  - **Rutas:**
    - `recetas/layout.tsx` (layout anidado, async): pide las categorías en el servidor y pinta `BarraCategorias`.
    - `recetas/(listado)/page.tsx`: lee `?q=` y `?categoria=` con `await searchParams`. Si hay búsqueda manda la búsqueda; si no, la categoría; y si no hay nada, la selección variada. Lleva `generateMetadata` para el título de la pestaña, contador de recetas y mensajes cuando no hay resultados.
    - `recetas/(listado)/loading.tsx`: el esqueleto, solo dentro del grupo `(listado)` (trampa 3).
  - **Componentes:**
    - `Buscador` (Server): un `<form action="/recetas" method="get">` con `<input name="q">`, sin JavaScript propio.
    - El sello «Surprise me» como `<Link href="/recetas/aleatoria" prefetch={false}>`, para que Next no pida una receta aleatoria cada vez que el sello aparece en pantalla.
    - `TarjetaReceta` (Server): ahora es un `<Link>` a `/recetas/[slug]` con `crearSlug`, y ya no abre un modal.
    - `ListaRecetas` y `Estado` (Server).
    - `BarraCategorias` (Server) con `EnlaceCategoria` (Client): `useSearchParams` para marcar la categoría activa con `aria-current` y «✓», envuelto en `<Suspense>` con la misma barra sin marcar como fallback (trampa 4).
  - **Otros cambios:**
    - Clases de las chapas en `estilos.ts`, porque las usan el Client y el fallback de Server.
    - Regla `@next/next/no-img-element` desactivada en `eslint.config.mjs`, con un comentario que lo explica.
    - Portada con el buscador.
  - **Mejora en móvil:** a 360px las 14 categorías ocupaban media pantalla. Pasaron a una fila con scroll lateral (desde `sm` se reparten en varias líneas), y la chapa activa se desplaza sola hasta verse (`scrollIntoView` con `nearest`, sin mover la página en vertical).
  - **Comprobaciones:** lint, `tsc`, los 23 tests y el build (`/` estática, `/recetas` dinámica) pasan. Con Chrome sin ventana, en dev y en `npm start`:
    - Portada → «chicken» → `/recetas?q=chicken` con 25 fichas y el título `“chicken” · Recipe Box`.
    - Clic en Beef → 95 fichas y la chapa marcada.
    - `/recetas` sin nada, una búsqueda sin resultados y una categoría inexistente enseñan sus mensajes.
    - Sin scroll horizontal y capturas bien en claro y en oscuro.
    - En producción el sello no hace ninguna petición a `/recetas/aleatoria` si no se pulsa.
    - Los únicos errores de consola son los 404 de las precargas de las rutas que aún no existen (detalle, favoritas y mis recetas).
- **Archivos tocados:** `.env.example`, `.env.local` (no se sube), `package.json` y `package-lock.json` (`server-only`), `eslint.config.mjs`, `src/lib/mealdb.ts`, `src/lib/estilos.ts`, `src/app/page.tsx`, `src/app/recetas/layout.tsx`, `src/app/recetas/(listado)/page.tsx`, `src/app/recetas/(listado)/loading.tsx`, `src/components/Buscador.tsx`, `TarjetaReceta.tsx`, `ListaRecetas.tsx`, `Estado.tsx`, `BarraCategorias.tsx` y `EnlaceCategoria.tsx`. También `CLAUDE.md` (paso 4 ✅) y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:**
  - En el comentario del `Buscador` la IA escribió que «funciona sin JavaScript». Su propia prueba con el JavaScript desactivado lo desmintió: el formulario sí lleva a `/recetas?q=cake`, pero no aparece ninguna ficha. La página de resultados llega en streaming (primero el esqueleto de `loading.tsx` y luego las recetas, que coloca un script), así que sin JS se queda en el esqueleto. Corrigió el comentario: el formulario no necesita React, pero la página de resultados sí necesita JavaScript.
  - `tsc --noEmit` dio errores en `PageProps<'/recetas'>` porque los tipos de las rutas que genera Next estaban desactualizados. Se arregló con `next typegen`; el build ya los regeneraba solo.
  - Mis comprobaciones con el navegador tuvieron un falso fallo: la chapa activa «no se veía» por medio píxel de redondeo. Se aclaró imprimiendo las coordenadas.
- **Cambios / rechazos:** Ninguno.

---

## 6. Paso 5: ruta dinámica /recetas/[slug], su 404, «Surprise me» y un bug con test de regresión
- **Fecha:** 2026-12-12
- **Prompt:**
  > hecho el commit, sigue con el paso 5
- **Qué hizo:**
  - **Documentación primero:** leyó en la documentación de Next 16 `not-found` (el 404 solo es de verdad si `notFound()` ocurre antes de que empiece el streaming), `loading` (estados HTTP) y `redirect`/`permanentRedirect` (307 frente a 308).
  - **`recetas/[slug]/page.tsx`:**
    - `await params` e `idDesdeSlug`; sin id, `notFound()` sin pedir nada a TheMealDB.
    - `pedirReceta` (con `cache()` de React, compartida con `generateMetadata`); si no existe, `notFound()`.
    - Si el nombre del slug no es el correcto, `permanentRedirect` (308) a la URL buena.
    - `generateMetadata` con el nombre de la receta como título, una descripción y la foto para Open Graph.
    - Un enlace para volver a las recetas de esa categoría.
  - **`DetalleReceta`:** deja de ser un modal con `useEffect`/`useRef` y pasa a ser un Server Component sin estado.
  - **`recetas/[slug]/not-found.tsx`:** «This recipe doesn’t exist», con enlaces a las recetas y a «Surprise me».
  - **`recetas/aleatoria/page.tsx`:** pide `random.php` con `no-store` y hace `redirect()` (307, temporal, para que el navegador no lo recuerde) al slug de la receta. Como las carpetas con nombre fijo ganan a `[slug]`, esta URL no la coge la ruta dinámica.
  - **Bug encontrado:** al compilar, `npm run build` falló en `/recetas/aleatoria` con «Couldn't reach TheMealDB.». Next intenta generar la página como estática; su `fetch` con `cache: 'no-store'` lanza entonces un error interno (`DynamicServerError`) para decir «esta ruta es dinámica». El `try/catch` de `pedirJSON` lo capturaba y lo envolvía en nuestro `Error`, así que Next no reconocía su señal.
  - **Test de regresión antes del arreglo** (como pide el `CLAUDE.md`): `src/lib/mealdb.test.ts` simula que `fetch` lanza ese `DynamicServerError` y exige que `pedirRecetaAleatoria` lo deje pasar tal cual. **Salió en rojo** por el motivo exacto («expected Error: Couldn't reach TheMealDB. to be Error: Dynamic server usage…»). Se arregló con `unstable_rethrow(error)` al principio del `catch`, tal y como dice la documentación, y pasó a verde. El mismo archivo prueba que, sin red, el error lleva el original en `cause`, y que un HTTP 500 se avisa.
  - **Comprobaciones con `curl` en `npm start`** (trampa 3):
    - Detalle → 200.
    - `/recetas/52772-loquesea` y `/recetas/52772` → 308 al slug correcto.
    - `/recetas/99999999-no-existe`, `/recetas/abc` y `/recetas/-52772` → **404 de verdad**.
    - `/recetas/aleatoria` → 307 a una receta distinta cada vez.
    - Una URL inexistente → 404.
  - **Título del 404:** el HTML del 404 de receta salía con el título genérico «Recipe Box», porque al llamar a `notFound()` Next descarta el `generateMetadata` de la página. Se arregló con un `metadata` propio en `[slug]/not-found.tsx` y quedó comprobado: «Recipe not found · Recipe Box».
- **Archivos tocados:** `src/app/recetas/[slug]/page.tsx`, `src/app/recetas/[slug]/not-found.tsx`, `src/app/recetas/aleatoria/page.tsx`, `src/components/DetalleReceta.tsx` (todos nuevos), `src/lib/mealdb.ts` (`unstable_rethrow`), `src/lib/mealdb.test.ts` (nuevo), `CLAUDE.md` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:**
  - **El `try/catch` de `pedirJSON` (escrito en el paso 4) rompía el build** porque capturaba la señal interna de Next. Lo detectó `npm run build` y quedó como test de regresión.
  - El título del 404 de receta no salía. Lo vio la IA revisando con `curl` el HTML del 404.
- **Cambios / rechazos:** Ninguno.

---

## 7. Filtros rediseñados: tres grupos combinables, búsqueda + filtros, dieta que apaga las carnes
- **Fecha:** 2026-12-12
- **Prompt** (enviado mientras la IA trabajaba en el paso 5):
  > estoy probando la web y varias cosas, la primera no puedoo filtrar por dos categorias a la vez asiq si quiero algo con pasta y cerdo no me deja, tmb quiero que vegetariano y vegano sean cosas aparte de cerdo, pasta y tmb aparte este side,starter hacer 3 tipos de filtro (ingredientes,tipo de comida, y dieta). tmb necesito un boton di limpiar fitros asi como si yo pulso en cima de un filtro selecionado se desesecione, al buscar por nombre se quitan los filtros asi cmo al poner los filtros se quita la busqueda, si yo elijo vegeteriano que al quitarse pork solo se quede como apagado y no pueda interacturar en vez de q se deje de ver

  Respuestas a las dos preguntas de la IA:
  > Como la opción 1 (catálogo completo, dieta calculada por ingredientes, todo combinable), pero dentro del grupo Ingredients que SUME: «Pasta + Pork» = recetas que llevan pasta O cerdo, no las dos a la vez. Entre grupos distintos sí se combinan (por ejemplo Pork + Vegetarian deja Pork desactivado, como pedí). Para «Pasta» cuenta también la categoría Pasta de TheMealDB, no solo el ingrediente que se llame "pasta".

  > Que se combinen (Recommended)
- **Qué hizo:**
  - **Datos antes de diseñar:** descargó el catálogo con `search.php?f=` (de la a a la z y del 0 al 9) y comprobó que **cada receta tiene una sola categoría**: cruzar categorías («pasta y cerdo») siempre daría 0. Con los ingredientes del catálogo (791 recetas) sí se puede: había 25 recetas con pasta, y 3 con pasta y cerdo. Con esos datos me preguntó cómo combinar los filtros y qué hacer con la búsqueda.
  - **`src/lib/mealdb.ts`:**
    - `pedirCatalogo()` pide las 36 iniciales de 6 en 6, con `revalidate: 86400` (un día) y `cache()` de React. Quita repetidas y ordena por nombre.
    - Desaparecen `pedirCategorias`, `buscarRecetas` y `recetasDeCategoria`, con `transformarResumenes`, `transformarCategorias` y sus tests.
  - **`src/lib/filtros.ts`** (lógica pura):
    - Grupos: Ingredients (Beef, Chicken, Goat, Lamb, Pork, Seafood, Pasta), que cuentan por categoría **o** ingrediente, con excepciones como «goat cheese», «lamb's lettuce» o «fish sauce»; Meal type (Breakfast, Starter, Side, Dessert, Miscellaneous), por categoría; Diet (Vegetarian, Vegan), calculada por ingredientes.
    - Dentro de un grupo **suman** y entre grupos **se combinan**; la búsqueda por nombre (sin tildes ni mayúsculas) también se combina.
    - `alternar()`: pulsar una chapa elegida la quita, y elegir una dieta quita las carnes. `estaApagada()` y `aQuery()` construyen los enlaces.
    - `leerFiltros()` valida la URL (ignora valores desconocidos y quita carnes si hay dieta) y traduce el antiguo `?categoria=`.
  - **`PanelFiltros` (Server):** cada chapa es un `<Link>` cuya URL ya trae los filtros que quedarían al pulsarla. Las carnes apagadas son un `<span aria-disabled>` tachado, con borde discontinuo y sin enlace ni foco, con un texto para lectores de pantalla. «Clear filters» lleva a `/recetas`.
  - **`Buscador`:** lleva los filtros como `<input type="hidden">`, para que buscar no los quite.
  - **Listado:** filtra el catálogo en el servidor, con contador `aria-live` y mensajes cuando no hay resultados. «Show more» es un enlace con `?mostrar=` (de 48 en 48) y `scroll={false}`.
  - **`recetas/layout.tsx`:** el layout anidado pide el mismo catálogo (`cache()` evita pedirlo dos veces) y enseña «791 recipes from 37 cuisines».
  - **Sin cliente para los filtros:** se borraron `BarraCategorias` y `EnlaceCategoria` (Client con `useSearchParams` y `<Suspense>`). El panel no necesita JavaScript: el estado vive en la URL y se calcula en el servidor.
  - **Tests:** `src/lib/filtros.test.ts` con 15 casos:
    - URL con valores desconocidos y repetidos; dieta con carne escrita a mano; `?categoria=` antiguo.
    - Pasta O Pork por categoría o ingrediente; Pasta Y Vegetarian; búsqueda combinada y sin tildes.
    - Caldo de pollo o salsa de pescado no son vegetarianos; queso de cabra y canónigos sí; leche de coco, crema de cacahuete, berenjena y alubias son veganas, y la mantequilla y el huevo no.
    - Alternar, quitar y apagar; `aQuery` sin vacíos.
    - En total, 38 tests en verde.
  - **Comprobaciones:** lint, `tsc` y build pasan. Con Chrome sin ventana, en dev:
    - 791 recetas; Pasta 26 → Pasta + Pork 136; con Vegetarian, Pork desaparece de la URL y las 6 carnes quedan apagadas, sin ser pulsables ni enfocables (12 recetas).
    - Side lo quita al pulsar otra vez; buscar «spaghetti» mantiene los filtros y tocar Vegan mantiene la búsqueda; Clear filters vuelve a `/recetas`; Show more pasa de 48 a 96 sin saltar arriba.
    - Sin scroll horizontal a 360px y sin avisos en la consola.
    - Con `curl` en `npm start`, los códigos del paso 5 siguen igual (con el catálogo en caché, unos 40 ms por página).
- **Archivos tocados:** `src/lib/filtros.ts` y `src/lib/filtros.test.ts` (nuevos), `src/components/PanelFiltros.tsx` (nuevo), `src/lib/mealdb.ts`, `src/lib/mealdb-transformar.ts`, `src/lib/mealdb-transformar.test.ts`, `src/lib/estilos.ts`, `src/components/Buscador.tsx`, `src/components/DetalleReceta.tsx`, `src/app/recetas/layout.tsx`, `src/app/recetas/(listado)/page.tsx` y `src/app/recetas/[slug]/page.tsx`. Borrados: `src/components/BarraCategorias.tsx` y `src/components/EnlaceCategoria.tsx`. También `CLAUDE.md` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:**
  - **El diseño de filtros del paso 4 (una sola categoría) no servía para lo que yo quería.** Lo detecté yo probando la web: no podía elegir pasta y cerdo a la vez, la dieta estaba mezclada con los ingredientes y no había forma de limpiar.
  - En las pruebas, un selector de la IA confundía «Clear filters» con la pestaña «Recipes» (las dos apuntan a `/recetas`). Se aclaró con las capturas.
  - **Limitación aceptada:** la dieta se calcula con listas de palabras sobre los ingredientes, así que puede fallar con ingredientes raros. Las listas y sus excepciones están en `filtros.ts` y probadas en los tests.
- **Cambios / rechazos:** Rechacé la propuesta de la IA de que dentro de Ingredients se exigieran los dos ingredientes a la vez: quiero que **sumen** («pasta o cerdo») y que entre grupos se combinen. Pedí que «Pasta» cuente también la categoría Pasta de TheMealDB. Elegí que búsqueda y filtros se combinen.

---

## 8. Panel de filtros plegable en móvil
- **Fecha:** 2026-12-12
- **Prompt:**
  > sí, haz el panel plegable en móvil
- **Qué hizo:**
  - **Dos presentaciones del mismo panel:** en escritorio (`lg`, desde 1024px) sigue siempre abierto. En móvil y tablet va dentro de un `<details>`, que se pliega sin JavaScript, se abre solo si hay filtros puestos (`open={elegidos > 0}`) y en el resumen dice cuántos hay («Filters · 1 on»), con una flecha que gira al abrir (`group-open:rotate-90`, solo con `motion-safe`).
  - **Por qué dos versiones:** un `<details>` cerrado no se puede abrir solo con CSS en todos los navegadores. La versión que no toca tiene `display: none`, así que no se lee ni se tabula dos veces, y los ids llevan un prefijo para no repetirse.
  - **Comprobaciones:** con Chrome sin ventana, a 360px:
    - Plegado, el panel mide 62px y el título de resultados sube de 1040px a 508px.
    - Se abre con un toque y con Enter desde el teclado (el `summary` mide 44px y tiene foco visible).
    - Al pulsar Pasta vuelve abierto con «· 1 on».
    - En escritorio se ve el panel de siempre y el `<details>` no.
    - Lint, `tsc`, 38 tests y build pasan.
- **Archivos tocados:** `src/components/PanelFiltros.tsx` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:** Ninguno en la app. En la prueba, la IA midió las chapas «visibles» con su tamaño en pantalla y le salían 14 también con el panel cerrado, porque Chrome oculta el contenido de un `<details>` cerrado con `content-visibility` y esa medida no sirve. Se comprobó con el alto del panel y con las capturas.
- **Cambios / rechazos:** Ninguno. Lo propuso la IA al terminar la entrada 7 y yo lo acepté.

---

## 9. Paso 6: not-found.tsx y error.tsx raíz, probados con TheMealDB «caído»
- **Fecha:** 2026-12-12
- **Prompt:**
  > hecho el commit, sigue con el paso 6
- **Qué hizo:**
  - **Documentación primero:** leyó `error.md` de Next 16.5. **`error.tsx` recibe `retry()`**, estable desde la 16.3, que vuelve a pedir los datos al servidor y a pintar el segmento. `reset()` sigue existiendo, pero solo vuelve a pintar sin pedir nada, y no arreglaría un fallo de TheMealDB. También aprendió que, en producción, Next cambia el mensaje de los errores del servidor por uno genérico y deja un `digest` para los logs.
  - **`src/app/error.tsx`** (`'use client'`, obligatorio):
    - «Something burnt in the kitchen», con «Try again» (`retry`) y «Back to the start».
    - El código de error (`digest`), y el mensaje real solo en desarrollo.
    - `console.error` en un efecto y `role="alert"`.
    - Un `<title>` propio, porque un Client Component no puede exportar `metadata` y, si el error viene de `generateMetadata`, la pestaña se quedaba sin título.
  - **`src/app/not-found.tsx`:** «This page isn’t on the menu», con `metadata` (título «Page not found») y enlaces a las recetas y a la portada.
  - **Pruebas en `npm start`:** con la URL buena, con una `MEALDB_URL` que devuelve HTTP 404 y con otra que no responde (`127.0.0.1:9`, como sin red). Con `curl` y Chrome sin ventana:
    - Con TheMealDB caído, el detalle devuelve 500 y la página de error se ve **dentro del layout**: cabecera, tema y navegación siguen.
    - «Try again» vuelve a pedir y, como la URL sigue rota, vuelve a fallar sin romper nada.
    - La portada (estática) sigue funcionando.
    - Las URL inexistentes dan 404 con el 404 propio.
  - **Bug encontrado y arreglado, con test de regresión:** con TheMealDB caído, `/recetas/abc` daba **500 en vez de 404**. El layout de `/recetas` (de la entrada 7) hacía `await pedirCatalogo()` para la frase «791 recipes from 37 cuisines», así que el detalle y su 404 dependían de descargar el catálogo entero. Además, ese `await` hacía inútil el esqueleto de `loading.tsx` en la primera carga.
    - La frase pasa a `ResumenCatalogo` (Server Component async), que el layout pinta dentro de `<Suspense>` (llega por streaming) y que, si el catálogo falla, no pinta nada (`try/catch` con `unstable_rethrow`).
    - Test en `src/components/ResumenCatalogo.test.ts`: se llama al Server Component como función, con `pedirCatalogo` simulado. Con una mutación que quita el `try/catch` sale en rojo; con el arreglo, en verde.
    - Después del arreglo, con TheMealDB caído, `/recetas/abc` da 404; con la API buena, todos los códigos del paso 5 siguen igual (el `<Suspense>` del layout no estropea el 404).
  - **Consecuencia que se explicará en el README:** con TheMealDB caído, el listado responde **200** con la página de error, porque el esqueleto de `loading.tsx` ya ha empezado a enviarse cuando llega el fallo. Es lo mismo que el 404 de la trampa 3. El detalle, que no se envía en streaming, sí da 500.
  - Lint, `tsc`, 40 tests y build pasan.
- **Archivos tocados:** `src/app/error.tsx`, `src/app/not-found.tsx`, `src/components/ResumenCatalogo.tsx` y `src/components/ResumenCatalogo.test.ts` (nuevos), `src/app/recetas/layout.tsx`, `CLAUDE.md` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:**
  - **El layout que esperaba al catálogo (entrada 7)** hacía que, con TheMealDB caído, un slug sin id diera 500 y no 404, cuando el `CLAUDE.md` pide `notFound()` sin preguntar nada a TheMealDB. Lo detectaron las pruebas con `curl` y la `MEALDB_URL` rota, y quedó un test de regresión.
  - Faltaba el título de la pestaña en la página de error del detalle. Lo vio la IA en la prueba con el navegador.
  - En las comprobaciones, las expresiones regulares de la IA sobre el HTML fallaban porque React mete comentarios (`<!-- -->`) entre números y texto. Se comprobó con el navegador.
- **Cambios / rechazos:** Ninguno.

---

## 10. Paso 7: mi API (/api/recetas) con almacén en memoria y todos los códigos de estado
- **Fecha:** 2026-12-12
- **Prompt:**
  > hecho el commit, sigue con el paso 7
- **Qué hizo:**
  - **Documentación primero:** leyó `route.md` y `route-handlers.md` de Next 16. Los Route Handlers no se guardan en caché por defecto (ni el `GET`), un método no exportado da 405 automáticamente y `params` es una `Promise`.
  - **`src/lib/almacen.ts`:**
    - Recetas en `globalThis.__recetas` (no en un array del módulo, porque páginas y Route Handlers se empaquetan por separado).
    - La semilla es la tortilla del `db.json` de la M4/M5, ordenada y con las instrucciones en inglés; la receta corrupta de la demo de Zod no se copió.
    - `listarRecetas`, `buscarReceta`, `crearReceta` (`id` con `crypto.randomUUID()` y `creadaEn` los pone el servidor, las más nuevas primero), `borrarReceta`, `reiniciarAlmacen` (para los tests) y `sinEmail`.
  - **Decisión de privacidad de la IA:** el API nunca devuelve el email. Se guarda, pero si el `GET` lo incluyera, cualquiera podría leer los emails de todos con un `curl`; en la M5 ya era «se guarda, pero nunca se muestra».
  - **`api/recetas/route.ts`:**
    - `GET` → 200 con el array.
    - `POST`: si `request.json()` lanza → 400 `{ error: 'Invalid JSON' }`; si no pasa `esquemaReceta.safeParse` (el **mismo** esquema del formulario) → 400 con `z.flattenError` (`formErrors` y `fieldErrors`); si es correcto → 201 con la receta **limpia de Zod** y la cabecera `Location: /api/recetas/<id>`.
  - **`api/recetas/[id]/route.ts`:** `await params`. `GET` → 200 o 404 `{ error: 'Not found' }`. `DELETE` → 204 con `new Response(null)` (sin cuerpo) o 404.
  - **Tests** en `src/app/api/recetas/route.test.ts` (punto 3 de «Tests», adelantado), 9 casos:
    - El `GET` con la semilla y sin email.
    - Un `POST` válido da 201 con `Location` y la receta aparece en el `GET`.
    - El cliente no puede elegir el `id` ni la fecha.
    - Un `POST` que no pasa Zod da 400 con los campos que fallan y no se guarda.
    - Texto que no es JSON, JSON a medias y cuerpo vacío dan 400 «Invalid JSON».
    - `GET`/`DELETE` de un id inexistente dan 404.
    - `DELETE` da 204 sin cuerpo, y después el `GET` de esa receta da 404.
  - **Prueba con `curl` contra `npm run dev`:**
    - `GET` → 200 con la tortilla y sin email.
    - Un `POST` con espacios, el tiempo como texto y los ingredientes en líneas → 201, `Location` y los datos limpios (`"Gazpacho"`, `15`, array).
    - `GET` de la creada → 200.
    - `POST` inválido → 400 con 8 campos explicados, incluida la regla «A Beef recipe can’t be vegetarian or vegan».
    - `POST` con un cuerpo que no es JSON → 400.
    - `DELETE` → 204, y después `GET` → 404 y `DELETE` → 404.
    - `PUT /api/recetas` y `PATCH /api/recetas/:id` → 405 (de Next).
  - **Mensaje de alérgenos:** en esa prueba el error de `alergenos` salía con el mensaje técnico de Zod («Invalid option: expected one of…»), porque el mensaje propio estaba en el array y no en cada elemento. Se puso también en el `z.enum` y quedó comprobado: «Pick allergens from the list.».
  - `ignoreRestSiblings` en la regla `no-unused-vars` de ESLint, con un comentario, para el patrón `const { email, ...publica } = receta`.
  - Lint, `tsc`, 49 tests y build pasan (`/api/recetas` y `/api/recetas/[id]` son dinámicas).
- **Archivos tocados:** `src/lib/almacen.ts`, `src/app/api/recetas/route.ts`, `src/app/api/recetas/[id]/route.ts` y `src/app/api/recetas/route.test.ts` (nuevos), `src/schemas/receta.ts`, `eslint.config.mjs`, `CLAUDE.md` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:**
  - El mensaje de error de `alergenos` (de la entrada 4) no se aplicaba a los valores desconocidos. Se vio en la respuesta del `curl` con un alérgeno inventado («gluten»).
  - El primer `sinEmail` daba un aviso de ESLint (`'_email' is defined but never used`). Lo detectó `npm run lint`.
- **Cambios / rechazos:** Ninguno.

---

## 11. Paso 8: «My recipes» con React Hook Form, Zod y TanStack Query contra mi API
- **Fecha:** 2026-12-12
- **Prompt:**
  > hecho el commit, sigue con el paso 8
- **Qué hizo:**
  - Instaló `@tanstack/react-query`, `react-hook-form` y `@hookform/resolvers`.
  - **Frontera servidor/cliente:** `mis-recetas/page.tsx` es **Server Component** (título, explicación y un `<details>` nativo «+ Add recipe / ✕ Close form» que pliega el formulario sin JavaScript; en la M5 era un `useState`). `mis-recetas/layout.tsx` (Server) monta `Providers` solo en esa ruta. Las hojas Client son tres:
    - `Providers`: el `QueryClient` con `useState`, para no compartir la caché entre peticiones en el servidor.
    - `FormularioReceta`: React Hook Form con `zodResolver(esquemaReceta)` y `useMutation`.
    - `ListaMisRecetas`: `useQuery(['misRecetas'])` y `useMutation` para borrar.
    - En el build, `/mis-recetas` sale **estática**: las peticiones al API las hace el cliente.
  - **`src/lib/mis-recetas-api.ts`:** `obtenerMisRecetas`, que valida con Zod cada receta que llega, descarta las corruptas y avisa (bonus de la M4); `crearReceta` y `borrarReceta`. `ErrorApi` lleva los errores por campo de un 400.
  - **Formulario** (de la M5, en TypeScript):
    - Toda la validación sale del esquema.
    - Tras crear, `invalidateQueries(['misRecetas'])`, se vacía el formulario y sale un mensaje de éxito.
    - Si el servidor rechazara un campo (400 de Zod), el error se pinta debajo de ese campo con `setError`.
    - El email lleva la ayuda «Never shown to anyone.» y se quitó el botón Cancel, porque ya cierra el `<details>`.
  - **Lista:** las fichas de la M5 con un botón «Delete» (con `aria-label` «Delete <nombre>» para que no haya cinco «Delete» iguales para el lector de pantalla). Pide confirmación con `confirm()`, enseña «Deleting…» en esa ficha y, al terminar, `invalidateQueries`.
  - **`Boton.tsx`** pasado a TypeScript.
  - **Comprobaciones con Chrome sin ventana contra `npm run dev`:**
    - La lista carga (tortilla y Gazpacho, de las pruebas del paso 7).
    - El formulario se abre.
    - Al enviarlo vacío salen 8 errores, el foco va a «Recipe name» y el grupo de radios queda `aria-invalid`.
    - Con datos válidos (nombre con espacios, ingredientes con líneas vacías) sale «✅ “Salmorejo” is now in My recipes.», el formulario se vacía y se ve `POST /api/recetas` y después `GET /api/recetas`; Salmorejo aparece la primera.
    - «Delete Salmorejo» → `confirm()` → `DELETE /api/recetas/<id>` y después `GET`, y desaparece.
    - Sin scroll horizontal a 360px y sin avisos en la consola.
  - Lint, `tsc`, 49 tests y build pasan.
- **Archivos tocados:** `src/lib/mis-recetas-api.ts`, `src/components/Providers.tsx`, `src/components/FormularioReceta.tsx`, `src/components/ListaMisRecetas.tsx`, `src/components/Boton.tsx`, `src/app/mis-recetas/layout.tsx` y `src/app/mis-recetas/page.tsx` (todos nuevos), `package.json`, `package-lock.json`, `CLAUDE.md` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:**
  - **`aria-invalid` en cada radio** (copiado del formulario de la M5): en ARIA un radio suelto no admite `aria-invalid`, que va en el grupo. Lo detectó `npm run lint` (`jsx-a11y/role-supports-aria-props`). Se puso `role="radiogroup"` y `aria-invalid` en los `<fieldset>`.
  - **Botón «✕ Close form» ilegible al pasar el ratón:** el fondo tomate del `hover` del estado cerrado quedaba debajo del texto tomate del estado abierto. Lo vio la IA en la captura móvil en oscuro. Se añadió `group-open:hover` y se comprobaron los colores de los 4 estados en los dos temas.
  - En las pruebas, un selector de la IA (`#lista-titulo ~ ul`) no encontraba las fichas y una espera fallida dejó un Salmorejo de prueba creado. Se corrigió el selector y se borró el sobrante con el API antes de repetir.
- **Cambios / rechazos:** Ninguno.

---

## 12. Paso 9: favoritas, y borrado sin el «localhost:3000 dice» del navegador
- **Fecha:** 2026-12-12
- **Prompts:**
  > hecho el commit, sigue con el paso 9

  (mientras trabajaba, con una captura del aviso de borrar «localhost:3000 dice: Delete “Tortilla de patatas”? This can’t be undone.»)
  > esto se llam alocalhost cambia el nombre a RecipeBox o algo asi, tmb en la url
- **Qué hizo:**
  - **`src/lib/favoritas.ts`:**
    - Un almacén con `useSyncExternalStore` sobre `localStorage`, con la misma clave de la M5 (`recetario:favoritas`).
    - Avisa con un evento propio a los demás componentes de esta pestaña, y con el evento `storage` a las otras pestañas.
    - El «snapshot» es el **texto** guardado, para que React no vuelva a pintar si nada cambia; en el servidor es `null` («todavía no se sabe»).
    - `parsearFavoritas` descarta lo que no sirve (JSON roto, entradas incompletas) y `alternarFavorita` solo guarda lo necesario para pintar la ficha.
  - **`BotonFavorito` (Client):**
    - Estrella superpuesta en la ficha y botón «Favorite» en el detalle; las dos son Server Components que solo le pasan la receta (datos planos).
    - Botón de alternar con `aria-pressed` y **nombre fijo** («Save X to favorites»), con ☆/★ para no depender del color.
    - **Hasta hidratar es invisible** (ocupa su sitio, pero `visibility: hidden`), para no enseñar una ☆ que luego pase a ★. Es la lección del botón del tema (entrada 3).
    - En la ficha va fuera del `<Link>`, porque un botón dentro de un enlace no es HTML válido.
  - **`ListaFavoritas` (Client):** reutiliza `ListaRecetas` y `TarjetaReceta`, que no llevan `'use client'` pero funcionan también en el cliente. Muestra «Loading your favorites…» hasta hidratar, en lugar de un «no tienes favoritas» falso.
  - **`ContadorFavoritas` (Client):** dentro de la pestaña «Favorites» de `Navegacion` (Server), como children de `EnlaceNav`.
  - **`/favoritas`:** página Server estática con el título y la explicación («saved in this browser only»).
  - **Test 4 de «Tests»** en `src/components/BotonFavorito.test.tsx` (React Testing Library + user-event, buscando por rol y nombre):
    - Al pulsar queda `aria-pressed="true"` y se guarda en `localStorage`; al pulsar otra vez se quita.
    - Dos botones de la misma receta (ficha y detalle) se actualizan a la vez.
    - Respeta lo que ya había guardado (de la M5).
    - `parsearFavoritas` con datos rotos.
  - **Borrado sin `confirm()`** (a raíz de mi mensaje): el aviso de `window.confirm()` es del navegador y siempre dice «localhost:3000 dice» (o el dominio), sin que la página lo pueda cambiar. Se sustituyó por una confirmación dentro de la ficha: «Delete this recipe? Yes, delete / Keep it», con `role="group"` y nombre «Delete X?». El foco va a «Keep it», Escape cancela y el foco vuelve a «Delete».
  - **Sobre la URL:** la IA me explicó que `localhost:3000` es solo mi ordenador. En Vercel (paso 11) será `<nombre-del-proyecto>.vercel.app`, y si llamo al proyecto `recipebox`, algo como `recipebox.vercel.app`.
  - **Comprobaciones con Chrome sin ventana contra `npm run dev`:**
    - Sin JavaScript, la estrella está oculta.
    - Al pulsar la primera estrella del listado: `aria-pressed="true"`, guardada y pestaña «★ Favorites (1)».
    - El detalle de esa receta sale marcado («★ Favorite»); quitarla allí actualiza la pestaña.
    - `/favoritas` enseña la ficha y, al quitar la estrella, sale el mensaje vacío.
    - Borrar en «My recipes»: el grupo «Delete Receta de prueba?» con el foco en «Keep it»; Escape devuelve el foco a «Delete»; «Yes, delete» la borra; **ningún diálogo del navegador**.
    - Sin avisos en la consola.
  - Lint, `tsc`, 53 tests y build pasan (`/favoritas` estática).
- **Archivos tocados:** `src/lib/favoritas.ts`, `src/components/BotonFavorito.tsx`, `src/components/BotonFavorito.test.tsx`, `src/components/ListaFavoritas.tsx`, `src/components/ContadorFavoritas.tsx` y `src/app/favoritas/page.tsx` (nuevos), `src/components/TarjetaReceta.tsx`, `src/components/ListaRecetas.tsx`, `src/components/DetalleReceta.tsx`, `src/components/Navegacion.tsx`, `src/components/ListaMisRecetas.tsx`, `vitest.setup.ts`, `CLAUDE.md` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:**
  - **El borrado con `window.confirm()` (entrada 11)** enseñaba «localhost:3000 dice». Lo vi yo al probar la web.
  - **Faltaba la limpieza entre tests de React Testing Library:** sin `globals: true` en Vitest, lo pintado en un test seguía en el siguiente. Lo detectó un test en rojo («Found multiple elements with the role "button"») y se arregló con `afterEach(cleanup)` en `vitest.setup.ts`.
- **Cambios / rechazos:** Pedí quitar el aviso del navegador que decía «localhost». Sobre el nombre de la URL, queda para cuando despliegue en Vercel.

---

## 13. ¿Dicen los apuntes algo de `window`? Revisión de los temas 6 y 7 frente al proyecto
- **Fecha:** 2026-12-12
- **Prompts:**
  > ahora que mencionas el window. el tema 6 o 7 no menciona algo de por seguridad no usar eso?

  > ahi te paso los temas, revisa todo eso antes de seguir, si ves algo que sea relevante mencionar añadelo al claude.md para que al cmpactar el contexto no se pierda

  (con los PDF `06-framework-nextjs.pdf` y `07-testing.pdf`)
- **Qué hizo:**
  - **Primera respuesta, sin los apuntes:** la IA buscó en el repo, no los encontró y me dijo que no podía confirmar qué ponían. Con lo que sí tenía (el `CLAUDE.md`), la regla sobre `window` en Server Components no es por seguridad sino porque `window` no existe en el servidor; la de seguridad es no poner secretos en el cliente. Comprobó con una búsqueda que todo el código que usa `window`, `localStorage` o `document` está en Client Components, efectos o eventos. Sobre `window.confirm()`, dijo que no es inseguro (el «localhost:3000 dice» es una protección del navegador) y que, si lo que yo recordaba venía de la U7, quizá fuera que jsdom no lo implementa; avisó de que eso no podía confirmarlo.
  - **Con los PDF**, confirmó que la U6 (§5 y §13) dice exactamente eso: «No accedas a `window` o `localStorage` en Server Components. No existen en el servidor». No habla de `window.confirm`.
  - **Comparó los apuntes con el proyecto** y añadió al `CLAUDE.md` una sección «Apuntes U6 y U7 frente al proyecto»:
    - Diferencias por versión: apuntes de Next 16.2 y proyecto en 16.5.1, `reset` frente a `retry` y `NextResponse` frente a `Response`.
    - Decisiones a justificar: `next/font` está «fuera del alcance» de la unidad pero no prohibido; Route Handler en vez de Server Action porque lo pide el enunciado; `ListaFavoritas` (Client) importa componentes sin directiva.
    - La estrategia de render de cada ruta para el README.
    - Lo de la U7 que ya se cumple, la limpieza de RTL que en los apuntes es automática pero aquí no lo era sin `globals`, y la regresión de `ResumenCatalogo` escrita después del arreglo.
    - Lo pendiente para el paso 12: cobertura con `@vitest/coverage-v8` y test de `FormularioReceta` con el `fetch` simulado y `wrapper` de TanStack Query. La CI con GitHub Actions no se hace porque iría fuera de `M6/`.
- **Archivos tocados:** `CLAUDE.md` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:** Ninguno nuevo. Al comparar con los apuntes salieron dos cosas que hay que contar con honestidad en el README, aunque no son errores de código: `next/font` está fuera del temario, y el test de regresión de `ResumenCatalogo` se escribió después del arreglo (la liturgia de la U7 pide escribirlo antes).
- **Cambios / rechazos:** Ninguno.

---

## 14. Paso 10: revisión de la frontera servidor/cliente
- **Fecha:** 2026-12-12
- **Prompt:**
  > hecho el commit, sigue con el paso 10
- **Qué hizo:**
  - **Inventario:** buscó todos los `'use client'`. Son 9: `BotonTema`, `EnlaceNav`, `BotonFavorito`, `ListaFavoritas`, `ContadorFavoritas`, `FormularioReceta`, `ListaMisRecetas`, `Providers` y `error.tsx`.
  - **Que no falte ni sobre ninguno:** cruzó esa lista con todos los usos de hooks y eventos (`useState`, `useEffect`, `usePathname`, `useQuery`, `useForm`, `onClick`…). Los únicos archivos sin directiva donde aparecen (`Buscador`, `TarjetaReceta`, `DetalleReceta`, `Boton`, `mis-recetas/page.tsx`, `mealdb.ts`) solo los nombran en comentarios. `favoritas.ts` es un módulo de hooks que solo importan Client Components.
  - **Por qué es necesario cada uno:**
    - `BotonTema`: `localStorage`, `<html>` y `onClick`.
    - `EnlaceNav`: `usePathname`; un layout no conoce la ruta actual.
    - `BotonFavorito`: `localStorage` y `onClick`.
    - `ListaFavoritas` y `ContadorFavoritas`: `localStorage`.
    - `FormularioReceta`: React Hook Form.
    - `ListaMisRecetas`: TanStack Query y la confirmación de borrar.
    - `Providers`: contexto de React.
    - `error.tsx`: lo exige Next.
    - Todos son **hojas**: las barras, fichas, detalle y páginas que los contienen siguen siendo Server Components.
  - **La frontera de datos:** de Server a Client solo cruzan datos planos (la receta a `BotonFavorito`, `href` a `EnlaceNav`) y children ya pintados (las páginas dentro de `Providers`, el contador dentro de `EnlaceNav`); nunca funciones.
  - **Prueba en producción** (`npm run build` + `npm start`), descargando los scripts de cada página y buscando huellas de cada librería:
    - TanStack Query, React Hook Form y Zod **solo** en `/mis-recetas` (~770 KB frente a ~570 KB del resto, sin comprimir).
    - `mealdb.ts`, la URL de TheMealDB, `almacen.ts` y `filtros.ts` en **ninguna** página.
    - El módulo de favoritas en todas, por el contador de la pestaña.
  - Actualizó la lista de Client Components del `CLAUDE.md` con el resultado.
- **Archivos tocados:** `CLAUDE.md` y `PROMPTS.md` (no hizo falta cambiar código).
- **Errores de la IA y cómo se detectaron:** En la prueba de los scripts, la primera huella de React Hook Form (`useForm|register(`) era demasiado genérica y salía en todas las páginas, porque `register(` también aparece en el propio React. Se repitió con cadenas exclusivas de React Hook Form y quedó claro que solo está en `/mis-recetas`.
- **Cambios / rechazos:** Ninguno.

---

## 15. Paso 11: despliegue en Vercel (guía)
- **Fecha:** 2026-12-12
- **Prompt:**
  > hecho el commit, sigue con el paso 11
- **Qué hizo:**
  - Comprobó que la rama `M6` está publicada y al día en GitHub (`origin/M6` en el último commit) y que el único `.env` versionado es `.env.example`.
  - **Me dio la guía paso a paso** para hacerlo yo en vercel.com:
    1. Importar `WEB_utad` con el nombre de proyecto `recipebox`, Framework Next.js, **Root Directory = `M6`** y la variable **`MEALDB_URL`**.
    2. Avisó de que el primer despliegue puede fallar porque Vercel usa la rama por defecto (`main`), donde no existe la carpeta `M6`.
    3. Cambiar la rama de producción a **`M6`** (Settings → Environments → Production → Branch Tracking, o Settings → Git en versiones anteriores del panel).
    4. Volver a desplegar desde `M6` y pasarle la URL de producción para comprobarla.
  - **Despliegue hecho por mí.** Prompts posteriores:
    > Ya está desplegado en Vercel: https://recipebox-weld.vercel.app (rama de producción M6, Root Directory M6, MEALDB_URL configurada). Ponla al principio del README y sigue con lo que tenías pensado de comprobar en producción. tengo q hacer algo ahora con vercel o ya se queda ahi subido para siempre?

    > sigue currando
  - **Comprobaciones en producción con `curl`:**
    - Páginas 200; `/recetas/52772-loquesea` y `/recetas/52772` → 308; `/recetas/99999999-no-existe` y `/recetas/abc` → **404 de verdad** (con el título «Recipe not found»).
    - `/recetas/aleatoria` → 307 y una URL inexistente → 404.
    - La portada se sirve desde la CDN (`X-Vercel-Cache: HIT`, porque es estática) y el catálogo de 791 recetas se carga.
    - API: `POST` válido → 201 con `Location` y los datos limpios (sin email); inválido → 400; sin JSON → 400; `PUT` → 405; `DELETE` → 204 y después 404.
  - **Limitación de memoria de Vercel, demostrada:**
    - En una primera prueba no se notó: las 20 lecturas encontraron la receta, porque contestaba siempre la misma instancia.
    - En la segunda, una receta creada con `POST` (201, a las 23:11:21) dio **404 diez veces seguidas** a los pocos segundos, y la lista solo tenía la semilla.
    - Se escribió con esos datos la sección «Limitaciones» del README.
  - **Recorrido con Chrome sin ventana por la web desplegada:** el tema cambia, los filtros Pasta + Vegetarian dan 12 recetas con 6 carnes apagadas, la favorita se guarda («★ Favorites (1)»), «My recipes» carga desde el API y no hay avisos en la consola.
  - **README:** la URL de producción arriba del todo y la sección «Limitaciones» completa.
  - **Respuesta a mi pregunta:** el despliegue se queda publicado, sin hacer nada más. Cada push a `M6` vuelve a desplegar solo, y el plan gratuito (Hobby) no caduca. Solo hay que no borrar el proyecto de Vercel.
- **Archivos tocados:** `README.md`, `CLAUDE.md` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:** Una comprobación de la IA en PowerShell mostró la lista vacía; era un detalle de PowerShell 5 con `ConvertFrom-Json` (pasa el array como un solo objeto), no un fallo del API. Se repitió de otra forma y salió bien.
- **Cambios / rechazos:** Ninguno. El despliegue en vercel.com lo hice yo.

---

## 16. Paso 12: tests que faltaban y cobertura
- **Fecha:** 2026-12-12
- **Prompt:**
  > hecho el commit, sigue con el paso 12
- **Qué hizo:**
  - **Punto de partida:** había 53 tests en 8 archivos (los 4 puntos de «Tests» del `CLAUDE.md` ya estaban). Faltaba lo anotado al revisar los apuntes: el test del formulario y la cobertura.
  - **`FormularioReceta.test.tsx`** (ejercicio 9 de la U7): `wrapper` con un `QueryClient` nuevo por test y `retry: false`; campos por etiqueta (`getByLabelText`), radios y casillas por rol, `user-event`, y `fetch` simulado con `vi.stubGlobal` y `vi.unstubAllGlobals()` en `afterEach`. Tres casos:
    - Enviar vacío → errores con `findByText`, `aria-invalid`, el foco en el primer campo y **ningún** `fetch`.
    - Datos válidos → un único `POST /api/recetas` con los datos **ya limpios por Zod** (nombre recortado, números, ingredientes en array sin la línea vacía), el mensaje de éxito y el formulario vaciado.
    - 400 de Zod del servidor → el error aparece debajo del campo `nombre`.
  - **Cobertura:** instaló `@vitest/coverage-v8`, configuró `coverage` en `vitest.config.mts` y añadió el script `npm run test:coverage`. Primera medida: 58 % de líneas. La usó para **buscar agujeros que importan**, no para subir la cifra:
    - Las páginas de `app/` son Server Components `async`, que React Testing Library no pinta, y ya estaban comprobadas con `curl` y el navegador.
    - Los componentes que solo pintan no merecen test.
    - Faltaban tres comportamientos reales, y se escribieron sus tests:
      - `mis-recetas-api.test.ts`: descarta y cuenta las recetas que no cumplen el esquema (una como la corrupta del `db.json` de la M4); error si el API no devuelve una lista; sin red, el error lleva el original en `cause`; un 400 llega como `ErrorApi` con los campos.
      - `mealdb.test.ts`: `pedirCatalogo` pide las 36 iniciales, aguanta las que no tienen recetas, quita repetidas y ordena; y sin `MEALDB_URL` avisa sin hacer la petición.
      - `ListaMisRecetas.test.tsx`, con un «servidor» falso en memoria: la confirmación de borrar (foco en «Keep it», Escape cancela sin `DELETE` y devuelve el foco) y «Yes, delete» manda el `DELETE` y la receta desaparece al volver a pedir la lista.
  - **Mutaciones:** cada test nuevo se puso en rojo rompiendo a propósito el código que protege (no colocar los errores del servidor con `setError`, aceptar recetas sin validar, no ordenar el catálogo) y después se restauró. `git diff` confirmó que no quedó rastro.
  - **Resultado:** 64 tests en 11 archivos en verde; cobertura del 72 % en total y del 92 % en `lib/`. Lint, `tsc` y build pasan.
- **Archivos tocados:** `src/components/FormularioReceta.test.tsx`, `src/components/ListaMisRecetas.test.tsx` y `src/lib/mis-recetas-api.test.ts` (nuevos), `src/lib/mealdb.test.ts`, `vitest.config.mts`, `package.json`, `package-lock.json`, `CLAUDE.md` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:** Ninguno en este paso. Todos los tests nuevos pasaron a la primera, y por eso se comprobó con mutaciones que de verdad pueden fallar.
- **Cambios / rechazos:** Ninguno.

---

## 17. ¿Por qué no llega al 100 %? Diagnóstico y cobertura total
- **Fecha:** 2026-12-12
- **Prompts:**
  > porque no ha subido hasta el 100%, vamos a vre un plan para atajarlo

  (respuesta a la pregunta de la IA sobre cómo atacarlo: «100 % de la lógica»)

  > vale, pues vamos con la logica, pero quiero q antes de no hacer nada analizes porque ha fallado y diguas las posibles solucione

  > vale, hacer los tres es factible? si no es factible explica porque en el readmi y haz el resto
- **Qué hizo:**
  - **Primero me avisó de lo que dice la U7:** perseguir el 100 % produce tests huecos; se evalúa qué casos se eligen y por qué. Me dio tres opciones (100 % real probando también las páginas, 100 % de la lógica midiendo solo eso, o dejarlo en 72 % y explicarlo) y elegí la de la lógica.
  - **Diagnóstico línea a línea, en modo plan y sin tocar nada:** tres causas, cada una con sus soluciones.
    1. Se medía código que no es lógica: las páginas de `app/` (Server Components) y componentes que solo pintan.
    2. Había componentes con lógica sin ningún test: `BotonTema`, `EnlaceNav`, `PanelFiltros`, `ListaFavoritas`, `ContadorFavoritas`, `Buscador` y `error.tsx`.
    3. Faltaban casos concretos: `pedirReceta`, JSON roto, `localStorage` bloqueado, la regla «Beef no puede ser vegetariana», el `GET` de una receta que sí existe, «Clear form»…
  - **Al preguntarle si las tres eran factibles**, respondió que sí: las páginas `async` se pueden llamar como funciones, como ya se hacía con `ResumenCatalogo`. Lo hizo todo y no hizo falta excluir nada ni justificar nada en el README.
  - **Comprobación previa:** `next/link` funciona en jsdom sin el router de Next (probado con `PanelFiltros`).
  - **Causa 3:** se ampliaron 9 archivos de test y se creó `tema.test.ts`, que ejecuta de verdad el texto del script anti-parpadeo y comprueba que pone el mismo tema que `leerTemaPreferido`.
  - **Causa 2:** nuevos `BotonTema`, `EnlaceNav` (con `usePathname` simulado), `PanelFiltros`, `Buscador` (`toHaveFormValues`), `ListaFavoritas` (con contador, ficha y el HTML del servidor con «Loading…») y `error.tsx` (`retry`, `digest`, `<title>`, mensaje solo en desarrollo).
  - **Causa 1:** tests de las páginas.
    - El listado: filtros combinados, mensajes vacíos, «Show more» y `generateMetadata`.
    - El detalle: render, 308, 404 sin pedir nada a TheMealDB y metadatos.
    - La aleatoria: 307 y error.
    - El layout raíz, con `renderToStaticMarkup` y `next/font` simulado.
    - Portada, 404, `loading`, layout de `/recetas`, `/favoritas` y `/mis-recetas` con su layout.
  - **Últimas 6 ramas:** el buscador conservando la dieta, el filtro Vegan, un fallo de red al guardar, las reglas entre campos visibles en el formulario, «Updating…» al volver a pedir la lista y el aviso en singular.
  - **Umbral al 100 %** en `vitest.config.mts`.
  - **Mutaciones:** cuatro a la vez, y cada una la cazó su test. `git status` confirma que el código de la app no cambió.
  - **Resultado:** **147 tests en 23 archivos y 100 % en sentencias, ramas, funciones y líneas de todo `src/`.** Lint, `tsc` y build pasan.
- **Archivos tocados:** `vitest.config.mts`; tests ampliados (`mealdb`, `mis-recetas-api`, `filtros`, `mealdb-transformar`, `receta`, `route`, `BotonFavorito`, `FormularioReceta`, `ListaMisRecetas`); tests nuevos (`tema`, `BotonTema`, `EnlaceNav`, `PanelFiltros`, `Buscador`, `ListaFavoritas`, `app/error`, `app/layout`, `app/paginas-estaticas`, `(listado)/page`, `[slug]/page`, `aleatoria/page`); `CLAUDE.md` y `PROMPTS.md`. Ningún archivo de la app.
- **Errores de la IA y cómo se detectaron:**
  - **Una aserción hueca:** «sin foto no hay imagen» buscaba `getByRole('img')`, pero una `<img alt="">` tiene el rol `presentation`, así que habría pasado igual con foto. Lo vio la IA cuando su test hermano falló al no encontrar la imagen, y se cambió por buscar la etiqueta `<img>`.
  - **Un error de tipos en un test (`never[]`) que rompía `next build`**, porque el build comprueba los tipos también de los tests: habría roto el despliegue en Vercel. Lo detectó `tsc` antes del commit.
  - **Tres fallos de los propios tests mientras se escribían:** `getByText` con el texto partido por el contador, una expresión regular que dependía del orden de los atributos del HTML, y jest-dom con elementos de un documento creado con `DOMParser`. Se vieron en rojo y se corrigieron.
  - **La suite tarda ~19 s**, por encima de los 15 s que la IA se había puesto como objetivo en el plan; sobre todo por los tests del formulario, que escriben tecla a tecla.
- **Cambios / rechazos:** Elegí «100 % de la lógica» y después pedí intentar las tres causas si era factible; lo fue.

---

## 18. Paso 13: README completo y revisión final
- **Fecha:** 2026-12-13
- **Prompt:**
  > hecho el commit, sigue con el paso 13

  (respuesta a la pregunta de la IA sobre qué episodio usar como Autopsia: «Cómo combinan los filtros»)
- **Qué hizo:**
  - **Me preguntó qué episodio quería como Autopsia**, porque la defensa contrasta lo que diga con el README. Elegí el diseño de los filtros.
  - **Escribió el README completo**, sin copiar el de la M5. Lleva:
    - La URL de producción y una tabla de lo que cambia respecto a la M4 y la M5.
    - Cómo arrancar, las rutas (fichero y tipo de render), los layouts anidados, el grupo `(listado)` y el slug, y la estructura.
    - Servidor y cliente: la tabla de los 9 `'use client'`, lo que se queda en el servidor y la prueba del JavaScript por página.
    - Mi API, con la tabla de métodos y códigos y por qué Route Handler y no Server Action.
    - Data fetching: la caché de cada petición, por qué el catálogo completo, los errores y 404, la trampa del `loading.tsx` y `retry` frente a `reset`.
    - Tests: el inventario con qué bug cazaría cada uno, las mutaciones y las dos regresiones, contando con honestidad que la segunda se escribió después del arreglo.
    - Limitaciones medidas en Vercel.
    - **Uso de IA**: qué instrucciones le di, una tabla con los errores reales de la IA y cómo se detectó cada uno (los que vi yo en el navegador, en primer lugar), qué decidí yo y qué decisiones de la IA acepté.
    - **Autopsia**: cómo se combinan los filtros, con lo que pasó, lo que descubrió la IA, lo que decidí, la alternativa descartada y lo que aprendí.
    - Todo lo de Uso de IA y Autopsia está sacado de este registro.
  - **Revisión final:**
    - `npm run lint` limpio, `tsc` sin errores, `npm run test:coverage` con 147 tests y 100 % en las cuatro métricas, y `npm run build` correcto.
    - En `npm start`: `/` 200, `/recetas` 200, detalle 200, slug equivocado 308, receta inexistente y `/recetas/abc` 404, aleatoria 307, URL inexistente 404 y API 200.
    - En git no hay nada prohibido (`node_modules`, `.next`, `.env.local`, `coverage`, `next-env.d.ts`) y hay 13 commits en la rama `M6`.
- **Archivos tocados:** `README.md`, `CLAUDE.md` y `PROMPTS.md`.
- **Errores de la IA y cómo se detectaron:** Ninguno en este paso.
- **Cambios / rechazos:** Elegí la Autopsia (los filtros).

---

## 19. «¿Por qué al abrir la página no empiezo en la portada?»
- **Fecha:** 2026-12-13
- **Prompt:**
  > antes de hacer el comit, porque al abrir la pagina no empiezo en la portada?

  (respuesta a la pregunta de la IA: la barra de direcciones muestra otra URL, por ejemplo `/recetas`)
- **Qué hizo:**
  - Antes de suponer nada, comprobó que la app no redirige desde `/`. Con `curl`, `/` responde 200 sin redirección en local y en Vercel, y el HTML es el de la portada. `next.config.ts` no tiene redirecciones, y en el código solo redirigen el slug equivocado (308) y «Surprise me» (307).
  - Me preguntó qué veía exactamente. Como la barra mostraba otra URL, concluyó que es el **autocompletado del navegador**, que completa la dirección con la página más visitada de ese sitio, o la restauración de pestañas.
  - Me explicó cómo comprobarlo (una ventana de incógnito entra directamente en la portada) y cómo quitar la sugerencia (Mayús+Supr sobre ella en Chrome).
- **Archivos tocados:** `PROMPTS.md` (no hizo falta cambiar código).
- **Errores de la IA y cómo se detectaron:** Ninguno.
- **Cambios / rechazos:** Ninguno.

---

<!-- Claude Code: deja la lista de candidatos para la Autopsia siempre al final. -->

## Candidatos para la Autopsia
- **Revisar las opciones de `create-next-app` antes de ejecutarlo (entrada 1).** Pedí ver las opciones antes de crear el proyecto. La alternativa descartada era dejar que `create-next-app` usara sus valores recomendados o preguntara por su cuenta. La descarté porque, según los apuntes, Cache Components hace que la app funcione en `dev` pero falle en `build` (trampa 1). Al pedir la lista quedó explícito `--no-cache-components` y después se comprobó en `next.config.ts`.
- **El botón del tema que volvía al estado inicial (entrada 3).** La IA dio por aceptable que el botón mostrara el texto del tema claro hasta que React hidratara. Yo vi en el navegador que, en oscuro, el botón cambiaba al recargar y al cambiar de pestaña. La IA lo había hecho con `useSyncExternalStore` y un valor fijo «claro» para el servidor; la alternativa descartada era dejarlo así porque «solo dura un instante». La solución fue pintar las dos etiquetas y que el CSS (`dark:`) enseñe la correcta, porque el `data-tema` ya está puesto antes de pintar. Enseña la frontera servidor/cliente: el servidor no conoce `localStorage`, así que lo que dependa de él no puede estar en el HTML del servidor salvo que lo resuelva el CSS o un script antes de pintar. Además, le pedí que el botón muestre el modo que tengo puesto y no el siguiente.
- **Cómo se combinan los filtros (entrada 7).** Probando la web vi que solo podía filtrar por una categoría. La IA comprobó que en TheMealDB cada receta tiene una sola categoría y me propuso descargar el catálogo completo y exigir **todos** los ingredientes elegidos («pasta Y cerdo» = 3 recetas). Lo cambié: dentro de Ingredients quiero que **sumen** («pasta O cerdo»), porque al elegir dos ingredientes busco ideas de cualquiera de los dos. Entre grupos sí se combinan (pasta + vegetariano). Además, al elegir una dieta las carnes quedan apagadas en lugar de desaparecer. La alternativa descartada era la opción simple por categoría, que no permitía combinar dieta con ingrediente ni con tipo de comida.
- **El build roto por un `try/catch` (entrada 6).** El `pedirJSON` del paso 4 capturaba cualquier error del `fetch`, incluida la señal interna con la que Next marca una ruta como dinámica, y `npm run build` fallaba. Primero se escribió el test que lo reproducía (en rojo) y después se arregló con `unstable_rethrow` (verde). Es el test de regresión del proyecto.
- **El 100 % de cobertura (entrada 17).** Pregunté por qué no llegaba al 100 %. La IA me advirtió, con la U7 delante, de que perseguir la cifra produce tests huecos. Antes de hacer nada le pedí que analizara por qué fallaba y qué soluciones había, y luego que intentara las tres causas si era factible. Se llegó al 100 % sin excluir nada, pero con dos garantías para que no fuera un número vacío: cada test tenía que proteger un comportamiento, y se comprobó con mutaciones que fallaban si se rompía el código. Por el camino apareció justo el peligro del que avisa la U7: una aserción hueca («no hay imagen» buscando un rol que esa imagen nunca tiene) que pasaba siempre. La alternativa descartada era quitar código de la medición para llegar al 100 % solo en apariencia.
