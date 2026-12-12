import { render, screen, within } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Receta } from '@/lib/mealdb-transformar';

// Frontera: TheMealDB. notFound() y permanentRedirect() son los de Next de verdad:
// lanzan un error con un «digest» que Next convierte en 404 o en 308.
const pedirReceta = vi.fn<(id: string) => Promise<Receta | null>>();
vi.mock('@/lib/mealdb', () => ({ pedirReceta }));
const { default: PaginaReceta, generateMetadata } = await import('./page');

const teriyaki: Receta = {
  id: '52772',
  nombre: 'Teriyaki Chicken Casserole',
  imagen: 'https://x.test/teriyaki.jpg',
  categoria: 'Chicken',
  origen: 'Japanese',
  instrucciones: 'Preheat oven to 350° F.\nMix everything.',
  ingredientes: [
    { posicion: 1, nombre: 'soy sauce', medida: '3/4 cup' },
    { posicion: 2, nombre: 'water', medida: '1/2 cup' },
  ],
};

const props = (slug: string) =>
  ({ params: Promise.resolve({ slug }) }) as unknown as PageProps<'/recetas/[slug]'>;

// Devuelve lo que lanzó la promesa (o falla si no lanzó nada).
async function errorDe(promesa: Promise<unknown>) {
  try {
    await promesa;
  } catch (error) {
    return error as Error & { digest?: string };
  }
  throw new Error('La página no lanzó nada');
}

beforeEach(() => {
  pedirReceta.mockReset();
  pedirReceta.mockImplementation(async (id) => (id === '52772' ? teriyaki : null));
});

describe('/recetas/[slug] (ruta dinámica)', () => {
  it('con el slug correcto pinta el detalle: nombre, ingredientes, favorito y enlace a su categoría', async () => {
    render(await PaginaReceta(props('52772-teriyaki-chicken-casserole')));

    expect(screen.getByRole('heading', { level: 1, name: 'Teriyaki Chicken Casserole' })).toBeInTheDocument();
    const ingredientes = screen.getByRole('heading', { name: 'Ingredients (2)' }).nextElementSibling as HTMLElement;
    expect(within(ingredientes).getAllByRole('listitem')[0]).toHaveTextContent('soy sauce3/4 cup');
    expect(screen.getByRole('button', { name: /favorite/i })).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('link', { name: /more chicken recipes/i })).toHaveAttribute('href', '/recetas?ingrediente=chicken');
    expect(screen.getByRole('link', { name: 'Chicken' })).toHaveAttribute('href', '/recetas?ingrediente=chicken');
    expect(screen.getByText('Japanese')).toBeInTheDocument();
  });

  it('con un nombre equivocado (o solo el id) redirige con un 308 a la URL buena', async () => {
    for (const slug of ['52772-loquesea', '52772']) {
      const error = await errorDe(PaginaReceta(props(slug)));
      expect(error.digest).toBe('NEXT_REDIRECT;replace;/recetas/52772-teriyaki-chicken-casserole;308;');
    }
  });

  it('un id que TheMealDB no conoce da 404', async () => {
    const error = await errorDe(PaginaReceta(props('99999999-no-existe')));
    expect(error.digest).toBe('NEXT_HTTP_ERROR_FALLBACK;404');
  });

  // Ni siquiera se pregunta a TheMealDB: el slug no trae id.
  it('un slug sin id da 404 sin hacer ninguna petición', async () => {
    const error = await errorDe(PaginaReceta(props('abc')));
    expect(error.digest).toBe('NEXT_HTTP_ERROR_FALLBACK;404');
    expect(pedirReceta).not.toHaveBeenCalled();
  });

  it('el título de la pestaña es el nombre de la receta (y si no existe, lo dice)', async () => {
    expect(await generateMetadata(props('52772-teriyaki-chicken-casserole'))).toMatchObject({
      title: 'Teriyaki Chicken Casserole',
      description: 'Chicken recipe from Japanese: 2 ingredients.',
      openGraph: { images: ['https://x.test/teriyaki.jpg'] },
    });
    pedirReceta.mockResolvedValueOnce({ ...teriyaki, origen: null });
    expect((await generateMetadata(props('52772')))?.description).toBe('Chicken recipe: 2 ingredients.');
    expect(await generateMetadata(props('abc'))).toEqual({ title: 'Recipe not found' });
  });
});
