# Registro de prompts · M5

Registro de todo lo que le he pedido a la IA durante la M5.
Cada entrada lleva la fecha, mi prompt copiado literalmente (con sus erratas), qué hizo la IA, qué archivos tocó y si le cambié o rechacé algo.

---

## 0. Preparación (Claude en el chat de claude.ai, modelo Claude Opus 5.5)
- **Fecha:** 2026-11-25 y 2026-11-30
- **Prompts:**
  > creame un claude.md para pasarselo a code y poder trabajar desde ahi

  > Hazme un resumen de q tengo q Acer y explicame el tema

  > deja todo lo que necesito  para la m5 listo y ready para que me ponga con ello
- **Qué hizo:** A partir del PDF de la Unidad 5 y de la captura de la rúbrica, escribió el `CLAUDE.md` de la misión y me explicó el tema. Después creó la carpeta `M5/` con el proyecto base copiando la configuración de mis ejercicios de `Ejercicios/Tema5` (Vite 8, React 19, Tailwind 4.3.5 con `@tailwindcss/vite`, oxlint), un `index.css` con `@import "tailwindcss"`, `@custom-variant dark` y un `@theme` vacío, un script en `index.html` para que el modo oscuro no parpadee al cargar, una pantalla de prueba en `App.jsx`, el esqueleto del `README.md` y este registro.
- **Archivos tocados:** `CLAUDE.md`, `package.json`, `package-lock.json`, `vite.config.js`, `.oxlintrc.json`, `.gitignore`, `index.html`, `public/favicon.svg`, `src/main.jsx`, `src/index.css`, `src/App.jsx`, `README.md`, `PROMPTS.md` (todos nuevos).
- **Más prompts en el mismo chat (2026-11-30):**
  > dime los pasos a seguir para crear la rama M5

  > bro, cotrola mi ordenador porque yo creo q se han pasado todos los archivos que habiamos filtrado la ultima vez, devuelve esos ficheros a donde pertenecen y los que has creado de la M5 metelos en la carpeta de M5

  > oye, en el claude md has puesto lo que hay q hacer en la M5 que es maquetar lo q ya tenia con el Tailwind

  > dime un promp para que lo haga el code, tu de mientras cambia el claude md para explicar de que va la m5
- **Qué hizo después:** Explicó cómo crear la rama. Al cambiar a la rama M4 salían 172.125 archivos como cambios (`node_modules`, `dist`, `.next` de los ejercicios) porque esa rama no tenía `.gitignore` en la raíz: no se había perdido nada, los archivos que faltaban están en la rama `EJ`. Creó un `.gitignore` en la raíz del repo y, controlando GitHub Desktop, creó la rama `M5` a partir de `M4` llevándose los cambios. Luego reescribió el `CLAUDE.md`: la M5 pasa a ser rehacer con Tailwind la Recipe Box de la M4 (antes decía que era una landing nueva con el producto por decidir) y me dio el prompt para empezar con Claude Code.
- **Archivos tocados:** `../.gitignore` (nuevo, raíz del repo), `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Le corregí lo que había puesto en el `CLAUDE.md` sobre qué era la M5 (una landing nueva en vez de maquetar con Tailwind lo que ya tenía).

---

## 1. Cambiar la ubicación de trabajo a M5
- **Fecha:** 2026-11-30
- **Prompts:**
  > Cambia la ubicacion a la M%

  > M5
- **Qué hizo:** Cambió el directorio de trabajo de la raíz del repo (`WEB_utad`) a `M5/` y leyó el `CLAUDE.md` de la misión.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 2. Instalar dependencias y arrancar el servidor
- **Fecha:** 2026-11-30
- **Prompt:**
  > ejecuta npm install y después npm run dev
- **Qué hizo:** Ejecutó `npm install` (40 paquetes, 0 vulnerabilidades) y dejó `npm run dev` corriendo en segundo plano: Vite 8.3.8 arrancó en http://localhost:5173/.
- **Archivos tocados:** `PROMPTS.md` (`node_modules/` se creó, pero está en `.gitignore`).
- **Cambios / rechazos:** Ninguno.

---

## 3. Paso 1 del plan: copiar la M4 en M5
- **Fecha:** 2026-11-30
- **Prompt:**
  > He cambiado el CLAUDE.md: la M5 ya no es una landing nueva, es rehacer con Tailwind mi Recipe Box de la M4. Vuelve a leer el CLAUDE.md entero antes de nada. Luego para el npm run dev que dejaste corriendo y haz el paso 1 del plan: sustituye el proyecto base por una copia de M4 (sin node_modules, dist, .env, .claude, CLAUDE.md, PROMPTS.md ni README.md), conservando lo que dice «Punto de partida», cambia el name a m5, quita oxlint y deja el ESLint de la M4. Después npm install, crea el .env desde .env.example y comprueba que npm run lint y npm run build pasan. Cuando acabes, dime qué has copiado y qué has quitado, márcalo en el progreso del CLAUDE.md, apúntalo en PROMPTS.md y proponme el mensaje de commit.
- **Qué hizo:** Releyó el `CLAUDE.md` y paró el `npm run dev`. Borró el proyecto base (`src/`, `index.html`, `vite.config.js`, `.oxlintrc.json`, `package.json`, `package-lock.json`, `.gitignore`, `public/favicon.svg` y `node_modules/`) y copió los archivos de `M4/` que están en git, menos `CLAUDE.md`, `PROMPTS.md` y `README.md`. Tampoco copió `.vscode/`, que solo tenía un ajuste de Python. Cambió `"name"` a `"m5"` en `package.json` y en `package-lock.json`, creó `.env` desde `.env.example`, ejecutó `npm install` (228 paquetes, 0 vulnerabilidades) y comprobó que `npm run lint` (ESLint) y `npm run build` pasan. Después borró el `dist/` que genera el build. Usó el `.gitignore` de la M4 porque el de la base ignoraba `.env*`, y eso también habría dejado fuera `.env.example`. Tailwind desaparece del `package.json` hasta el paso 2.
- **Archivos tocados:** Copiados de la M4: `.env.example`, `.gitignore`, `db.json`, `eslint.config.js`, `index.html`, `package.json`, `package-lock.json`, `public/favicon.svg`, `vite.config.js` y todo `src/` (`App.jsx`, `App.css`, `index.css`, `main.jsx`, `components/`, `hooks/`, `schemas/`, `services/`). Borrado: `.oxlintrc.json`. Nuevo (no se sube): `.env`. Editados: `CLAUDE.md` (progreso) y `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 4. Comprobar que entiende la misión
- **Fecha:** 2026-11-30
- **Prompt:**
  > ya sabes de que va la M5?
- **Qué hizo:** Resumió de qué va la M5 según el `CLAUDE.md`: qué hay que hacer, la rúbrica y los pasos que quedan.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 5. Paso 2 del plan: instalar Tailwind
- **Fecha:** 2026-11-30
- **Prompt:**
  > sí, haz el paso 2
- **Qué hizo:** Instaló `tailwindcss` y `@tailwindcss/vite` (los dos en la 4.3.5) y registró el plugin en `vite.config.js` (`plugins: [react(), tailwindcss()]`). Al principio de `src/index.css` puso `@import "tailwindcss";`, `@custom-variant dark (&:where([data-tema=oscuro], [data-tema=oscuro] *));` y un `@theme` vacío para el paso 4. El CSS de la M4 sigue debajo, marcado para quitarlo en el paso 5. No tocó `index.html`: el script de la M4 ya lee `recetario:tema` con `JSON.parse`, usa `prefers-color-scheme` si no hay nada guardado y pone `data-tema` antes de pintar. Comprobó que no hay `tailwind.config.js` ni `postcss.config.js`, que `npm run lint` y `npm run build` pasan, y que el CSS generado lleva Tailwind v4.3.5 y el selector `:where([data-tema=oscuro], …)` (con un archivo de prueba temporal con `dark:text-red-500`, ya borrado). Borró el `dist/` que genera el build.
- **Archivos tocados:** `package.json`, `package-lock.json`, `vite.config.js`, `src/index.css`, `CLAUDE.md` (progreso) y `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 6. Qué es el icono de la isla abajo a la derecha
- **Fecha:** 2026-11-30
- **Prompt:**
  > que es esto, te enseñoo en que parte de la pantalla aparece tmb

  (con dos capturas: el icono redondo de una isla con palmera y la app entera con el icono en la esquina inferior derecha)
- **Qué hizo:** Explicó que es el botón de las **React Query Devtools** (`<ReactQueryDevtools initialIsOpen={false} />` en `src/main.jsx`, heredado de la M4): abre un panel para ver la caché de TanStack Query y solo sale en desarrollo, no en el build.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 7. Por qué la app se ve igual y qué URL abrir
- **Fecha:** 2026-11-30
- **Prompt:**
  > quieres decir que no se han visto reflejados los cambios echos?, por si acaso dame la url a la q debo conectarme
- **Qué hizo:** Explicó que los pasos 1 y 2 son de preparación (copiar la M4 e instalar Tailwind sin usar todavía ninguna clase), así que es normal que la app se vea igual que en la M4; los cambios visuales empiezan en los pasos 4 y 5. Dio las URL: http://localhost:5173/ (`npm run dev`) y http://localhost:3001 (`npm run api`, para «My recipes»).
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 8. Error «Unexpected token '<'» en My recipes
- **Fecha:** 2026-11-30
- **Prompt:**
  > te has dejado algun archivo por pasar'

  (con captura de la pestaña «My recipes» mostrando `Unexpected token '<', "<!doctype "... is not valid JSON`)
- **Qué hizo:** Comparó `M4/` y `M5/`: no faltaba ningún archivo, solo había las diferencias esperadas. Vio que el servidor de desarrollo no cargaba las variables `VITE_` (la URL quedaba `undefined/recetas`, Vite devolvía `index.html` y fallaba el `JSON.parse`) y que json-server no estaba arrancado. La causa era suya: el proceso de Node del `npm run dev` de la entrada 2 seguía vivo, porque al pararlo en la entrada 3 solo se cerró la terminal. Ese servidor se arrancó antes de que existiera el `.env` y antes de sustituir `node_modules`. Lo cerró (`taskkill`), borró la caché `.vite/` que había dejado y comprobó con un build que el `.env` sí se lee.
- **Archivos tocados:** `PROMPTS.md` (y borrada la carpeta temporal `.vite/`, que no estaba en git).
- **Cambios / rechazos:** Ninguno. Candidato para la autopsia: la IA dio por parado un servidor que seguía corriendo.

---

## 9. PowerShell no deja ejecutar npm
- **Fecha:** 2026-11-30
- **Prompt:** (solo una captura de la terminal de PowerShell en la raíz `WEB_utad` con `npm run api` → «No se puede cargar el archivo C:\Program Files\nodejs\npm.ps1 porque la ejecución de scripts está deshabilitada en este sistema»)
- **Qué hizo:** Explicó los dos problemas: la directiva de ejecución de PowerShell bloquea `npm.ps1`, y además la terminal estaba en la raíz del repo, no en `M5/`. Dio tres soluciones: `npm.cmd`, cambiar la directiva solo para el usuario (`RemoteSigned`) o usar una terminal de Command Prompt o Git Bash en VS Code. No cambió nada del sistema.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 10. Por qué de repente no se puede ejecutar npm
- **Fecha:** 2026-11-30
- **Prompt:**
  > no entiendo porque derrepente no puedo ejecutarlo
- **Qué hizo:** Lo comprobó sin cambiar nada. La directiva de ejecución no está configurada en ningún ámbito (en Windows eso equivale a `Restricted`), y `npm.ps1` existe desde el 17/06/2026, así que en PowerShell lleva meses bloqueado: no ha cambiado nada hoy. Lo más probable es que antes lanzara npm desde otra terminal. Los comandos de la IA funcionaban porque los ejecuta en Git Bash, que no usa `npm.ps1`.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 11. Arrancar sin cambiar la configuración del ordenador
- **Fecha:** 2026-11-30
- **Prompt:**
  > no quiero cambiar la config, no es mi ordenador, die la otra opcion para hacerlo
- **Qué hizo:** Dio los pasos con `npm.cmd` en dos terminales de PowerShell (primero `cd` a `M5`) y, como alternativa, abrir terminales de Command Prompt en VS Code, donde vale `npm` normal. Ninguna de las dos cambia nada del sistema.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Rechacé cambiar la directiva de ejecución (`Set-ExecutionPolicy`) porque el ordenador no es mío.

---

## 12. Paso 3: proponer dos direcciones visuales
- **Fecha:** 2026-11-30
- **Prompt:**
  > vale, ya esta, por donde seguimos?
- **Qué hizo:** Con la app ya arrancada (`npm.cmd run api` + `npm.cmd run dev`), pasó al paso 3 y propuso dos direcciones visuales para elegir: «Cuaderno de cocina» (editorial, cálida, serif) y «Mercado» (pop, colores fuertes, sombras duras tipo pegatina). Para cada una dio tipografías, paleta en claro y oscuro, cómo sería la portada y la decisión de diseño reconocible.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Pendiente de que elija.

---

## 13. Elegir la dirección visual A
- **Fecha:** 2026-11-30
- **Prompt:**
  > me mola mas la A vamos con esa
- **Qué hizo:** Apuntó en el `CLAUDE.md` la dirección elegida, «Cuaderno de cocina»: tipografías Fraunces + DM Sans, paleta clara y oscura, portada, fichas de recetario y lo que hay que vigilar de contraste. Marcó el paso 3 como hecho en el progreso.
- **Archivos tocados:** `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Elegí la A («Cuaderno de cocina») y descarté la B («Mercado»).

---

## 14. Explicar los tokens con un ejemplo visual
- **Fecha:** 2026-11-30
- **Prompt:**
  > primero esplicame que colores vas a usar en cada tema, radios y eso, si puedes ponme un ejemplo visual
- **Qué hizo:** Calculó con un script el contraste WCAG de cada pareja de colores. Ajustó dos tonos: el texto en verde salvia pasa a `#3F6559` (el `#4F7A6D` de la M4 se quedaba justo en 4.50:1) y el borde de los campos en oscuro pasa a `#8E7A6A` (el anterior no llegaba a 3:1 sobre el fondo del campo). Publicó un muestrario visual como Artifact de claude.ai (privado): la Recipe Box en miniatura en tema claro y oscuro, la tabla de colores con su contraste y los radios, sombras y fuentes. Explicó la propuesta de tokens para `@theme`. No tocó código del proyecto.
- **Archivos tocados:** `PROMPTS.md` (el muestrario está fuera del repo).
- **Cambios / rechazos:** Ninguno todavía; pendiente de que dé el visto bueno a la propuesta.

---

## 15. Fondo de mantel de cuadros
- **Fecha:** 2026-11-30
- **Prompt:**
  > me molan los tonos, pero me esperaba que el fondo fuera como el tipico mantel de cuadros con rojo y blanco( los colores que has llamado tomate y papel), podrias hacerlo
- **Qué hizo:** Actualizó el muestrario: el fondo es ahora un mantel de cuadros tomate y papel, hecho con dos degradados de rayas semitransparentes que al cruzarse dan el rojo oscuro, y la app va encima en una hoja crema para que el texto no quede nunca sobre los cuadros. En oscuro, los cuadros más apagados sobre `cafe`. Propuso hacerlo en Tailwind con `@utility mantel` / `mantel-noche` y un token para el tamaño del cuadro. Lo apuntó en la dirección visual del `CLAUDE.md`, junto con los dos tonos ajustados por contraste.
- **Archivos tocados:** `CLAUDE.md`, `PROMPTS.md` (el muestrario está fuera del repo).
- **Cambios / rechazos:** Le pedí cambiar el fondo liso por un mantel de cuadros rojo y blanco. **Candidato para la autopsia** (decisión de diseño mía).

---

## 16. Título de madera (claro) y de pizarra (oscuro)
- **Fecha:** 2026-11-30
- **Prompt:**
  > me mola y ahora puedes hacer que el texto del titulo (recipebox sea como de madera o similar en la version clara y de pizzara en la oscura?)
- **Qué hizo:** Calculó primero el contraste de los colores de la madera sobre papel y de la tiza sobre la pizarra (todos por encima de 3:1, el mínimo para texto grande). Actualizó el muestrario. En claro, el título son letras de madera: una veta de anillos marrones recortada a la forma de las letras con `background-clip: text` y una sombra clara para que parezcan talladas. En oscuro, el título va escrito con tiza en una pizarra verde con marco de madera, con «Box» en tiza color tomate. Añadió un fallback para el modo de colores forzados. Interpretó «de pizarra» como tiza sobre pizarra: un texto de color pizarra sobre el fondo oscuro no se leería. Lo apuntó en la dirección visual del `CLAUDE.md`.
- **Archivos tocados:** `CLAUDE.md`, `PROMPTS.md` (el muestrario está fuera del repo).
- **Cambios / rechazos:** Idea mía: título de madera en claro y de pizarra en oscuro. Otro candidato para la autopsia.

---

## 17. Pizarra de emplatado en vez de pizarra de colegio
- **Fecha:** 2026-11-30
- **Prompt:**
  > el del tema oscuro parece pizarra de colegio, yo quiero la tipica pizarra que se usa como emplatado
- **Qué hizo:** Cambió la pizarra del título en oscuro: quitó la pizarra verde con marco de madera y puso una pizarra de emplatado, de piedra gris carbón `#2F3133`, sin marco. Los bordes son irregulares, como cortados a mano (`clip-path: polygon`), con vetas finas de las capas de la piedra (degradados de rayas casi transparentes) y una sombra que la apoya en la mesa. La sombra va en un envoltorio con `filter: drop-shadow`, porque el `clip-path` la recortaría. La tiza no cambia. Comprobó otra vez el contraste: la tiza más tenue da 5.7:1 sobre la zona más clara. Actualizó el muestrario y el `CLAUDE.md`.
- **Archivos tocados:** `CLAUDE.md`, `PROMPTS.md` (el muestrario está fuera del repo).
- **Cambios / rechazos:** Le corregí la pizarra: la IA hizo una de colegio (verde con marco) y yo quería una de emplatado.

---

## 18. Marco de madera en el título del tema claro
- **Fecha:** 2026-11-30
- **Prompt:**
  > vale, mejr, ahora haz que el del tema claro tmb tenga un marquito y q este sea de madera como si fuera el de una tienda de una abuelita
- **Qué hizo:** Convirtió el título del tema claro en un cartel de tienda antigua: un marco de madera con moldura (degradado de vetas y brillos y sombras interiores), cuatro clavitos de latón en las esquinas (cuatro `radial-gradient` colocados en cada esquina) y, dentro, un panel pintado crema tostado con las letras de madera. Como las letras ya no van sobre el papel, comprobó otra vez el contraste: la veta más clara da 3.5:1 en el borde más tostado del panel (mínimo 3:1). Actualizó el muestrario y el `CLAUDE.md`, donde las utilidades pasan a ser `cartel dark:pizarra`.
- **Archivos tocados:** `CLAUDE.md`, `PROMPTS.md` (el muestrario está fuera del repo).
- **Cambios / rechazos:** Idea mía: el marco de madera de cartel de tienda en el tema claro.

---

## 19. Paso 4: llevar el diseño a la app real
- **Fecha:** 2026-11-30
- **Prompt:**
  > vale, ahora si, pon los cambios en la web real no solo en la de testing
- **Qué hizo:** Hizo el paso 4 y empezó el 5 con la «carcasa» de la app:
  - `src/index.css`: `@theme` con todos los tokens (colores de los dos temas, madera, latón, pizarra, tiza, fuentes, radios, sombras y el tamaño del cuadro) y nueve utilidades propias con `@utility` (`mantel`, `mantel-noche`, `cartel-marco`, `cartel-panel`, `pizarra-sombra`, `pizarra`, `texto-madera`, `texto-tiza`, `texto-tiza-tomate`), con versión para alto contraste en las de texto. Las variables de la M4 ahora apuntan a los tokens nuevos, para que los componentes aún sin migrar ya salgan con la paleta nueva. Quitó las reglas base que ya hace el preflight de Tailwind.
  - `index.html`: carga Fraunces y DM Sans de Google Fonts; el `<body>` lleva `mantel dark:mantel-noche font-body …`.
  - `src/App.jsx`: la app es una hoja de papel con márgenes que dejan ver el mantel; la cabecera es la portada, con el título en `cartel-marco dark:pizarra-sombra` > `cartel-panel dark:pizarra` > `texto-madera dark:texto-tiza`, y la frase pasa a «Recipes from around the world, one search away.».
  - `src/App.css`: borró las reglas de `.app`, `header`, `h1` y `.subtitulo`. Explicó que el CSS de la M4 no está en ninguna `@layer` y por eso gana a las utilidades de Tailwind: hay que borrar cada regla al migrar su elemento.
  - Comprobó que `npm run lint` y `npm run build` pasan, que el CSS generado tiene los tokens y las variantes `dark:` con `:where([data-tema=oscuro] …)`, y que no hay `tailwind.config.js` ni `postcss.config.js`. No pudo verlo en el navegador.
- **Archivos tocados:** `src/index.css`, `index.html`, `src/App.jsx`, `src/App.css`, `CLAUDE.md` (progreso), `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 20. Cuadros del mantel el doble de grandes
- **Fecha:** 2026-11-30
- **Prompt:**
  > puedes hacer los cuadrados el doble de grande, da mareo como esta ahora
- **Qué hizo:** Cambió el token `--spacing-cuadro` de `2.75rem` (44px) a `5.5rem` (88px). Como las dos utilidades del mantel (`mantel` y `mantel-noche`) leen ese token, cambian las dos a la vez sin tocar nada más. Lo actualizó en el `CLAUDE.md`.
- **Archivos tocados:** `src/index.css`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Le pedí cuadros más grandes porque con 44px mareaba.

---

## 21. Mensaje de commit y qué es el paso 5
- **Fecha:** 2026-11-30
- **Prompt:**
  > perfecto, dame un tentode comit y dime cual es el paso 5
- **Qué hizo:** Miró qué había sin commitear (el paso 4 y las entradas 14–21 del registro) y propuso el mensaje de commit, separado en resumen y descripción para GitHub Desktop: en el commit anterior el cuerpo se había pegado en la línea del título. Explicó el paso 5 (migrar los componentes a Tailwind uno a uno) y el orden propuesto.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 22. Paso 5: migrar BotonTema y Buscador
- **Fecha:** 2026-11-30
- **Prompt:**
  > sí, empieza con el BotonTema y el Buscador
- **Qué hizo:**
  - `BotonTema.jsx`: todo con utilidades de Tailwind. Botón de 44px de alto (`h-11`), redondo, con colores en pareja claro/oscuro, hover en tomate y foco visible. El emoji va con `aria-hidden`, porque el nombre accesible ya lo da `aria-label`. En `App.jsx`, el botón pasa a una fila propia con `flex justify-end` dentro de la cabecera: antes se colocaba con `position: absolute`, que el `CLAUDE.md` pide evitar para maquetar.
  - `Buscador.jsx`: flex con `flex-wrap`. El campo y «Search» van juntos y el sello al lado; en móvil el sello baja solo a otra fila, sin media queries. «Surprise me» es ahora un sello redondo de 84px (`size-21`) con borde discontinuo tomate, letra Fraunces y girado 8°. Al pasar el ratón se rellena de tomate y se endereza, pero el giro solo con `motion-safe:` para respetar a quien pide menos movimiento.
  - Foco en todo lo interactivo con `focus-visible:outline-3 outline-offset-2 outline-tomate` (`outline-tomate-claro` en oscuro). Usó outline y no ring porque el modo de alto contraste de Windows mantiene los outline y borra las sombras, y ring es una sombra. Lo anotó en el `CLAUDE.md`.
  - `App.css`: borró `.boton-tema` y `.buscador`. Mantuvo `.secundario` porque lo usan otros tres componentes.
  - Comprobó que lint y build pasan y que todas las clases nuevas aparecen en el CSS generado. No pudo verlo en el navegador.
- **Archivos tocados:** `src/components/BotonTema.jsx`, `src/components/Buscador.jsx`, `src/App.jsx`, `src/App.css`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 23. Paso 5: pestañas, filtro, tarjetas y lista
- **Fecha:** 2026-11-30
- **Prompts:**
  > vale, sigue hasta el paso 6 y el 7 lo dejamos para cuando este todo bien

  (lo interrumpí mientras leía los componentes) y luego:

  > Buscador: campo y botón «Search» con flex, y «Surprise me» convertido en el sello redondo girado.
  > Pestañas y filtro: separadores de cuaderno, con la pestaña activa marcada también por algo más que el color.
  > Tarjetas y lista: fichas de recetario en Grid, con borde discontinuo, la categoría como etiqueta, la estrella de favorita y la ficha que se levanta al pasar el ratón. haz esto primero mejor, con el 6 vamos mas tarde
- **Qué hizo:** El buscador ya estaba hecho (entrada 22).
  - `Pestanas.jsx`: separadores de cuaderno (solo redondeados arriba, `rounded-t-pestana`), sobre una línea de 2px. En móvil van en Grid de 3 columnas iguales, porque a 360px no caben en una fila; desde `sm:` pasan a flex. La activa no se distingue solo por el color: lleva una banda tomate de 4px arriba, negrita, fondo de ficha y sombra, y mantiene `aria-pressed`.
  - `FiltroCategoria.jsx`: select de 44px con colores en pareja y foco visible.
  - `App.jsx`: la barra pasa a flex con `flex-wrap`; en móvil el filtro baja debajo de las pestañas.
  - `ListaRecetas.jsx`: Grid de 1, 2, 3 y 4 columnas (base, `sm`, `md`, `xl`); el mensaje vacío, con utilidades.
  - `TarjetaReceta.jsx`: ficha de recetario con borde discontinuo de 2px, casi recta, foto 4:3, la categoría como etiqueta redonda en salvia, el origen al lado y el nombre en Fraunces. Al pasar el ratón la ficha sube 4px (solo con `motion-safe:`) y la sombra crece. La estrella es un botón de 44px superpuesto a la foto con `absolute`, un caso real de elemento superpuesto: de ☆ con borde pasa a ★ rellena de tomate.
  - Token nuevo `--shadow-ficha-noche`, porque en oscuro la sombra marrón no se ve.
  - `ListaMisRecetas.jsx`: solo cambió la clase `.rejilla` por el mismo Grid, para poder borrarla.
  - `App.css`: borró `.barra`, `.pestanas`, `.filtro`, `.rejilla`, `.tarjeta*` y `.favorita*`.
  - Comprobó que lint y build pasan y que las clases nuevas se generan. No pudo verlo en el navegador.
- **Archivos tocados:** `src/components/Pestanas.jsx`, `src/components/FiltroCategoria.jsx`, `src/components/ListaRecetas.jsx`, `src/components/TarjetaReceta.jsx`, `src/components/ListaMisRecetas.jsx`, `src/App.jsx`, `src/App.css`, `src/index.css`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Le cambié el alcance: primero estos componentes y el paso 6 (responsive) más tarde.

---

## 24. «Estéticamente no ha cambiado nada»
- **Fecha:** 2026-11-30
- **Prompt:**
  > esteticamente no ha cambiado nada no?
- **Qué hizo:** Comprobó el servidor. En el puerto 5173 está el Vite de `M5/` (arrancado a las 18:24) y sirve la versión nueva: el `index.html` con el mantel y Fraunces, y el CSS con `.mantel`, `.cartel-marco`, `.texto-madera`, `.size-21`, `.rounded-t-pestana` y `.border-dashed`. Concluyó que el fallo está en la pestaña del navegador (página sin recargar o en caché) y pidió recargar a fondo con Ctrl+F5 y, si sigue igual, una captura.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 25. Si la migración cambia el aspecto
- **Fecha:** 2026-11-30
- **Prompt:**
  > digo con la migracion
- **Qué hizo:** Aclaró que «migrar» aquí no es solo pasar el mismo CSS a clases de Tailwind: a la vez se aplica el diseño nuevo. Detalló el antes (M4) y el después de cada componente migrado y lo que todavía conserva el aspecto de la M4.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 26. Paso 5 terminado: modal, My recipes y fuera App.css
- **Fecha:** 2026-11-30
- **Prompt:**
  > vale, sigue con el modal y my recipes
- **Qué hizo:**
  - **Reutilización con componentes** (el `CLAUDE.md` pide componentes, no `@apply`):
    - `Boton.jsx`, con variantes `principal`, `secundario` y `enlace`. La principal se ve hueca cuando el botón tiene `aria-expanded="true"`, con la variante `aria-expanded:`.
    - `Estado.jsx`, para los mensajes de carga, lista vacía y error; sustituye a `.estado`.
    - `src/estilos.js`, con los grupos de clases que se repetían: `FOCO`, `CAMPO` y `TEXTO_SUAVE`.
  - `DetalleReceta.jsx`: el modal es `fixed` (un superpuesto de verdad), centrado con Grid y con margen alrededor en móvil. El botón de cerrar es de 44px y va en una fila `sticky`, así sigue a la vista al bajar; la M4 lo cuadraba con márgenes negativos. Foto 16:9, título en Fraunces, categoría como etiqueta, ingredientes en Grid (1 columna, 2 desde `sm`) con filas flex y línea discontinua.
  - `ListaMisRecetas.jsx`: tarjetas como fichas de recetario (igual que las de resultados), con la fecha abajo gracias a `flex-1` y `mt-auto`. Dieta como etiqueta en salvia, alérgenos como chips, `<details>` con foco visible. Cabecera en flex, con `ml-auto` para llevar el botón a la derecha.
  - `MisRecetas.jsx`: el botón «+ Add recipe» es un `Boton`. El `ref` sigue funcionando, porque en React 19 `ref` es una prop.
  - `FormularioReceta.jsx`: solo cambió clases y marcado; la lógica de RHF, Zod y TanStack sigue igual. Grid de 1 columna y de 2 desde `md`, con los campos largos a lo ancho. Inputs de 44px con borde rojo más grueso si hay error (`aria-invalid:`), y el error con ⚠ en el propio JSX en vez de en el CSS. Opciones de 44px de alto, casillas en Grid de 1, 2 o 3 columnas, `sr-only` en vez de `.solo-lector`, aviso de éxito en salvia y de error en rojo. Se conserva toda la accesibilidad de la M4.
  - `App.jsx`: los mensajes de carga y error pasan a `Estado`, y «Try again» a `Boton`.
  - Comprobó que ningún componente usaba ya clases de `App.css` y **borró `App.css`** (`git rm`, así que el borrado queda ya preparado para el commit). También quitó de `index.css` las variables puente de la M4 y la regla `button { cursor: pointer }`. El `color-scheme` pasa a `scheme-light dark:scheme-dark` en `<html>`.
  - Lint y build pasan; todas las clases nuevas se generan. No pudo verlo en el navegador.
- **Archivos tocados:** `src/components/Boton.jsx` (nuevo), `src/components/Estado.jsx` (nuevo), `src/estilos.js` (nuevo), `src/components/DetalleReceta.jsx`, `src/components/MisRecetas.jsx`, `src/components/ListaMisRecetas.jsx`, `src/components/FormularioReceta.jsx`, `src/App.jsx`, `src/index.css`, `index.html`, `src/App.css` (borrado), `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 27. ¿El formulario tenía que quedar así?
- **Fecha:** 2026-11-30
- **Prompt:**
  > el formulario se ve asi, no tenia que queadar asi no?

  (con capturas del formulario «Share your recipe» y de una tarjeta de «My recipes»)
- **Qué hizo:** Confirmó que las dos capturas coinciden con lo que había hecho: el formulario en dos columnas con campos de 44px y grupos con borde, y la tarjeta como ficha discontinua. Señaló un fallo que se ve en la captura: el contorno de foco (tomate) del primer campo, que recibe el foco al abrir el formulario, se confunde con el borde rojo de error. Reconoció que el formulario es la parte con menos personalidad del diseño y propuso dos mejoras: cambiar el color del foco y convertir el formulario en una ficha de receta en blanco sobre papel rayado de cuaderno.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Pendiente de que elija.

---

## 28. Formulario como ficha de receta en papel rayado
- **Fecha:** 2026-11-30
- **Prompt:**
  > me mola lo del cuaderno
- **Qué hizo:** Convirtió el formulario «Share your recipe» en una ficha de receta en blanco: borde discontinuo de 2px como las tarjetas y fondo de papel rayado de cuaderno. Añadió dos utilidades nuevas, `papel-rayado` y `papel-rayado-noche`, hechas con degradados igual que el mantel: renglones finos cada 28px (salvia muy suave de día, crema muy tenue de noche) y la línea roja del margen a la izquierda. El alto del renglón y la posición del margen son tokens nuevos de `@theme` (`--spacing-renglon`, `--spacing-margen`). El contenido empieza a la derecha del margen (`pl-12`). El título lleva un subrayado tomate de 2px. Los campos siguen con borde completo y fondo propio, para que el texto no quede encima de las rayas. No tocó el color del foco, porque no se lo pedí. Lint y build pasan.
- **Archivos tocados:** `src/index.css`, `src/components/FormularioReceta.jsx`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Elegí la propuesta del cuaderno.

---

## 29. Borde negro y esquinas redondeadas en el formulario
- **Fecha:** 2026-11-30
- **Prompt:**
  > el cuaderno esta bien, pero quiero que el borde sea negro y los bordes del formulario(solo eso, no de lo de dentro), sea mas redondo como un cuaderno de verdad
- **Qué hizo:** Solo en el contorno del formulario: cambió el borde discontinuo por un borde negro continuo de 2px y las esquinas de 6px por 16px, con un token nuevo, `--radius-cuaderno: 1rem`, y la clase `rounded-cuaderno`. Los campos de dentro no cambian. En oscuro el borde es `crema-suave`, porque un borde negro sobre fondo café no se vería; lo explicó para que yo decida. Lint y build pasan.
- **Archivos tocados:** `src/index.css`, `src/components/FormularioReceta.jsx`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Le pedí borde negro y esquinas más redondeadas, solo en el contorno.

---

## 30. Borde del formulario más suave
- **Fecha:** 2026-11-30
- **Prompt:**
  > usa un color mas suave, un intermedio con el de las lineas
- **Qué hizo:** Calculó con un script el color con el que se ven los renglones sobre la ficha y el punto medio entre ese color y el negro: `#676C69`, un gris verdoso. En oscuro hizo lo mismo entre el crema suave y sus renglones: `#807468`. Comprobó que los dos siguen distinguiéndose del fondo (5.0:1 y 4.0:1, el mínimo para un contorno es 3:1). Los puso como tokens nuevos (`--color-borde-cuaderno`, `--color-borde-cuaderno-noche`) y los aplicó solo al contorno del formulario. Lint y build pasan.
- **Archivos tocados:** `src/index.css`, `src/components/FormularioReceta.jsx`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Le pedí un borde más suave que el negro, intermedio con el color de las líneas.

---

## 31. Dos variantes de los grupos del formulario en el muestrario
- **Fecha:** 2026-11-30
- **Prompt:**
  > en tu web dame dos ejemplos, uno que deje el formuladrio en la parte de dificultad, dieta y alergenos  sin borde negro y otra version en la que se deje el borde, pero quite el fondo de rayas
- **Qué hizo:** Añadió al muestrario (Artifact) una sección «Formulario: dos variantes», con el formulario en tema claro y oscuro. **A**: los grupos Difficulty, Diet y Allergens sin recuadro, con las opciones directamente sobre los renglones. **B**: los grupos con su recuadro, pero con el fondo liso del color de la ficha, de modo que las rayas solo se ven fuera de ellos. No tocó la app.
- **Archivos tocados:** `PROMPTS.md` (el muestrario está fuera del repo).
- **Cambios / rechazos:** Pendiente de que elija una variante.

---

## 32. Aplicar la variante B a los grupos del formulario
- **Fecha:** 2026-11-30
- **Prompt:**
  > quiero la B
- **Qué hizo:** Añadió `bg-ficha dark:bg-cafe-ficha` a los grupos del formulario (Difficulty, Diet, Allergens): mantienen su recuadro y por dentro tienen fondo liso, así que las rayas del cuaderno solo se ven fuera de ellos. Lo apuntó en la dirección visual del `CLAUDE.md`. Lint y build pasan.
- **Archivos tocados:** `src/components/FormularioReceta.jsx`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Elegí la variante B (grupos con borde y sin rayas) frente a la A (sin borde).

---

## 33. Foco más oscuro para que no parezca un error
- **Fecha:** 2026-11-30
- **Prompt:**
  > el foco ponlo un poco mas negro  que como es sin foco y deja el grosor como esta para que se vea y no se confunca con el rojo del error
- **Qué hizo:** Cambió el color del contorno de foco en toda la app: la constante `FOCO` de `src/estilos.js` y los componentes migrados antes de crearla (BotonTema, Buscador, Pestanas, FiltroCategoria, TarjetaReceta; 9 sitios en total). En claro pasa de tomate a `tinta-suave` (`#6B5B50`), algo más oscuro que el borde normal de los campos (`#8C7B6B`). En oscuro, de tomate claro a `crema-suave` (`#C2B3A2`), algo más claro que su borde normal, porque sobre fondo oscuro destaca lo claro. El grosor se queda en 3px. Comprobó el contraste contra el fondo (6.0:1 y 7.8:1; el mínimo es 3:1). Así el rojo queda solo para los errores. Lint y build pasan.
- **Archivos tocados:** `src/estilos.js`, `src/components/BotonTema.jsx`, `src/components/Buscador.jsx`, `src/components/Pestanas.jsx`, `src/components/FiltroCategoria.jsx`, `src/components/TarjetaReceta.jsx`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Le pedí el foco más oscuro que el borde sin foco, con el mismo grosor. **Candidato para la autopsia:** el foco tomate que propuso la IA se confundía con el rojo de error.

---

## 34. Paso 6: revisión responsive a 360, 768 y 1280
- **Fecha:** 2026-11-30
- **Prompt:**
  > sí, haz el paso 6
- **Qué hizo:** Instaló `puppeteer-core` en una carpeta temporal fuera del proyecto (no toca el `package.json`) y escribió un script que abre la app en Chrome sin ventana a 360, 768 y 1280 px, en tema claro y oscuro. En cada caso hace la portada, una búsqueda («chicken»), abre el modal de una receta, abre «My recipes» con el formulario desplegado y lo cierra. Hizo capturas de cada paso y midió si algo se sale por la derecha.
  - **Resultado:** ningún scroll horizontal en los 30 casos. Lo único que se salía era el logo flotante de las React Query Devtools, que es `fixed` y solo aparece en desarrollo.
  - En las capturas se ve que la rejilla pasa de 1 a 3 y a 4 columnas, que el sello baja debajo del buscador en móvil, que el formulario va en 1 o 2 columnas y que el modal cabe en móvil con el botón de cerrar fijo arriba.
  - **Fallo encontrado y corregido:** a 360px, en el tema claro, «Recipe Box» se partía en dos líneas y el cartel quedaba muy alto; el título pasa a `text-4xl sm:text-5xl md:text-6xl`. Lo comprobó con una segunda ronda de capturas.
  - Dejó apuntados en el `CLAUDE.md` los breakpoints usados y por qué (los de Tailwind por defecto: `sm`, `md`, `xl`), para el README. Lint y build pasan.
- **Archivos tocados:** `src/App.jsx`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 35. Cómo revisarlo en el móvil
- **Fecha:** 2026-11-30
- **Prompt:**
  > quiero poder revisarlo yo en el movil, puedo hacerlo?
- **Qué hizo:** Miró la IP del ordenador en la wifi (`ipconfig`) y explicó dos formas sin tocar código: el modo dispositivo de las DevTools de Chrome en el propio ordenador, y el móvil de verdad en la misma wifi con `npm.cmd run dev -- --host`. Para el móvil avisó de que «My recipes» fallará porque `.env` apunta a `localhost:3001` (en el móvil, `localhost` es el propio móvil) y explicó cómo cambiarlo solo en `.env`, que no se sube. También avisó de que el cortafuegos de Windows puede pedir permiso de administrador y de que algunas wifis (universidad, invitados) no dejan que los dispositivos se vean entre sí. No cambió nada.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 36. .env apuntando a la IP del ordenador para probar en el móvil
- **Fecha:** 2026-11-30
- **Prompt:**
  > vale, pues cambia eso que dices del .env
- **Qué hizo:** Cambió en `.env` `VITE_API_URL=http://localhost:3001` por `VITE_API_URL=http://192.168.1.54:3001`, la IP del ordenador en la wifi. Comprobó que `.env` sigue ignorado por git (no se sube) y que json-server responde por esa IP (HTTP 200). Recordó que hay que reiniciar `npm.cmd run dev -- --host` para que Vite lea el `.env` nuevo, y que al acabar conviene volver a `localhost`.
- **Archivos tocados:** `.env` (no se sube), `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 37. ¿Pasa algo por dejar el .env con la IP?
- **Fecha:** 2026-11-30
- **Prompt:**
  > ya lo he probado, hay algun problema con dejarlo asi?
- **Qué hizo:** Comprobó que `.env` sigue ignorado por git y que `.env.example` (el que se sube) sigue con `localhost:3001`, así que a la entrega no le afecta. Explicó los inconvenientes de dejarlo así en local: la IP la da el router y puede cambiar, en otra wifi «My recipes» fallaría con «Couldn't reach the recipes API», y con `--host` cualquiera en la misma wifi puede ver la app y añadir recetas. Recomendó volver a `localhost` cuando no esté probando en el móvil. No cambió nada.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 38. Volver a localhost en el .env
- **Fecha:** 2026-11-30
- **Prompt:**
  > vale, vuelve a poner localhost
- **Qué hizo:** Volvió a poner `VITE_API_URL=http://localhost:3001` en `.env` y comprobó que el archivo queda idéntico a `.env.example`. Recordó reiniciar `npm.cmd run dev` (ya sin `--host`) para que Vite lea el cambio.
- **Archivos tocados:** `.env` (no se sube), `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 39. Paso 7: auditoría de accesibilidad y contraste
- **Fecha:** 2026-11-30
- **Prompt:**
  > vamos a terminar el 7
- **Qué hizo:** Instaló `axe-core` (la librería de auditoría que usan las DevTools de Chrome) en la carpeta temporal y escribió un script que, con Chrome sin ventana, la pasa por la portada, los resultados, el modal y el formulario enviado vacío para que salgan los errores. Lo hizo en los dos temas y a 360 y 1280 px. El envío vacío no llega al servidor porque Zod lo bloquea. El mismo script recorre la página con Tab mirando el contorno de foco, abre el modal con el teclado, mide los objetivos táctiles y prueba con «reducir movimiento» activado.
  - **Encontrado y arreglado:**
    1. **El modal (heredado de la M4) no metía el foco dentro, y Tab seguía por la página de detrás.** Pasó a usar el elemento nativo `<dialog>` con `showModal()`: el navegador mete el foco dentro, vuelve inerte el fondo y cierra con Escape, así que sobra el `useEffect` que escuchaba el teclado. Al cerrar, el foco vuelve a la tarjeta que lo abrió. También desaparece el aviso de axe por `role="dialog"` en un `<article>`. **Me avisó de que esto cambia lógica del componente**, como pide el `CLAUDE.md`.
    2. Los `<summary>` de My recipes medían 24 px de alto; con `py-2.5` llegan a 44.
    3. Donde una letra cruza un renglón del papel rayado, el texto secundario bajaba a 4.44:1 y el tomate («Clear form») a 4.07:1. Bajó los renglones del 28% al 20% (quedan en 4.96 y 4.56) y recalculó el contorno del cuaderno como punto medio: `#676C69` pasa a `#6E726E`.
  - **Resultado final:** 0 violaciones de axe en los 16 casos. Foco visible de 3 px en todo lo que recibe Tab. En el modal, el foco entra, se queda dentro y vuelve a la tarjeta al cerrar. Nada interactivo mide menos de 44 px. Con «reducir movimiento» ni las fichas ni el sello se mueven. Los contrastes que axe no puede medir (título de madera y tiza, estrella sobre la foto, texto sobre los renglones) los calculó a mano y todos pasan AA. Comprobó con capturas que el modal nuevo se ve igual a 360 y 1280. Lint y build pasan.
- **Archivos tocados:** `src/components/DetalleReceta.jsx`, `src/components/ListaMisRecetas.jsx`, `src/index.css`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno. **Candidato para la autopsia:** el fallo de foco del modal venía de la M4 y no se vio hasta auditar con axe y con el teclado.

---

## 40. Explicación del paso 8 (bonus de animación)
- **Fecha:** 2026-11-30
- **Prompt:**
  > explicame primero el paso 8
- **Qué hizo:** Explicó qué pide el bonus: `@keyframes` dentro de `@theme`, la animación registrada como token `--animate-*` (que genera la clase `animate-*`) y su uso con `motion-safe:`, para que quien tenga activado «reducir movimiento» no la vea. Propuso tres animaciones con el estilo de la app (el cartel que se cuelga, las fichas que entran una tras otra y el sello que se estampa) y recomendó las dos primeras. No cambió nada.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Pendiente de que elija.

---

## 41. Probar las animaciones B y C en el muestrario
- **Fecha:** 2026-11-30
- **Prompt:**
  > en tu web haz la b y la c
- **Qué hizo:** Añadió al muestrario (Artifact) la sección «Animaciones de entrada (bonus)». **B**: seis fichas que suben 1rem y aparecen en 0.5 s, cada una 80 ms después de la anterior (`@keyframes entrada`). **C**: el sello «Surprise me» llega grande, transparente y girado, se aplasta un poco al «golpear», rebota y se queda girado −8° (`@keyframes estampar`). Cada demo tiene un botón «Repetir» y las dos se desactivan con «reducir movimiento», como hará `motion-safe:` en la app. No tocó la app.
- **Archivos tocados:** `PROMPTS.md` (el muestrario está fuera del repo).
- **Cambios / rechazos:** Pedí ver la B y la C (no la A, que era la recomendada junto con la B).

---

## 42. Paso 8: animaciones A (cartel que se cuelga) y B (fichas en cascada)
- **Fecha:** 2026-11-30
- **Prompt:**
  > vale, pues nos quedamos con la a y la b
- **Qué hizo:**
  - En `@theme` (`src/index.css`): dos `@keyframes` **dentro de `@theme`** y registrados como tokens, `--animate-colgar` y `--animate-entrada`, que generan las clases `animate-colgar` y `animate-entrada` (es lo que pide el bonus). **colgar** (1 s): el cartel baja 1.5rem mientras aparece y se balancea (3°, −1.5°, 0.75°) hasta quedarse quieto. **entrada** (0.5 s): sube 1rem mientras aparece.
  - Usó `animation-fill-mode: backwards` y no `both`: con `both`, la animación se quedaría con el `translate` final y anularía el `hover:-translate-y-1` de las fichas.
  - `App.jsx`: el contenedor del cartel lleva `origin-top motion-safe:animate-colgar`, de modo que gira desde el borde de arriba, como algo colgado. En oscuro, la pizarra hace el mismo movimiento.
  - `TarjetaReceta.jsx` y `ListaMisRecetas.jsx`: las fichas llevan `motion-safe:animate-entrada` y reciben su `posicion` de la lista. El retraso va en `style` con un ayudante nuevo, `retrasoEntrada(posicion)` en `estilos.js`: 80 ms por posición con tope en 8, para que en una lista larga la última no tarde segundos. En Tailwind, `delay-*` solo vale para transiciones.
  - Lo comprobó en Chrome sin ventana: el cartel ya se balancea a los 250 ms; las fichas tienen retrasos de 0, 80, 160… hasta 640 ms; al acabar la animación, la ficha se sigue levantando con el ratón (−4 px); y con «reducir movimiento» las dos animaciones quedan en `none`. Lint y build pasan.
- **Archivos tocados:** `src/index.css`, `src/App.jsx`, `src/estilos.js`, `src/components/ListaRecetas.jsx`, `src/components/TarjetaReceta.jsx`, `src/components/ListaMisRecetas.jsx`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Vi la B y la C en el muestrario y al final elegí la A y la B. Descarté la C (el sello que se estampa).

---

## 43. Paso 9: README y cierre
- **Fecha:** 2026-11-30
- **Prompt:**
  > sí, haz el paso 9
- **Qué hizo:**
  - **README.md reescrito entero.** El borrador era del proyecto base: hablaba de una landing «por decidir» y de oxlint. Secciones: qué es y qué cambia respecto a la M4 (tabla), cómo se ve en móvil, escritorio y oscuro, cómo arrancar (con el truco de `npm.cmd` para PowerShell), estructura de carpetas, sistema de diseño (dirección visual, tabla de colores, qué tonos valen para texto con su contraste en los dos temas, casos calculados a mano, tipografía, radios, sombras, espaciado y utilidades propias), breakpoints y por qué, dónde se usa Flex y dónde Grid, modo oscuro, accesibilidad, bonus, **Uso de IA** (Claude en el chat y Claude Code, los dos Opus 5.5, separando lo que hizo la IA de lo que decidí yo, con enlace a este registro) y **Autopsia** (el color del foco: la IA lo puso en tomate, se confundía con el rojo de error; la alternativa descartada era dejarlo porque pasaba el contraste).
  - No enlazó el muestrario de claude.ai porque es privado y el profesor no podría abrirlo.
  - Revisó `db.json`: no ha cambiado desde la M4. Tiene la receta de prueba y la receta corrupta a propósito del bonus de la M4, y se deja así.
  - Comprobación final: lint y build pasan; no hay `tailwind.config.js`, `postcss.config.js`, `.oxlintrc.json`, `App.css`, `@apply` ni `@tailwind`; no queda oxlint en las dependencias; `name` es `m5`; `.env` y `node_modules/` están ignorados y no hay `dist/`. Marcó el paso 9 en el `CLAUDE.md`.
- **Archivos tocados:** `README.md`, `CLAUDE.md`, `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---

## 44. Cómo ver el README con formato
- **Fecha:** 2026-11-30
- **Prompt:**
  > como hago para que el reedme se vea ejecutado
- **Qué hizo:** Explicó cómo ver el README con formato (renderizado): la vista previa de Markdown de VS Code (Ctrl+Shift+V, o Ctrl+K y luego V para verla al lado) y GitHub, que lo muestra con formato al hacer push de la rama `M5`. No cambió nada.
- **Archivos tocados:** `PROMPTS.md`.
- **Cambios / rechazos:** Ninguno.

---
