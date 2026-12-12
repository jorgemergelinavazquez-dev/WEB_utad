import { describe, expect, it, vi } from 'vitest';
import type { Receta } from '@/lib/mealdb-transformar';

const pedirRecetaAleatoria = vi.fn<() => Promise<Receta | null>>();
vi.mock('@/lib/mealdb', () => ({ pedirRecetaAleatoria }));
const { default: RecetaAleatoria } = await import('./page');

describe('/recetas/aleatoria («Surprise me»)', () => {
  // 307 (temporal) y no 308: la próxima vez esta URL tiene que llevar a OTRA receta.
  it('redirige con un 307 a la página de la receta que ha tocado', async () => {
    pedirRecetaAleatoria.mockResolvedValueOnce({
      id: '53049',
      nombre: 'Apam balik',
      imagen: 'https://x.test/a.jpg',
      categoria: 'Dessert',
      origen: 'Malaysian',
      instrucciones: '',
      ingredientes: [],
    });
    await expect(RecetaAleatoria()).rejects.toMatchObject({ digest: 'NEXT_REDIRECT;replace;/recetas/53049-apam-balik;307;' });
  });

  it('si TheMealDB no devuelve ninguna, lanza un error (lo recoge error.tsx)', async () => {
    pedirRecetaAleatoria.mockResolvedValueOnce(null);
    await expect(RecetaAleatoria()).rejects.toThrow('TheMealDB did not return a random recipe.');
  });
});
