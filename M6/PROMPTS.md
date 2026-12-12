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

<!-- Claude Code: deja la lista de candidatos para la Autopsia siempre al final. -->

## Candidatos para la Autopsia
- **Revisar las opciones de `create-next-app` antes de ejecutarlo (entrada 1).** Pedí ver las opciones antes de crear el proyecto. La alternativa descartada era dejar que `create-next-app` usara sus valores recomendados o preguntara por su cuenta. La descarté porque, según los apuntes, Cache Components hace que la app funcione en `dev` pero falle en `build` (trampa 1). Al pedir la lista quedó explícito `--no-cache-components` y después se comprobó en `next.config.ts`.
