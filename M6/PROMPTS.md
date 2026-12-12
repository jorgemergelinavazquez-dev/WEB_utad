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

<!-- Claude Code: deja la lista de candidatos para la Autopsia siempre al final. -->

## Candidatos para la Autopsia
- **Revisar las opciones de `create-next-app` antes de ejecutarlo (entrada 1).** Pedí ver las opciones antes de crear el proyecto. La alternativa descartada era dejar que `create-next-app` usara sus valores recomendados o preguntara por su cuenta. La descarté porque, según los apuntes, Cache Components hace que la app funcione en `dev` pero falle en `build` (trampa 1). Al pedir la lista quedó explícito `--no-cache-components` y después se comprobó en `next.config.ts`.
- **El botón del tema que volvía al estado inicial (entrada 3).** La IA dio por aceptable que el botón mostrara el texto del tema claro hasta que React hidratara. Yo vi en el navegador que, en oscuro, el botón cambiaba al recargar y al cambiar de pestaña. La IA lo había hecho con `useSyncExternalStore` y un valor fijo «claro» para el servidor; la alternativa descartada era dejarlo así porque «solo dura un instante». La solución fue pintar las dos etiquetas y que el CSS (`dark:`) enseñe la correcta, porque el `data-tema` ya está puesto antes de pintar. Enseña la frontera servidor/cliente: el servidor no conoce `localStorage`, así que lo que dependa de él no puede estar en el HTML del servidor salvo que lo resuelva el CSS o un script antes de pintar. Además, le pedí que el botón muestre el modo que tengo puesto y no el siguiente.
