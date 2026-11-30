# M5 · Pixel Perfect — Recipe Box con Tailwind CSS v4

Mi **Recipe Box** de la M4 (buscador de recetas con la API de TheMealDB) maquetada de nuevo **entera con Tailwind CSS v4**: sin CSS propio, con un sistema de diseño en `@theme`, responsive mobile-first, modo oscuro y una dirección visual con personalidad, «Cuaderno de cocina».

La app hace exactamente lo mismo que en la M4: búsqueda, receta aleatoria, filtro por categoría, detalle en modal, favoritas, «Share your recipe» (React Hook Form + Zod), «My recipes» (json-server + TanStack Query) y tema claro/oscuro. Lo que cambia es **cómo está maquetada**.

## Qué ha cambiado respecto a la M4

| | M4 | M5 |
|---|---|---|
| Estilos | `App.css` + `index.css` (≈700 líneas de CSS propio) | Utilidades de Tailwind en `className`; `App.css` **borrado** |
| Configuración | — | CSS-first: `@import "tailwindcss"` + `@theme`, **sin `tailwind.config.js`** |
| Diseño | Grises y verde salvia, fuente del sistema | «Cuaderno de cocina»: mantel de cuadros, cartel de madera / pizarra, fichas de recetario, Fraunces + DM Sans |
| Portada | Título y buscador | Portada (hero): cartel con el nombre, frase, buscador y «Surprise me» como sello |
| Modal | `div` + `role="dialog"`; el foco no entraba | `<dialog>` nativo con `showModal()`: foco dentro, fondo inerte y foco de vuelta al cerrar |
| Linter | ESLint | ESLint (el mismo; el proyecto base traía oxlint y se quitó) |

### Cómo se ve

- **Móvil (360 px):** la app es una hoja de papel con un marco de mantel de cuadros alrededor. Arriba, el botón de tema; debajo, el cartel «Recipe Box», la frase y el buscador, con el sello «Surprise me» en su propia fila. Las pestañas van en tres columnas iguales y las recetas en una columna de fichas.
- **Escritorio (1280 px):** la hoja se centra sobre el mantel con un ancho máximo. El sello va al lado del buscador, las pestañas en fila con el filtro a la derecha y las fichas en cuatro columnas. El modal se centra con los ingredientes a dos columnas.
- **Oscuro:** la misma idea de noche. Mantel apagado sobre café, el título en tiza sobre una pizarra de emplatado y textos en crema.

## Cómo arrancar

```bash
npm install
cp .env.example .env     # en Windows: copy .env.example .env
npm run api              # json-server en http://localhost:3001 («My recipes»)
npm run dev              # en otra terminal: http://localhost:5173
```

Otros scripts: `npm run build`, `npm run lint` (ESLint) y `npm run preview`.

> En Windows, si PowerShell no deja ejecutar `npm` («la ejecución de scripts está deshabilitada»), usa `npm.cmd run api` / `npm.cmd run dev`.

## Estructura

```
M5/
├── index.html              # fuentes (Google Fonts), mantel en <body>, script anti-parpadeo del tema
├── vite.config.js          # plugins: react() + tailwindcss()
├── db.json                 # datos de json-server («My recipes»; incluye una receta corrupta a propósito)
├── .env.example            # URLs de las APIs (se copia a .env)
└── src/
    ├── index.css           # TODO el CSS: @import "tailwindcss", @custom-variant dark, @theme y @utility
    ├── estilos.js          # grupos de clases repetidos (FOCO, CAMPO, TEXTO_SUAVE) y retrasoEntrada()
    ├── App.jsx             # hoja, portada (cartel), pestañas, lista y modal
    ├── main.jsx            # QueryClientProvider
    ├── components/
    │   ├── Boton.jsx           # botón reutilizable: principal / secundario / enlace
    │   ├── Estado.jsx          # mensajes de carga, vacío y error
    │   ├── BotonTema.jsx       # claro / oscuro
    │   ├── Buscador.jsx        # campo + Search + sello «Surprise me»
    │   ├── Pestanas.jsx        # separadores de cuaderno
    │   ├── FiltroCategoria.jsx
    │   ├── ListaRecetas.jsx    # rejilla de fichas (Grid)
    │   ├── TarjetaReceta.jsx   # ficha de recetario
    │   ├── DetalleReceta.jsx   # modal (<dialog>)
    │   ├── MisRecetas.jsx      # vista «My recipes»
    │   ├── ListaMisRecetas.jsx # fichas de «My recipes»
    │   └── FormularioReceta.jsx# «Share your recipe» (hoja de cuaderno)
    ├── hooks/useLocalStorage.js
    ├── schemas/            # Zod: receta.js, opciones.js
    └── services/           # http.js, mealdb.js, misRecetas.js
```

## Sistema de diseño

Todo vive en `src/index.css`, dentro de `@theme`. Cada token crea sus clases: `--color-tomate` → `bg-tomate`, `text-tomate`, `border-tomate`…; `--radius-ficha` → `rounded-ficha`. Los colores se usan **siempre en pareja claro/oscuro** (`bg-papel dark:bg-cafe`, `text-tinta dark:text-crema`).

### Dirección visual: «Cuaderno de cocina»

La app es **una hoja de cuaderno sobre un mantel de cuadros**. El título es el **cartel de madera** de una tienda de las de antes (de noche, **tiza sobre una pizarra de emplatado**); las recetas son **fichas de recetario** con borde discontinuo; las pestañas, **separadores de cuaderno**; «Surprise me», un **sello de tinta**; y el formulario, una **hoja rayada** con su línea roja de margen.

### Colores

| Uso | Claro | Oscuro |
|---|---|---|
| Fondo de la página | `papel` #FBF6EE | `cafe` #1C1512 |
| Fichas, modal, pestaña activa | `ficha` #FFFDF8 | `cafe-ficha` #2A201B |
| Campos del formulario | `campo` #FFFFFF | `cafe-campo` #33271F |
| Texto principal | `tinta` #2B211C | `crema` #F3EAD9 |
| Texto secundario | `tinta-suave` #6B5B50 | `crema-suave` #C2B3A2 |
| Marca: botones, enlaces, ★ | `tomate` #B4381F | `tomate-claro` #F0876A |
| Hover de la marca | `tomate-oscuro` #962D17 | `tomate-claro-hover` #F4A189 |
| Acento: categorías, dieta | `salvia-oscura` #3F6559 | `salvia-clara` #8FB8AA |
| Errores (siempre con ⚠ y texto) | `error` #9F1F12 | `error-claro` #F28B82 |
| Bordes de campos y fichas | `borde-fuerte` #8C7B6B | `borde-noche-fuerte` #8E7A6A |
| Contorno del formulario | `borde-cuaderno` #6E726E | `borde-cuaderno-noche` #807468 |
| Líneas decorativas | `borde` #E4D9C8 | `borde-noche` #4A3A30 |

Además hay tokens para el título (`madera*`, `laton*`, `cartel*`, `pizarra`, `tiza*`).

### Qué tonos valen para texto (contraste WCAG AA comprobado)

Mínimo AA: **4.5:1** en texto normal y **3:1** en texto grande y en bordes de componentes.

| Tono | Claro (sobre `papel` / `ficha`) | Oscuro (sobre `cafe` / `cafe-ficha`) |
|---|---|---|
| Texto principal | `tinta` 14.6 / 15.5 ✅ | `crema` 15.1 / 13.3 ✅ |
| Texto secundario | `tinta-suave` 6.0 / 6.4 ✅ | `crema-suave` 8.8 / 7.8 ✅ |
| Marca | `tomate` 5.5 / 5.9 ✅ | `tomate-claro` 7.2 / 6.3 ✅ |
| Texto sobre botón de marca | blanco sobre `tomate` 6.0 ✅ | `cafe` sobre `tomate-claro` 7.2 ✅ |
| Acento | `salvia-oscura` 6.1 / 6.4 ✅ | `salvia-clara` 8.2 / 7.3 ✅ |
| Errores | `error` 7.3 / 7.7 ✅ | `error-claro` 7.5 / 6.7 ✅ |
| Bordes de campos (≥3) | `borde-fuerte` 3.8 / 4.0 ✅ | `borde-noche-fuerte` 4.4 / 3.9 ✅ |
| Contorno de foco (≥3) | `tinta-suave` 6.0 ✅ | `crema-suave` 7.8 ✅ |

**No valen para texto:** `salvia` #4F7A6D (se queda justo en 4.50:1, solo decorativo; para texto, `salvia-oscura`), `borde` y `borde-noche` (líneas decorativas).

**Casos especiales, calculados a mano** (axe no puede medirlos):
- **Título de madera:** la veta más clara da 3.5:1 en el borde más tostado del cartel. **Tiza:** la más tenue da 5.7:1 sobre la zona más clara de la pizarra. Es texto grande, así que el mínimo es 3:1 ✅. Con el modo de alto contraste del sistema (`forced-colors`) pasan a texto normal.
- **Texto sobre los renglones del cuaderno:** los renglones están al 20% para que la letra que cruza una raya siga pasando (secundario 4.96, tomate 4.56) ✅.

### Tipografía, radios, sombras y espaciado

| Token | Valor | Uso |
|---|---|---|
| `--font-display` | Fraunces | Títulos, nombres de receta, sello |
| `--font-body` | DM Sans | Texto, botones, formulario |
| `--radius-ficha` | 0.375rem | Fichas de recetario, casi rectas |
| `--radius-campo` | 0.5rem | Buscador, botones, inputs |
| `--radius-pestana` | 0.75rem | Solo esquinas de arriba (separadores) |
| `--radius-cuaderno` | 1rem | Contorno del formulario |
| `--shadow-ficha` / `-alzada` / `-noche` | — | Ficha en reposo / con hover / en oscuro |
| `--shadow-hoja` | — | La hoja sobre el mantel y el modal |
| `--spacing-cuadro` | 5.5rem | Tamaño de cada cuadro del mantel |
| `--spacing-renglon` / `--spacing-margen` | 1.75rem | Renglones y línea de margen del cuaderno |
| `--animate-colgar` / `--animate-entrada` | 1s / 0.5s | Animaciones de entrada (ver bonus) |

Las fuentes se cargan de verdad con un `<link>` de Google Fonts en `index.html`.

### Utilidades propias (`@utility`)

Tailwind no trae cuadros, vetas ni tiza, así que estos efectos son utilidades propias, hechas solo con degradados (sin imágenes) y usadas en pareja claro/oscuro:

| Utilidad | Qué es |
|---|---|
| `mantel` / `mantel-noche` | Mantel de cuadros: dos rayas de tomate semitransparente que al cruzarse dan el rojo oscuro |
| `cartel-marco` / `cartel-panel` | Marco de madera con clavitos de latón y panel crema tostado |
| `pizarra-sombra` / `pizarra` | Pizarra de emplatado con bordes irregulares (`clip-path`) |
| `texto-madera` / `texto-tiza` / `texto-tiza-tomate` | Letras con veta de madera o trazo de tiza (`background-clip: text`) |
| `papel-rayado` / `papel-rayado-noche` | Hoja de cuaderno: renglones y línea roja de margen |

## Responsive

Mobile-first: las clases sin prefijo son para móvil y `sm:`, `md:`, `xl:` añaden cambios hacia arriba. Usé **los breakpoints por defecto de Tailwind**; no hizo falta ninguno propio.

| Breakpoint | Desde | Qué cambia y por qué |
|---|---|---|
| (base) | 0 | Una columna de fichas; pestañas en Grid de 3 columnas iguales (a 360 px no caben en fila); el sello baja solo debajo del buscador (`flex-wrap`) |
| `sm` | 640 px | 2 columnas de fichas; pestañas en fila (flex); más margen de mantel alrededor de la hoja |
| `md` | 768 px | 3 columnas de fichas; formulario a 2 columnas; título más grande |
| `xl` | 1280 px | 4 columnas; la hoja se centra con ancho máximo (`max-w-6xl`) |

**Comprobado en 360, 768 y 1280 px**, en claro y oscuro, con Chrome sin ventana: portada, resultados, modal, formulario y «My recipes». **Sin scroll horizontal en ningún caso.**

## Flexbox y Grid

- **Flex (una dimensión):** cabecera, buscador + Search + sello (`flex-wrap`), pestañas desde `sm`, barra de pestañas + filtro, filas de ingredientes (nombre ↔ medida), cabecera de «My recipes» (`ml-auto` lleva el botón a la derecha), botones del formulario, chips de alérgenos.
- **Grid (dos dimensiones):** rejilla de fichas (1/2/3/4 columnas), pestañas en móvil (3 columnas iguales), campos del formulario (1 → 2 columnas, los largos con `md:col-span-2`), casillas de alérgenos (1/2/3), ingredientes del modal (1 → 2) y centrado del sello y la estrella (`place-items-center`).
- **Sin hacks:** nada de márgenes negativos ni anchos fijos en px. `absolute` solo en la estrella de favorita, que va superpuesta a la foto de verdad. El modal es un `<dialog>` nativo, y el botón de tema, que en la M4 iba con `absolute`, ahora va en una fila con flex.

## Modo oscuro

- `@custom-variant dark (&:where([data-tema=oscuro], [data-tema=oscuro] *));` hace que `dark:` dependa del atributo `data-tema` de `<html>`, el que ya usaba la M4. Así `BotonTema` y `useLocalStorage('recetario:tema')` siguen sirviendo tal cual.
- **Primera visita:** se usa el tema del sistema (`prefers-color-scheme`). La elección se guarda en `localStorage`.
- **Sin parpadeo:** un script pequeño en `index.html` pone `data-tema` antes de que se pinte nada.
- Cada utilidad de color lleva su pareja `dark:`, y `color-scheme` también cambia (`scheme-light dark:scheme-dark`) para que los controles nativos y las barras de scroll sigan el tema.

## Accesibilidad

Auditado con **axe-core** en portada, resultados, modal y formulario con errores, en claro y oscuro, a 360 y 1280 px: **0 violaciones**. Además:
- **Foco visible** de 3 px en todo lo interactivo (`outline`, que el modo de alto contraste de Windows respeta), en un color distinto del rojo de los errores.
- **Modal** con `<dialog>` nativo: el foco entra, no sale con Tab y vuelve a la tarjeta al cerrar.
- **Objetivos táctiles** de al menos 44 px (`size-11`, `min-h-11`).
- **No solo color:** la pestaña activa lleva banda, negrita y sombra; la favorita cambia de ☆ a ★; los errores llevan ⚠ y texto.
- **`motion-safe:`** en todas las animaciones: con «reducir movimiento» no se mueve nada.
- Se mantiene toda la accesibilidad del formulario de la M4: `label`, `aria-invalid`, `aria-describedby`, `role="alert"`/`"status"` y foco al primer error.

## Bonus: animación de entrada

Los `@keyframes` están **dentro de `@theme`** y registrados como tokens, lo que crea las clases `animate-colgar` y `animate-entrada`:

```css
@theme {
  --animate-colgar: colgar 1s ease-out backwards;
  --animate-entrada: entrada 0.5s ease-out backwards;
  @keyframes colgar { /* baja y se balancea */ }
  @keyframes entrada { from { opacity: 0; translate: 0 1rem; } to { opacity: 1; translate: 0 0; } }
}
```

- **`motion-safe:animate-colgar`:** al cargar, el cartel (o la pizarra) baja y se balancea desde su borde de arriba (`origin-top`), como recién colgado.
- **`motion-safe:animate-entrada`:** las fichas entran en cascada, cada una 80 ms después de la anterior (con un máximo de 8 posiciones). El retraso va en `style` porque en Tailwind `delay-*` es para transiciones.
- Usé `backwards` y no `both` para que, al terminar, la animación no anule el `hover:-translate-y-1` de las fichas.

## Uso de IA

He usado IA en toda la misión, como pide la asignatura:

- **Claude (chat de claude.ai, modelo Claude Opus 5.5):** para preparar la misión. Me explicó la Unidad 5 a partir del PDF y la rúbrica, montó el proyecto base y escribió el `CLAUDE.md` con las instrucciones.
- **Claude Code (modelo Claude Opus 5.5):** para el trabajo en el código. Copió la M4, instaló Tailwind, escribió los tokens, las utilidades y la migración de cada componente, revisó el responsive y la accesibilidad con scripts (Chrome sin ventana + axe-core, fuera del repo) y redactó este README.

**Qué he hecho yo:** decidir qué era la M5 (rehacer mi Recipe Box y no una landing nueva), elegir la dirección visual entre las dos propuestas y **las decisiones de diseño que le dan personalidad**:
- el mantel de cuadros y su tamaño (con 44 px mareaba);
- el título de madera con marco de tienda antigua y la pizarra de emplatado (la IA hizo primero una de colegio);
- el formulario como hoja de cuaderno, con el borde más suave y los grupos con fondo liso;
- el color del foco;
- las animaciones (vi dos propuestas y elegí otra combinación).

También he revisado cada paso en el navegador (también en el móvil) y he hecho los commits.

El registro completo de prompts, con lo que hizo la IA y lo que cambié o rechacé, está en **[PROMPTS.md](PROMPTS.md)**.

## Autopsia

**Decisión: el color del foco.** La IA puso el contorno de foco en **tomate**, el color de la marca, y con eso cumplía el contraste. Pero al abrir el formulario, el primer campo recibía el foco y salía con un contorno rojizo **casi igual que el borde rojo de error**: parecía que el campo ya estaba mal sin haber escrito nada.

- **Lo que hice:** pedí que el foco fuera un poco más oscuro que el borde normal del campo (`tinta-suave`; en oscuro, `crema-suave`), manteniendo el grosor de 3 px para que se siga viendo bien.
- **Alternativa descartada:** dejarlo en tomate porque «pasaba el contraste» y era el color de la marca. La descarté porque el contraste no es lo único que importa: si el foco y el error se parecen, **el color deja de comunicar** y el usuario no sabe si ha hecho algo mal. Ahora el rojo solo significa «error».
- **Lo que aprendí:** que algo pase una comprobación automática (contraste AA) no quiere decir que esté bien. Esto solo se vio usando la app de verdad.
