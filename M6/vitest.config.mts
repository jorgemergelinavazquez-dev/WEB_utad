import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Configuración de los tests (Unidad 7). Next.js no usa este archivo: solo Vitest.
export default defineConfig({
  // react: para entender JSX en los tests de componentes.
  plugins: [react()],
  // Para que '@/lib/slug' funcione igual que en Next (alias "@/*" de tsconfig.json).
  // Vite 8 lo hace solo; antes hacía falta el plugin vite-tsconfig-paths.
  resolve: { tsconfigPaths: true },
  test: {
    // jsdom simula un navegador (document, localStorage...) para React Testing Library.
    // Los tests de Route Handlers lo cambian a 'node' con un comentario arriba del archivo.
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    // npm run test:coverage → qué líneas de src/ no ejecuta ningún test.
    // Sirve para encontrar agujeros, no como nota: ejecutar no es comprobar (U7 §11).
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['**/*.test.*'],
      reporter: ['text'],
      // Todo src/ está al 100 %: si un cambio deja código sin ejecutar por ningún
      // test, `npm run test:coverage` falla. Ojo: es un detector de agujeros, no un
      // certificado (U7 §11); cada test se comprobó además con mutaciones.
      thresholds: { statements: 100, branches: 100, functions: 100, lines: 100 },
    },
  },
});
