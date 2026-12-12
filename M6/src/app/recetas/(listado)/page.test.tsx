import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Receta } from '@/lib/mealdb-transformar';

// Frontera: TheMealDB. La página, los filtros y los componentes se ejecutan de verdad.
const pedirCatalogo = vi.fn<() => Promise<Receta[]>>();
vi.mock('@/lib/mealdb', () => ({ pedirCatalogo }));
const { default: Listado, generateMetadata } = await import('./page');

const receta = (id: string, nombre: string, categoria: string, ingredientes: string[] = []): Receta => ({
  id,
  nombre,
  imagen: `https://x.test/${id}.jpg`,
  categoria,
  origen: null,
  instrucciones: '',
  ingredientes: ingredientes.map((nombre, i) => ({ posicion: i + 1, nombre, medida: '' })),
});
const CATALOGO = [
  receta('1', 'Pasta al pomodoro', 'Pasta', ['Spaghetti', 'Tomatoes']),
  receta('2', 'Pork chops', 'Pork', ['Pork']),
  receta('3', 'Flan', 'Dessert', ['Eggs', 'Milk']),
];

// En Next 16 searchParams es una Promise: así la recibe la página de verdad.
const props = (busqueda: Record<string, string | string[]>) =>
  ({ params: Promise.resolve({}), searchParams: Promise.resolve(busqueda) }) as unknown as PageProps<'/recetas'>;
const pintar = async (busqueda: Record<string, string | string[]> = {}) => render(await Listado(props(busqueda)));

beforeEach(() => {
  pedirCatalogo.mockResolvedValue(CATALOGO);
});

describe('/recetas (listado)', () => {
  it('sin filtros enseña todo el catálogo con su contador', async () => {
    await pintar();
    expect(screen.getByRole('heading', { level: 1, name: 'All recipes' })).toBeInTheDocument();
    expect(screen.getByText('3 recipes')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.queryByRole('link', { name: /show more/i })).not.toBeInTheDocument();
  });

  it('con ?q= y filtros los combina, y el buscador conserva los filtros para la siguiente búsqueda', async () => {
    await pintar({ q: 'po', ingrediente: 'pork' });
    expect(screen.getByRole('heading', { level: 1, name: 'Results for “po”' })).toBeInTheDocument();
    expect(screen.getByText('1 recipe')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Pork chops' })).toBeInTheDocument();
    expect(screen.getByRole('search')).toHaveFormValues({ q: 'po', ingrediente: 'pork' });
  });

  it('el buscador también conserva el tipo de comida y la dieta', async () => {
    await pintar({ q: 'fl', tipo: 'dessert', dieta: 'vegetarian' });
    expect(screen.getByRole('search')).toHaveFormValues({ q: 'fl', tipo: 'dessert', dieta: 'vegetarian' });
    expect(screen.getByRole('heading', { name: 'Flan' })).toBeInTheDocument();
  });

  it('dice por qué no hay resultados: por la búsqueda o por los filtros', async () => {
    const { unmount } = await pintar({ q: 'zzz' });
    expect(screen.getByText(/no recipes called “zzz” with these filters/i)).toBeInTheDocument();
    unmount();

    await pintar({ tipo: 'dessert', ingrediente: 'pork' });
    expect(screen.getByRole('heading', { level: 1, name: 'Filtered recipes' })).toBeInTheDocument();
    expect(screen.getByText(/no recipes match all these filters/i)).toBeInTheDocument();
  });

  it('enseña 48 y un «Show more» que pide 48 más manteniendo los filtros', async () => {
    pedirCatalogo.mockResolvedValue(Array.from({ length: 60 }, (_, i) => receta(String(i), `Receta ${i}`, 'Side')));
    await pintar({ tipo: 'side' });
    expect(screen.getAllByRole('article')).toHaveLength(48);
    expect(screen.getByRole('link', { name: 'Show more (12 left)' })).toHaveAttribute('href', '/recetas?tipo=side&mostrar=96');
  });

  it('pone en la pestaña lo que se está viendo', async () => {
    expect(await generateMetadata(props({ q: 'pie' }))).toEqual({ title: '“pie”' });
    expect(await generateMetadata(props({ dieta: 'vegan' }))).toEqual({ title: 'Filtered recipes' });
    expect(await generateMetadata(props({}))).toEqual({ title: 'All recipes' });
  });
});
