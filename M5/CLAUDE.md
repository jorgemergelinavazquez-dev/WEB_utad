# CLAUDE.md — M5 · Pixel Perfect (Tailwind CSS v4)

## Quién soy y qué es esto

* Soy Jorge Mergelina, estudiante de 3º en U-tad. Esto es una entrega de la asignatura **Programación Web 1** (Unidad 5: Tailwind CSS), misión **M5 · Pixel Perfect** («Utility-first o nada»).
* En esta asignatura el profesor pide programar con IA: no se espera código escrito a mano, pero sí que yo lo entienda y lo pueda defender. Cuando hagas algo que no sea obvio, explícamelo en dos o tres frases.
* Háblame en español.

## De qué va la M5 (decidido)

**Coger mi Recipe Box de la M4 y volver a maquetarla entera con Tailwind CSS v4.** La app hace lo mismo que en la M4; lo que cambia es cómo está maquetada:

* Fuera el CSS propio (`src/App.css` y casi todo `src/index.css`): todo el estilo pasa a utilidades de Tailwind en `className`.
* Sistema de diseño propio en `@theme` (colores, fuentes, radios, sombras).
* Responsive mobile-first real, modo oscuro con `dark:` y una dirección visual con personalidad.
* Como el enunciado habla de «landing page», la app tiene que abrir con una **portada (hero)** que presente la Recipe Box (titular, frase, buscador y «Surprise me» como llamada a la acción) antes de los resultados. No es una web aparte: es la cabecera de la propia app, rediseñada.
* **No se pierde ninguna funcionalidad de la M4**: búsqueda, receta aleatoria, filtro por categoría, detalle en modal, favoritas, «Share your recipe» (React Hook Form + Zod), «My recipes» (json-server + TanStack Query) y tema claro/oscuro.

Enunciado literal: «Maqueta una landing page real (de un producto inventado o de tu proyecto) con Tailwind CSS v4: responsive de móvil a escritorio, modo oscuro y un sistema de diseño coherente con @theme.»

Objetivos:

* Configuración CSS-first de Tailwind v4 (`@import` + `@theme`, **sin `tailwind.config.js`**).
* Diseño mobile-first con breakpoints bien elegidos.
* Flexbox y Grid usados donde corresponde.
* Modo oscuro con `dark:` y tokens personalizados.

### Rúbrica (100 pts + bonus)

|Bloque|Qué se evalúa|Pts|
|-|-|-|
|Responsive|Mobile-first real: se ve bien en **360px, 768px y 1280px**|20|
|Sistema de diseño|Tokens propios en `@theme`, espaciado y color consistentes|15|
|Flexbox y Grid|Elección correcta de flex/grid, sin hacks de posicionamiento|15|
|Modo oscuro|`dark:` aplicado con criterio, contraste correcto en ambos temas|10|
|Dirección visual|La página tiene personalidad, no parece una plantilla|10|
|Checks automáticos|README, declaración de IA, repo limpio, commits, tecnología, estructura|30|
|**Bonus**|Animación de entrada con `@keyframes` registrada como utilidad en `@theme`|extra|

## El repositorio

* Repo `WEB\\\_utad` (GitHub: jorgemergelinavazquez-dev/WEB\_utad). Una carpeta y una rama por misión: M1, M2, M3, M4, M5 + carpeta `Ejercicios`.
* Ruta local: `C:\\\\001Jorge\\\\U-tad\\\\3º AÑO\\\\WEB\\\\WEB\\\_utad\\\\M5`
* **Trabajo solo dentro de `M5/`, en la rama `M5`** (creada a partir de `M4`). La carpeta `M4/` se usa solo para **leer y copiar**; no se toca nunca, igual que las demás.
* Uso GitHub Desktop para commits y push. Tú propones el mensaje de commit al acabar cada paso; yo lo hago.
* En la raíz del repo hay un `.gitignore` que filtra `node\\\_modules/`, `dist/`, `.next/`, `next-env.d.ts`, `.env\\\*` (menos `.env.example`), `.claude/` y `Claude outputs/`. No lo quites: sin él GitHub Desktop enseña más de 170.000 archivos de los ejercicios.

## Punto de partida

* Ahora mismo `M5/` tiene un **proyecto base vacío** de Tailwind que se creó antes de decidir la misión: `package.json` y `package-lock.json` (Vite 8 + React 19 + Tailwind 4.3.5 + oxlint), `.oxlintrc.json`, `vite.config.js` con `tailwindcss()`, `index.html`, `src/` con una pantalla de prueba, `README.md` en borrador y `PROMPTS.md`.
* El paso 1 del plan sustituye ese proyecto base por una copia de la M4 y le añade Tailwind. **Se conservan de la base actual:** este `CLAUDE.md`, `PROMPTS.md`, `README.md` (borrador de la M5) y `public/favicon.svg` si la M4 no trae otro.
* Linter: se queda el **ESLint de la M4** (`eslint.config.js`). Se borran `oxlint` y `.oxlintrc.json`. Ojo: el lint de la M4 exige `cause` al relanzar un error capturado (regla `preserve-caught-error`).

## La app (heredada de la M4)

* Recipe Box: buscador de recetas con la API de TheMealDB (solo lectura), en React 19 + Vite, en JavaScript (no TypeScript).
* La interfaz está en inglés a propósito (TheMealDB solo tiene recetas en inglés). Código, comentarios y README en español.
* Archivos: `src/App.jsx`, `src/main.jsx` (con `QueryClientProvider`), `src/estilos.js` (nuevo en la M5: grupos de clases repetidos), `src/components/` (nuevos en la M5: `Boton`, `Estado`; de la M4: `BotonTema`, `Buscador`, `DetalleReceta`, `FiltroCategoria`, `FormularioReceta`, `ListaMisRecetas`, `ListaRecetas`, `MisRecetas`, `Pestanas`, `TarjetaReceta`), `src/hooks/useLocalStorage.js`, `src/schemas/` (`receta.js`, `opciones.js`), `src/services/` (`http.js`, `mealdb.js`, `misRecetas.js`), `db.json`, `.env.example`.
* Arranque: `npm run api` (json-server, puerto 3001) + `npm run dev`. `.env` se crea copiando `.env.example` (no se sube).
* Tema en la M4: `useLocalStorage('recetario:tema', …)` guarda `"oscuro"`/`"claro"` **en JSON** (con comillas) y `App.jsx` lo pone como `data-tema` en `<html>`.

## Stack de la M5

* Lo de la M4 + Tailwind CSS **4.3.5** con `@tailwindcss/vite` (`npm install tailwindcss @tailwindcss/vite`; en `vite.config.js`: `plugins: \\\[react(), tailwindcss()]`).
* `src/index.css` empieza con `@import "tailwindcss";`. Ahí van también `@custom-variant dark` y `@theme`. Nada más de CSS propio salvo lo imprescindible (p. ej. `@font-face`, `@keyframes`).
* **Modo oscuro aprovechando lo que ya hay:** `@custom-variant dark (\\\&:where(\\\[data-tema=oscuro], \\\[data-tema=oscuro] \\\*));`. Así `BotonTema`, `useLocalStorage` y el `data-tema` de la M4 siguen sirviendo tal cual.
* **Sin parpadeo:** script pequeño en `index.html` que, antes de pintar, lea `localStorage.getItem('recetario:tema')`, haga `JSON.parse` y ponga `document.documentElement.dataset.tema`; si no hay nada guardado, que use `prefers-color-scheme`. (El script que hay ahora en la base usa otra clave y otros valores: hay que adaptarlo.)
* Opcionales del tema: `clsx` + `tailwind-merge` (helper `cn()`) para clases que dependen de props/estado (pestaña activa, favorita, errores del formulario); `prettier` + `prettier-plugin-tailwindcss`.

## Tailwind v4: reglas que hay que cumplir (mucho material de internet es de la v3)

* **Nunca** crear `tailwind.config.js`, ni `postcss.config.js`, ni usar `@tailwind base; @tailwind components; @tailwind utilities;`. Todo es `@import "tailwindcss";` + `@theme`.
* Nombres que cambiaron de la v3 a la v4 (usar los de la v4):

  * `shadow-sm` (v3) → `shadow-xs`; `shadow` (v3) → `shadow-sm`. Igual con `rounded` (`rounded-sm` v3 → `rounded-xs`; `rounded` v3 → `rounded-sm`) y con `blur`.
  * `ring` (v3, 3px) → `ring-3`; el `ring` de la v4 es de 1px.
  * `outline-none` (v3) → `outline-hidden`.
  * Degradados: `bg-linear-to-r` (no `bg-gradient-to-r`).
  * Los botones ya no traen `cursor: pointer`: añadir `cursor-pointer`.
  * `container` ya no admite `center`/`padding` por configuración; si hace falta, `@utility container`.
* La escala de espaciado sale de `--spacing` (0.25rem por defecto). Para valores especiales, tokens con nombre (`--spacing-gutter` → `p-gutter`).
* Breakpoints propios **en `rem`** (`--breakpoint-3xl: 120rem`), nunca en px.
* `--font-\\\*` solo nombra la fuente: hay que cargarla de verdad (`<link>` de Google Fonts, `@font-face` o `@fontsource`).
* Valores arbitrarios `\\\[...]` solo como excepción. Si un valor se repite, se convierte en token de `@theme`.
* `@apply` con moderación; en React se reutiliza con **componentes**. Para utilidades propias, `@utility`.
* Si uso `tailwind-merge` con radios o sombras propios (`rounded-card`, `shadow-panel`), registrarlos con `extendTailwindMerge`.

## Cómo quiere el tema que se haga (sigue esto)

**Sistema de diseño (`@theme`)**

* Partir de los colores y fuentes que ya usa `App.css` de la M4 (variables de color de cada tema) y convertirlos en tokens: marca, acento, fondo/superficie, texto, borde; `--font-display` y `--font-body`; radios y sombras.
* Usar los tokens en toda la app; nada de colores sueltos de la paleta por defecto mezclados sin criterio.
* Documentar en el README qué tonos valen para texto (contraste comprobado en los dos temas).

**Responsive (mobile-first)**

* Primero móvil (sin prefijo) y luego `sm:`, `md:`, `lg:`, `xl:`. `md:` es «desde 768px hacia arriba», no «solo en tablet».
* Comprobar siempre en **360px, 768px y 1280px**. Nada de scroll horizontal en 360px.
* Rejilla de recetas: 1 columna en móvil y más columnas al crecer. Modal de detalle que quepa en móvil. Formulario en una columna en móvil y en dos desde `md:` donde tenga sentido.

**Flexbox y Grid**

* Flex para una dimensión (cabecera, buscador + botones, pestañas, filas de ingredientes). Grid para dos dimensiones (rejilla de tarjetas, campos del formulario, «My recipes»).
* Sin hacks: nada de `absolute` para maquetar (salvo el modal y elementos superpuestos de verdad), márgenes negativos ni anchos fijos en px.

**Modo oscuro**

* Cada utilidad de color con su pareja `dark:`. Pensar los dos temas desde el principio.

**Accesibilidad visual (sección 12 del tema)**

* Contraste WCAG AA: 4.5:1 texto normal, 3:1 texto grande y componentes. **En claro y en oscuro.**
* No comunicar solo con color (pestaña activa, favorita, errores del formulario: también con icono o texto).
* Foco visible: `focus-visible:ring-2` con color que contraste en todo lo interactivo. Nunca `outline-hidden` sin poner otro indicador.
* Objetivos táctiles de unos 44×44px (`size-11`) y `gap-2` mínimo entre botones.
* Animaciones con `motion-safe:` (o `motion-reduce:` para apagarlas).
* Botones de icono (☆, cerrar modal, tema) con `aria-label` o `sr-only`. Mantener toda la accesibilidad del formulario de la M4 (`label`, `aria-invalid`, `aria-describedby`, `role="alert"`/`"status"`, foco al primer error).

**Bonus**

* `@keyframes` dentro de `@theme` y registrar la animación como token `--animate-\\\*` (p. ej. `--animate-entrada: entrada 0.6s ease-out both;`), usada como `motion-safe:animate-entrada` en el hero y/o en las tarjetas.

**Dirección visual**

* Que no parezca una plantilla: tipografías con carácter, paleta propia pensada para comida/cocina, alguna decisión reconocible (formas, composición del hero). Antes de construir, propónme dos direcciones visuales y elijo yo.

### Dirección visual elegida: A) «Cuaderno de cocina» (decidido el 2026-11-30)

* **Idea:** editorial y cálida, como un recetario de cocina bien maquetado. Descartada la B («Mercado»: pop, bordes gruesos y sombras duras).
* **Tipografías:** **Fraunces** (títulos, serif con carácter; alguna palabra en cursiva) y **DM Sans** (texto). Cargarlas de verdad (Google Fonts o `@fontsource`).
* **Paleta clara:** fondo papel crema `#FBF6EE`, texto tinta marrón `#2B211C`, marca rojo tomate `#B4381F`, acento verde salvia de la M4 `#4F7A6D` (albahaca).
* **Paleta oscura («cocina de noche»):** fondo café `#1C1512`, superficies `#2A201B`, texto crema, tomate más claro `#F0876A`.
* **Portada (hero):** título grande en serif con una palabra en cursiva, frase corta, buscador grande; «Surprise me» como sello redondo un poco girado.
* **Decisión reconocible:** tarjetas como fichas de recetario (borde discontinuo, categoría como etiqueta) y pestañas como separadores de cuaderno.
* **Fondo de mantel de cuadros** (idea mía, 2026-11-30): el fondo de la página es un mantel de cuadros rojo y blanco (`tomate` semitransparente sobre `papel`, con dos degradados de rayas, sin imágenes) y la app va encima en una **hoja crema**, como un cuaderno sobre la mesa. El texto nunca va directamente sobre los cuadros. De noche, los mismos cuadros más apagados sobre `cafe`. En código: `@utility mantel` + `@utility mantel-noche` (uso `mantel dark:mantel-noche`) y el tamaño del cuadro como token (`--spacing-cuadro`: 88px; con 44px mareaba).
* **Título «Recipe Box»** (idea mía, 2026-11-30): en claro, **cartel de tienda de las de antes**: letras de madera (veta con `repeating-radial-gradient` + fibras finas, recortada con `background-clip: text`) sobre un panel pintado crema tostado (`#F3E9D6` → `#EADCC4` en los bordes), dentro de un marco de madera con moldura y cuatro clavitos de latón en las esquinas (cuatro `radial-gradient` posicionados). Veta más clara sobre el borde más tostado: 3.5:1. En oscuro, **tiza sobre una pizarra de emplatado** (no de colegio): piedra gris carbón `#2F3133` sin marco, bordes irregulares con `clip-path`, vetas finas de capas de piedra y sombra que la apoya en la mesa (`drop-shadow` en un envoltorio, porque `clip-path` recorta la sombra); las letras son rayas de blancos casi iguales recortadas al texto, y «Box» en tiza tomate (`#F4A189`). Tiza más tenue: 5.7:1 sobre la zona más clara de la pizarra (mínimo 3:1 en texto grande). Fallback para `forced-colors`. En código: `@utility texto-madera`, `texto-tiza`, `cartel`, `pizarra` → `texto-madera dark:texto-tiza` en el título y `cartel dark:pizarra` en su contenedor.
* **Formulario como hoja de cuaderno** (elegido por mí, 2026-11-30): borde **continuo de 2px en gris verdoso** (`borde-cuaderno` `#6E726E`: punto medio entre el negro y el color de los renglones, 4.8:1; recalculado en el paso 7 al bajar los renglones al 20%; en oscuro `borde-cuaderno-noche` `#807468`, entre crema y sus renglones, 4:1). Primero lo puse negro y lo cambié por uno más suave, esquinas redondeadas como un cuaderno de verdad (`--radius-cuaderno`: 1rem; solo el contorno del formulario, los campos de dentro no cambian) y **papel rayado de cuaderno** (renglones en salvia muy suave cada `--spacing-renglon` y línea roja de margen en `--spacing-margen`), con `@utility papel-rayado` / `papel-rayado-noche`; título subrayado en tomate. Los campos mantienen borde completo y fondo propio encima de las rayas. Los grupos (Difficulty, Diet, Allergens) llevan recuadro y **fondo liso** de ficha, así que las rayas solo se ven fuera de ellos (variante B, elegida frente a la A, que quitaba el recuadro).
* **Tonos ajustados por contraste:** texto en salvia `#3F6559` (el `#4F7A6D` de la M4 se queda en 4.50:1, solo decorativo); borde de campos en oscuro `#8E7A6A`. Tabla completa de tokens y contrastes en el muestrario: https://claude.ai/artifact/GFDEThdkNSj5FtbPyJD2LR
* **Ojo:** comprobar el contraste del tomate sobre crema (y del tomate claro sobre café) en el paso 4; ajustar tonos si no llegan a AA.

## Plan de trabajo y progreso (ir actualizando)

1. ✅ **Copiar la M4 en M5** (hecho el 2026-11-30, entrada 3 de `PROMPTS.md`: `npm run lint` y `npm run build` pasan; falta probar a mano `npm run api` + `npm run dev`): sustituir el proyecto base por todo lo de `M4/` (sin `node\\\_modules`, `dist`, `.env`, `.claude`, `CLAUDE.md`, `PROMPTS.md` ni `README.md`), conservando lo indicado en «Punto de partida». `package.json` con `"name": "m5"`; quitar oxlint. `npm install`, crear `.env` desde `.env.example`, comprobar que `npm run api` + `npm run dev`, `npm run lint` y `npm run build` funcionan igual que en la M4.
2. ✅ **Instalar Tailwind** (hecho el 2026-11-30, entrada 5 de `PROMPTS.md`: el script anti-parpadeo de la M4 ya cumplía y no se tocó; el preflight de Tailwind puede cambiar algo el aspecto heredado hasta el paso 5) (`tailwindcss` y `@tailwindcss/vite` 4.x), registrar el plugin, `@import "tailwindcss";`, `@custom-variant dark` con `data-tema` y script anti-parpadeo adaptado. Comprobar que no hay `tailwind.config.js`.
3. ✅ **Dirección visual**: proponerme dos opciones y elegir. Elegida la A, «Cuaderno de cocina» (ver «Dirección visual elegida»; entradas 12 y 13 de `PROMPTS.md`).
4. ✅ **Sistema de diseño**: `@theme` con tokens y fuentes cargadas (hecho el 2026-11-30, entrada 19 de `PROMPTS.md`). Tokens de color de los dos temas, madera/latón/pizarra/tiza, `--font-display`/`--font-body` (Google Fonts en `index.html`), radios `ficha`/`campo`/`pestana`, sombras `ficha`/`ficha-alzada`/`hoja`, `--spacing-cuadro`. Utilidades propias: `mantel`, `mantel-noche`, `cartel-marco`, `cartel-panel`, `pizarra-sombra`, `pizarra`, `texto-madera`, `texto-tiza`, `texto-tiza-tomate`. **Truco temporal:** las variables de la M4 (`--acento`, `--tarjeta`…) apuntan a los tokens nuevos para que los componentes sin migrar ya usen la paleta; se borran al acabar el paso 5. Ojo: el CSS de la M4 no está en `@layer`, así que **gana a las utilidades de Tailwind**: al migrar un elemento hay que borrar su regla de `App.css`.
5. ✅ **Migrar componentes a Tailwind** — terminado el 2026-11-30 (entrada 26): `DetalleReceta`, `MisRecetas`, `ListaMisRecetas` y `FormularioReceta` migrados; componentes nuevos `Boton` (variantes `principal`/`secundario`/`enlace`) y `Estado` (mensajes de carga/vacío/error); `src/estilos.js` con los grupos de clases repetidos (`FOCO`, `CAMPO`, `TEXTO_SUAVE`); **`App.css` borrado** y `index.css` ya solo con Tailwind; `color-scheme` con `scheme-light dark:scheme-dark` en `<html>`. Historial (hecho: hoja (`.app`), cabecera, título-cartel y frase en `App.jsx`; mantel en el `<body>`; `BotonTema` (fila con flex, ya sin `absolute`) y `Buscador` (con «Surprise me» como sello) — entrada 22; `Pestanas` (separadores de cuaderno: Grid de 3 en móvil, flex desde `sm:`; la activa con banda tomate, negrita, fondo de ficha y sombra), `FiltroCategoria`, `ListaRecetas` (Grid 1/2/3/4 columnas en base/`sm`/`md`/`xl`) y `TarjetaReceta` (ficha con borde discontinuo, etiqueta de categoría en salvia, estrella de 44px superpuesta y la ficha se levanta con `motion-safe:`) — entrada 23. Falta: modal de detalle, «My recipes» (tarjetas) y formulario, `.secundario`, `.estado`, limpieza final). Foco en todo lo interactivo: `focus-visible:outline-3 outline-offset-2 outline-tinta-suave` (+ `dark:…-crema-suave`), constante `FOCO` en `src/estilos.js`; un poco más oscuro (claro) / más claro (oscuro) que el borde sin foco, 6:1 y 7.8:1. Antes era tomate y se confundía con el rojo de error (entrada 33). Se usa outline y no ring porque el modo de alto contraste de Windows respeta los outline. uno a uno (hero/cabecera, buscador, pestañas, filtro, tarjetas, lista, detalle, formulario, «My recipes», botón de tema). Al acabar, borrar `App.css` y dejar `index.css` solo con Tailwind.
6. ✅ **Responsive** revisado en 360 / 768 / 1280 (2026-11-30, entrada 34). Revisado con Chrome sin ventana (puppeteer-core, script fuera del repo), en claro y oscuro: portada, resultados, modal, formulario y My recipes. **Sin scroll horizontal en ningún caso.** Único fallo encontrado y corregido: a 360px el título claro se partía en dos líneas → `text-4xl sm:text-5xl md:text-6xl`. Breakpoints (los de Tailwind por defecto, no hizo falta crear ninguno): base = móvil (1 columna, pestañas en Grid de 3, sello debajo del buscador); `sm` 640px = 2 columnas de fichas, pestañas en flex, más margen de mantel; `md` 768px = 3 columnas de fichas y formulario a 2 columnas; `xl` 1280px = 4 columnas y la hoja se centra con ancho máximo. Pendiente menor (aceptado): a 360px las pestañas «Favorites (0)» y «My recipes» van en dos líneas.
7. ✅ **Auditoría de accesibilidad y contraste** en los dos temas, foco con Tab, `motion-safe:` (2026-11-30, entrada 39). Con axe-core 4.14 + Chrome sin ventana (scripts fuera del repo) en portada, resultados, modal y formulario con errores, claro/oscuro, 360/1280: **0 violaciones** tras los arreglos. Arreglado: (1) **el modal de la M4 no metía el foco dentro y Tab se escapaba a la página de detrás** → `<dialog>` nativo con `showModal()` (foco dentro, fondo inerte, Escape nativo; se quitó el `useEffect` del teclado) y el foco vuelve a la tarjeta al cerrar; también quita el aviso de axe de `role="dialog"` en un `<article>`. (2) `<summary>` de My recipes de 24px → `py-2.5` (44px). (3) Texto que cruza un renglón del papel rayado bajaba de 4.5:1 (tinta-suave 4.44, tomate 4.07) → renglones al 20% (4.96 y 4.56) y `borde-cuaderno` recalculado a `#6E726E`. Comprobado también: foco visible de 3px en todo lo que recibe Tab; nada interactivo por debajo de 44px; con «reducir movimiento» ni las fichas ni el sello se mueven. Contrastes que axe no puede medir (título madera/tiza con `background-clip: text`, estrella sobre la foto, texto sobre los renglones) calculados a mano: todos ≥ AA.
8. ✅ **Bonus**: animación de entrada con `@keyframes` en `@theme` (2026-11-30, entrada 42). Dos animaciones, con sus `@keyframes` **dentro de `@theme`** y registradas como tokens `--animate-colgar` y `--animate-entrada` (→ clases `animate-colgar`, `animate-entrada`), usadas siempre con `motion-safe:`. **A · colgar** (1s): el cartel/pizarra baja y se balancea desde su borde de arriba (`origin-top`) al cargar. **B · entrada** (0.5s): las fichas (resultados, favoritas y My recipes) suben y aparecen en cascada; el retraso va en `style` con `retrasoEntrada(posicion)` de `estilos.js` (80ms por posición, tope 8), porque `delay-*` de Tailwind es para transiciones. Fill-mode `backwards` (no `both`) para no anular el `hover:-translate-y-1` de las fichas. Probadas antes en el muestrario B y C; elegí A + B (descarté C, el sello que se estampa). Comprobado en Chrome sin ventana: se aplican, el hover sigue funcionando y con «reducir movimiento» quedan en `none`.
9. ✅ **Cierre**: README de la M5, `npm run lint` y `npm run build` sin errores, revisar `db.json` antes de commitear, repo limpio (2026-11-30, entrada 43). README reescrito entero (el borrador era del proyecto base: hablaba de una landing «por decidir» y de oxlint): qué es y qué cambia respecto a la M4, cómo arrancar, estructura, sistema de diseño (tokens, tonos para texto con su contraste, utilidades propias), breakpoints, Flex/Grid, modo oscuro, accesibilidad, bonus, Uso de IA y Autopsia (el color del foco; **revisarla y contarla con mis palabras para la defensa**). `db.json` sin cambios desde la M4 (receta de prueba + receta corrupta a propósito del bonus de la M4). Sin `tailwind.config.js`, `postcss.config.js`, `.oxlintrc.json`, `App.css`, `@apply` ni `@tailwind`; `.env` y `node_modules/` ignorados; sin `dist/`.

## Notas de trabajo

* Los comandos de terminal me piden permiso; leer archivos no. Para leer usa tu herramienta de lectura, no la terminal, y agrupa los comandos para pedir permiso las menos veces posibles.
* **Nunca** usar `npm audit fix --force`.
* Después de cada paso: `npm run lint` y `npm run build`, y propónme un mensaje de commit pequeño y con sentido.
* Mientras migras, no cambies la lógica (hooks, servicios, esquemas Zod) salvo que haga falta para el estilo, y si lo haces avísame.
* Si yo edito este archivo con otra herramienta, comprueba que no se han perdido las secciones de progreso (en la M4 pasó).

## Registro de prompts (obligatorio)

* Después de cada petición mía, añade una entrada al final de `M5/PROMPTS.md` con:

  * **Fecha**
  * **Prompt:** mi prompt literal (copiado tal cual, con erratas)
  * **Qué hizo:** lo que hiciste tú
  * **Archivos tocados**
  * **Cambios / rechazos:** si cambié o rechacé algo, incluidos los permisos de herramientas rechazados
* Numerar las entradas (`## 1. Título corto`) y separarlas con `---`, como en la M4.
* `PROMPTS.md` ya tiene la entrada 0 (la preparación hecha en el chat de Claude). No la toques; tu primera entrada es la 1.

## Entrega

* `README.md` de la M5 (ya hay un borrador con las secciones; **no** copiar el de la M4) con:

  * Qué es (la Recipe Box rediseñada con Tailwind) y qué ha cambiado respecto a la M4.
  * Cómo arrancar (`npm install`, `.env` desde `.env.example`, `npm run api` + `npm run dev`).
  * Estructura de carpetas.
  * **Sistema de diseño**: tabla de tokens de `@theme` y qué tonos valen para texto en cada tema.
  * Breakpoints usados y por qué.
  * **Uso de IA**: declaración de cómo he usado Claude (chat) y Claude Code (modelo Claude Opus 5.5), enlazando a `PROMPTS.md`.
  * **Autopsia**: una decisión mía o algo que le corregí a la IA, la alternativa que descarté y por qué. Ve apuntando candidatos mientras trabajamos (la última pregunta de la defensa siempre es sobre «Uso de IA» y «Autopsia»).
* Commits pequeños y con sentido; repo limpio (sin `node\\\_modules`, sin `dist`, sin `.env`, sin archivos sueltos).

