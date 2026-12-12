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
  },
});
