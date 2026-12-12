import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Inicio from './page';
import PaginaNoEncontrada, { metadata as metadataNoEncontrada } from './not-found';
import RecetaNoEncontrada, { metadata as metadataRecetaNoEncontrada } from './recetas/[slug]/not-found';
import CargandoListado from './recetas/(listado)/loading';
import PaginaFavoritas, { metadata as metadataFavoritas } from './favoritas/page';
import LayoutMisRecetas from './mis-recetas/layout';
import PaginaMisRecetas, { metadata as metadataMisRecetas } from './mis-recetas/page';

// El resumen del catálogo (async, pide a TheMealDB) se sustituye por uno fijo: aquí
// solo se comprueba que el layout de /recetas coloca el resumen y la página.
vi.mock('@/components/ResumenCatalogo', () => ({ ResumenCatalogo: () => <p>791 recipes from 37 cuisines</p> }));
const { default: LayoutRecetas } = await import('./recetas/layout');

afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
});

// Las páginas y layouts SÍNCRONOS se pintan como cualquier componente.
describe('páginas y layouts sin datos del servidor', () => {
  it('portada: el cartel con el nombre (h1) y el buscador', () => {
    render(<Inicio />);
    expect(screen.getByRole('heading', { level: 1, name: 'Recipe Box' })).toBeInTheDocument();
    expect(screen.getByRole('search')).toHaveAttribute('action', '/recetas');
  });

  it('404 general: explica que no existe y ofrece salidas', () => {
    render(<PaginaNoEncontrada />);
    expect(screen.getByRole('heading', { level: 1, name: /isn’t on the menu/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Browse recipes' })).toHaveAttribute('href', '/recetas');
    expect(metadataNoEncontrada.title).toBe('Page not found');
  });

  // Al llamar a notFound() Next descarta el generateMetadata de la página: el título va aquí.
  it('404 de receta: su propio título y salidas (incluida «Surprise me»)', () => {
    render(<RecetaNoEncontrada />);
    expect(screen.getByRole('heading', { level: 1, name: 'This recipe doesn’t exist' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /surprise me/i })).toHaveAttribute('href', '/recetas/aleatoria');
    expect(metadataRecetaNoEncontrada.title).toBe('Recipe not found');
  });

  it('loading del listado: un esqueleto que el lector de pantalla anuncia como «cargando»', () => {
    render(<CargandoListado />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading recipes…');
  });

  it('layout de /recetas: el resumen del catálogo encima de cada página', () => {
    render(<LayoutRecetas {...({ params: Promise.resolve({}) } as unknown as LayoutProps<'/recetas'>)}>
      <h1>página</h1>
    </LayoutRecetas>);
    expect(screen.getByText('791 recipes from 37 cuisines')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'página' })).toBeInTheDocument();
  });

  it('/favoritas: título, aviso de que solo están en este navegador, y la lista', () => {
    localStorage.setItem(
      'recetario:favoritas',
      JSON.stringify([{ id: '1', nombre: 'Flan', imagen: 'https://x.test/f.jpg', categoria: 'Dessert', origen: null }]),
    );
    render(<PaginaFavoritas />);
    expect(screen.getByRole('heading', { level: 1, name: 'Favorites' })).toBeInTheDocument();
    expect(screen.getByText(/saved in this browser only/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Flan' })).toBeInTheDocument();
    expect(metadataFavoritas.title).toBe('Favorites');
  });

  // El layout monta el QueryClientProvider: sin él, el formulario y la lista no funcionarían.
  it('/mis-recetas: el layout da TanStack Query a la página, que coloca formulario plegable y lista', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => [] }));
    const conLayout = (pagina: ReactNode) => (
      <LayoutMisRecetas {...({ params: Promise.resolve({}) } as unknown as LayoutProps<'/mis-recetas'>)}>{pagina}</LayoutMisRecetas>
    );
    render(conLayout(<PaginaMisRecetas />));

    expect(screen.getByRole('heading', { level: 1, name: 'My recipes' })).toBeInTheDocument();
    expect(screen.getByText('+ Add recipe').closest('summary')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Share your recipe' })).toBeInTheDocument();
    expect(await screen.findByText(/no recipes yet/i)).toBeInTheDocument();
    expect(metadataMisRecetas.title).toBe('My recipes');
  });
});
