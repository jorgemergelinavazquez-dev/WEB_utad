// Añade a expect los matchers del DOM (toBeInTheDocument, toHaveAttribute...).
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// React Testing Library solo desmonta lo pintado tras cada test si Vitest tiene
// globals: true. Aquí no (los tests importan describe/it/expect), así que se
// hace a mano: si no, lo pintado en un test seguiría en el siguiente.
afterEach(() => {
  cleanup();
});
