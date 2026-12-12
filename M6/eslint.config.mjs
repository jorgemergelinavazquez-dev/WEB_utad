import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Las fotos de TheMealDB se pintan con <img> normal: el componente
      // next/image queda fuera del temario de la asignatura. Siempre llevan alt
      // (vacío si el nombre de la receta ya está escrito al lado).
      "@next/next/no-img-element": "off",
      // const { email, ...publica } = receta: «email» se saca solo para quitarlo
      // del resto. ignoreRestSiblings hace que ese patrón no cuente como variable sin usar.
      "@typescript-eslint/no-unused-vars": ["warn", { ignoreRestSiblings: true }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
