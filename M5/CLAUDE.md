# CLAUDE.md — M5 · Pixel Perfect (Tailwind CSS v4)

## Quién soy y qué es esto
- Soy Jorge Mergelina, estudiante de 3º en U-tad. Esto es una entrega de la asignatura **Programación Web 1** (Unidad 5: Tailwind CSS), misión **M5 · Pixel Perfect** («Utility-first o nada»).
- En esta asignatura el profesor pide programar con IA: no se espera código escrito a mano, pero sí que yo lo entienda y lo pueda defender. Cuando hagas algo que no sea obvio, explícamelo en dos o tres frases.
- Háblame en español.

## El repositorio
- Repo `WEB_utad` (GitHub: jorgemergelinavazquez-dev/WEB_utad). Una carpeta y una rama por misión: M1, M2, M3, M4, M5 + carpeta `Ejercicios`.
- Ruta local: `C:\001Jorge\U-tad\3º AÑO\WEB\WEB_utad\M5`
- **Trabajo solo dentro de `M5/`, en la rama `M5`.** Las carpetas de otras misiones no se tocan nunca.
- Uso GitHub Desktop para commits y push. Tú propones el mensaje de commit al acabar cada paso; yo lo hago.
- `../Claude outputs/` (fuera de `M5/`) sale como sin seguimiento en git: no meterla en ningún commit.

## Qué pide la misión
Maquetar una **landing page real** (de un producto inventado o de un proyecto mío) con **Tailwind CSS v4**: responsive de móvil a escritorio, modo oscuro y un sistema de diseño coherente con `@theme`.

Objetivos:
- Configuración CSS-first de Tailwind v4 (`@import` + `@theme`, **sin `tailwind.config.js`**).
- Diseño mobile-first con breakpoints bien elegidos.
- Flexbox y Grid usados donde corresponde.
- Modo oscuro con `dark:` y tokens personalizados.

### Rúbrica (100 pts + bonus)
| Bloque | Qué se evalúa | Pts |
|---|---|---|
| Responsive | Mobile-first real: se ve bien en **360px, 768px y 1280px** | 20 |
| Sistema de diseño | Tokens propios en `@theme`, espaciado y color consistentes | 15 |
| Flexbox y Grid | Elección correcta de flex/grid, sin hacks de posicionamiento | 15 |
| Modo oscuro | `dark:` aplicado con criterio, contraste correcto en ambos temas | 10 |
| Dirección visual | La página tiene personalidad, no parece una plantilla | 10 |
| Checks automáticos | README, declaración de IA, repo limpio, commits, tecnología, estructura | 30 |
| **Bonus** | Animación de entrada con `@keyframes` registrada como utilidad en `@theme` | extra |

## Producto de la landing
- **Por decidir.** Antes de escribir código, pregúntame qué producto quiero y propónme 3 o 4 ideas con personalidad (por ejemplo, una landing de mi Recipe Box de M3/M4 como si fuera una app real, o un producto inventado). Cuando lo decida, apúntalo aquí con: nombre, a quién va dirigido, tono visual, paleta y tipografías.

## Stack (ya montado)
- React 19 + Vite 8, en **JavaScript** (no TypeScript). Misma configuración que mis ejercicios de `Ejercicios/Tema5`, que ya funcionan.
- Tailwind CSS **4.3.5** con el plugin oficial `@tailwindcss/vite` (`vite.config.js`: `plugins: [react(), tailwindcss()]`).
- Linter: **oxlint** (`npm run lint`), configurado en `.oxlintrc.json`. Ya no es ESLint como en la M4.
- `src/index.css`: `@import "tailwindcss";` + `@custom-variant dark (&:where(.dark, .dark *));` + un bloque `@theme` vacío que se rellena en el paso 3.
- `index.html` lleva un script pequeño que pone la clase `dark` en `<html>` antes de pintar (evita el parpadeo). Lee `localStorage.getItem('tema')` con valores `'oscuro'` / `'claro'`; si no hay nada guardado, usa el tema del sistema. **El botón de tema debe usar esa misma clave y esos valores.**
- `src/App.jsx` es una pantalla provisional para comprobar que Tailwind funciona; se sustituye por la landing.
- Opcionales del tema: `clsx` + `tailwind-merge` (helper `cn()`), `prettier` + `prettier-plugin-tailwindcss`.
- Textos de la landing: en el idioma que encaje con el producto (decídelo conmigo). Código, comentarios y README en español.

## Tailwind v4: reglas que hay que cumplir (mucho material de internet es de la v3)
- **Nunca** crear `tailwind.config.js`, ni `postcss.config.js`, ni usar `@tailwind base; @tailwind components; @tailwind utilities;`. Todo es `@import "tailwindcss";` + `@theme`.
- Nombres que cambiaron de la v3 a la v4 (usar los de la v4):
  - `shadow-sm` (v3) → `shadow-xs`; `shadow` (v3) → `shadow-sm`. Igual con `rounded` (`rounded-sm` v3 → `rounded-xs`; `rounded` v3 → `rounded-sm`) y con `blur`.
  - `ring` (v3, 3px) → `ring-3`; el `ring` de la v4 es de 1px.
  - `outline-none` (v3) → `outline-hidden`.
  - Degradados: `bg-linear-to-r` (no `bg-gradient-to-r`).
  - Los botones ya no traen `cursor: pointer`: añadir `cursor-pointer`.
  - `container` ya no admite `center`/`padding` por configuración; si hace falta, `@utility container`.
- La escala de espaciado sale de `--spacing` (0.25rem por defecto); `p-72` existe sin configurar nada. Para valores especiales, tokens con nombre (`--spacing-gutter` → `p-gutter`, `gap-gutter`).
- Breakpoints propios **en `rem`** (`--breakpoint-3xl: 120rem`), nunca en px, o Tailwind los ordena mal en el CSS.
- `--font-*` solo nombra la fuente: hay que cargarla de verdad (`<link>` de Google Fonts, `@font-face` o `@fontsource`), si no cae en silencio a la siguiente.
- Valores arbitrarios `[...]` solo como excepción. Si un valor se repite, se convierte en token de `@theme`.
- `@apply` con moderación; en React se reutiliza con **componentes**. Para utilidades propias, `@utility`.
- Si uso `tailwind-merge` con radios o sombras propios (`rounded-card`, `shadow-panel`), registrarlos con `extendTailwindMerge`.
- Si añado Prettier: `.prettierrc` con `"plugins": ["prettier-plugin-tailwindcss"]` y `"tailwindStylesheet": "./src/index.css"`.

## Cómo quiere el tema que se haga (sigue esto)

**Sistema de diseño (`@theme` en `src/index.css`)**
- Tokens propios de color (marca, acento, fondo/superficie, texto), tipografías (`--font-display`, `--font-body`), radios, sombras y, si encaja, espaciado con nombre.
- Usar los tokens en toda la página; nada de colores sueltos de la paleta por defecto mezclados sin criterio.
- Documentar en el README qué tonos valen para texto (contraste comprobado).

**Responsive (mobile-first)**
- Primero móvil (clases sin prefijo) y luego `sm:`, `md:`, `lg:`, `xl:` hacia arriba. Recordar que `md:` es «desde 768px hacia arriba», no «solo en tablet».
- Comprobar siempre en **360px, 768px y 1280px** (las tres medidas de la rúbrica). Nada de scroll horizontal en 360px.
- Navbar: logo a la izquierda, enlaces a la derecha; en móvil menú plegable accesible (botón con `aria-expanded` y `aria-controls`).

**Flexbox y Grid**
- Flex para alinear en una dimensión (navbar, botones, filas de iconos); Grid para rejillas en dos dimensiones (características, precios, galería, testimonios).
- Sin hacks: nada de `absolute` para maquetar, márgenes negativos para cuadrar, ni anchos en px fijos.

**Modo oscuro**
- Botón para alternar tema → `@custom-variant dark (&:where(.dark, .dark *));` y clase `dark` en `<html>`.
- Primera visita: tema del sistema (`prefers-color-scheme`); la elección del usuario se guarda en `localStorage`. Evitar el parpadeo al cargar (script pequeño en `index.html` que pone la clase antes de pintar).
- Cada utilidad de color con su pareja `dark:`. Pensar los dos temas desde el principio.

**Accesibilidad visual (sección 12 del tema)**
- Contraste WCAG AA: 4.5:1 texto normal, 3:1 texto grande y componentes. Sobre blanco, texto en tono 600 o más oscuro. **Comprobarlo en claro y en oscuro.**
- No comunicar solo con color (enlaces en párrafo con `underline`, estados con icono o texto).
- Foco visible: `focus-visible:ring-2` + color con contraste en todo lo interactivo. Nunca `outline-hidden` sin poner otro indicador.
- Objetivos táctiles de unos 44×44px (`size-11`) y `gap-2` mínimo entre botones contiguos.
- Animaciones con `motion-safe:` (o `motion-reduce:` para apagarlas).
- Botones de icono con `aria-label` o `<span class="sr-only">`. `alt` en imágenes (`alt=""` si son decorativas). HTML semántico: `header`, `nav`, `main`, `section` con encabezados, `footer`; botones de verdad, no `div`.
- Toda la página usable solo con teclado.

**Bonus**
- Definir `@keyframes` dentro de `@theme` y registrar la animación como token `--animate-*` (por ejemplo `--animate-entrada: entrada 0.6s ease-out both;`), usarla como `motion-safe:animate-entrada` en el hero u otras secciones.

**Dirección visual**
- Que no parezca una plantilla: tipografías con carácter, paleta propia, alguna decisión de diseño reconocible (formas, ilustración, composición). Si dudas, propónme dos direcciones antes de construir.

## Plan de trabajo y progreso (ir actualizando)
1. ⬜ **Decidir producto y dirección visual** (ver «Producto de la landing»).
2. ✅ **Proyecto base** (hecho desde el chat de Claude, ver entrada 0 de `PROMPTS.md`): Vite + React + Tailwind 4.3.5, sin `tailwind.config.js`, `@custom-variant dark`, script anti-parpadeo, `README.md` en borrador, `.gitignore`. Falta comprobarlo: `npm install`, `npm run dev`, `npm run lint` y `npm run build`.
3. ⬜ **Sistema de diseño**: rellenar `@theme` con tokens y cargar las fuentes.
4. ⬜ **Estructura y componentes**: Navbar, Hero, secciones (características, cómo funciona, precios/testimonios, CTA), Footer. Componentes reutilizables (`Boton`, `Tarjeta`, `Seccion`…).
5. ⬜ **Responsive** revisado en 360 / 768 / 1280.
6. ⬜ **Modo oscuro** con botón, guardado en `localStorage` y sin parpadeo.
7. ⬜ **Auditoría de accesibilidad**: contraste en ambos temas, foco con Tab, `motion-safe:`, botones de icono.
8. ⬜ **Bonus**: animación de entrada con `@keyframes` en `@theme`.
9. ⬜ **Cierre**: README, `npm run lint` y `npm run build` sin errores, repo limpio.

## Notas de trabajo
- Los comandos de terminal me piden permiso; leer archivos no. Para leer usa tu herramienta de lectura, no la terminal, y agrupa los comandos para pedir permiso las menos veces posibles.
- **Nunca** usar `npm audit fix --force`.
- Después de cada paso: `npm run lint` y `npm run build`, y propónme un mensaje de commit pequeño y con sentido.
- Si yo edito este archivo con otra herramienta, comprueba que no se han perdido las secciones de progreso (en la M4 pasó).

## Registro de prompts (obligatorio)
- Después de cada petición mía, añade una entrada al final de `M5/PROMPTS.md` con:
  - **Fecha**
  - **Prompt:** mi prompt literal (copiado tal cual, con erratas)
  - **Qué hizo:** lo que hiciste tú
  - **Archivos tocados**
  - **Cambios / rechazos:** si cambié o rechacé algo, incluidos los permisos de herramientas rechazados
- Numerar las entradas (`## 1. Título corto`) y separarlas con `---`, como en la M4.
- `PROMPTS.md` ya existe con la entrada 0 (la preparación hecha en el chat de Claude). Tu primera entrada es la 1.

## Entrega
- `README.md` en `M5/` (ya hay un borrador con las secciones) con:
  - Qué es la landing (producto, público, dirección visual) y captura o descripción en móvil y escritorio.
  - Cómo arrancar (`npm install`, `npm run dev`).
  - Estructura de carpetas.
  - **Sistema de diseño**: tabla de tokens de `@theme` y qué tonos valen para texto en cada tema.
  - Breakpoints usados y por qué.
  - **Uso de IA**: declaración de cómo he usado Claude Code (modelo Claude Opus 5.5), enlazando a `PROMPTS.md`.
  - **Autopsia**: una decisión mía o algo que le corregí a la IA, la alternativa que descarté y por qué. Ve apuntando candidatos en el progreso mientras trabajamos (la última pregunta de la defensa siempre es sobre «Uso de IA» y «Autopsia»).
- Commits pequeños y con sentido; repo limpio (sin `node_modules`, sin `dist`, sin archivos sueltos).
