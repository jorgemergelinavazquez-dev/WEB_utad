// @vitest-environment node
import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Receta } from '@/lib/mealdb-transformar';

// TEST DE REGRESIÓN (paso 6). Con TheMealDB caído, el layout de /recetas
// lanzaba el error del catálogo y error.tsx tapaba también /recetas/abc (500 en
// vez de 404) y el detalle de las recetas. El resumen es un adorno: si el
// catálogo falla, no pinta nada.
//
// ResumenCatalogo es un Server Component async: React Testing Library no lo pinta,
// pero se puede llamar como una función y convertir lo que devuelve en HTML.

const pedirCatalogo = vi.fn<() => Promise<Receta[]>>();
vi.mock('@/lib/mealdb', () => ({ pedirCatalogo }));

const { ResumenCatalogo } = await import('./ResumenCatalogo');

const receta = (id: string, origen: string | null): Receta => ({
  id,
  nombre: id,
  imagen: '',
  categoria: 'Side',
  origen,
  instrucciones: '',
  ingredientes: [],
});

describe('ResumenCatalogo', () => {
  it('si TheMealDB falla, no pinta nada (y no lanza el error hacia la página)', async () => {
    pedirCatalogo.mockRejectedValueOnce(new Error("Couldn't reach TheMealDB."));
    await expect(ResumenCatalogo()).resolves.toBeNull();
  });

  it('cuenta recetas y cocinas distintas, sin contar «Unknown» ni las que no tienen origen', async () => {
    pedirCatalogo.mockResolvedValueOnce([
      receta('1', 'Italian'),
      receta('2', 'Italian'),
      receta('3', 'Japanese'),
      receta('4', 'Unknown'),
      receta('5', null),
    ]);
    const html = renderToStaticMarkup((await ResumenCatalogo())!);
    expect(html).toContain('5 recipes from 2 cuisines');
  });
});
