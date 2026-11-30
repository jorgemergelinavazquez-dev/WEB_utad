# Notas del andamio

Scripts de `package.json`:

- `npm run dev`: arranca el servidor de desarrollo de Vite, que recarga al guardar. No comprueba los tipos (eso lo hacen el editor y el build).
- `npm run build`: primero `tsc` comprueba los tipos y, si no hay errores, Vite genera la versión final en `dist/`.
- `npm run preview`: sirve en local lo que hay en `dist/`.

`.gitignore`: lista lo que Git no debe subir. Aquí están `node_modules` (se recupera con `npm install`), `dist` (se regenera con el build), los logs y la configuración local del editor.

En `tsconfig.json` he cambiado `lib` a `ES2024` para que TypeScript conozca `Object.groupBy`.
