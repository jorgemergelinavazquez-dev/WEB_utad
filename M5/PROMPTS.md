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
