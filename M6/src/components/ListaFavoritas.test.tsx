import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it } from 'vitest';
import { CLAVE_FAVORITAS } from '@/lib/favoritas';
import type { RecetaResumen } from '@/lib/mealdb-transformar';
import { ContadorFavoritas } from './ContadorFavoritas';
import { ListaFavoritas } from './ListaFavoritas';

const teriyaki: RecetaResumen = { id: '52772', nombre: 'Teriyaki Chicken Casserole', imagen: 'https://x.test/t.jpg', categoria: 'Chicken', origen: 'Japanese' };
const flan: RecetaResumen = { id: '53322', nombre: 'Flan', imagen: 'https://x.test/f.jpg', categoria: 'Dessert', origen: null };

// Como en la app: la pestaña con su contador y la lista, a la vez.
const Pagina = () => (
  <>
    <a href="/favoritas">
      ★ Favorites
      <ContadorFavoritas />
    </a>
    <ListaFavoritas />
  </>
);
const pestana = () => screen.getByRole('link', { name: /★ favorites/i });

beforeEach(() => {
  localStorage.clear();
});

describe('ListaFavoritas y ContadorFavoritas', () => {
  it('sin favoritas: mensaje que explica cómo añadirlas y sin «(0)» en la pestaña', () => {
    render(<Pagina />);
    expect(screen.getByText(/no favorites yet/i)).toBeInTheDocument();
    expect(pestana()).toHaveTextContent(/^★ Favorites$/);
  });

  it('pinta cada favorita como una ficha que enlaza a su página, y el contador las cuenta', () => {
    localStorage.setItem(CLAVE_FAVORITAS, JSON.stringify([teriyaki, flan]));
    render(<Pagina />);

    const fichas = screen.getAllByRole('article');
    expect(fichas).toHaveLength(2);
    expect(within(fichas[0]).getByRole('link')).toHaveAttribute('href', '/recetas/52772-teriyaki-chicken-casserole');
    expect(within(fichas[0]).getByText('Japanese')).toBeInTheDocument();
    expect(pestana()).toHaveTextContent('★ Favorites (2)');
  });

  it('al quitar la estrella aquí, la ficha desaparece al momento y el contador baja', async () => {
    localStorage.setItem(CLAVE_FAVORITAS, JSON.stringify([teriyaki, flan]));
    const usuario = userEvent.setup();
    render(<Pagina />);

    await usuario.click(screen.getByRole('button', { name: 'Save Flan to favorites' }));

    expect(screen.queryByRole('heading', { name: 'Flan' })).not.toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(1);
    expect(pestana()).toHaveTextContent('★ Favorites (1)');
  });

  // El servidor no puede leer localStorage: mejor «cargando» que un «no tienes favoritas» falso.
  it('en el HTML del servidor enseña «Loading…» y ningún contador', () => {
    const html = renderToString(<Pagina />);
    expect(html).toContain('Loading your favorites');
    expect(html).not.toMatch(/No favorites yet|\(\d+\)/);
  });
});
