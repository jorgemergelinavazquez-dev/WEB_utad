import { render, screen } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import { describe, expect, it, vi } from 'vitest';
import { EnlaceNav } from './EnlaceNav';

// La ruta actual la da Next; fuera de Next se simula (es la frontera, no lo que se prueba).
vi.mock('next/navigation', () => ({ usePathname: vi.fn() }));

const enRuta = (ruta: string) => vi.mocked(usePathname).mockReturnValue(ruta);

describe('EnlaceNav', () => {
  it.each([
    ['la propia ruta', '/recetas'],
    ['una subruta (el detalle de una receta)', '/recetas/52772-teriyaki-chicken-casserole'],
  ])('marca la pestaña como actual (aria-current="page") en %s', (_caso, ruta) => {
    enRuta(ruta);
    render(<EnlaceNav href="/recetas">Recipes</EnlaceNav>);
    expect(screen.getByRole('link', { name: 'Recipes' })).toHaveAttribute('aria-current', 'page');
  });

  it.each([
    ['otra sección', '/favoritas'],
    ['una ruta que solo empieza igual', '/recetas-antiguas'],
  ])('no la marca en %s', (_caso, ruta) => {
    enRuta(ruta);
    render(<EnlaceNav href="/recetas">Recipes</EnlaceNav>);
    const enlace = screen.getByRole('link', { name: 'Recipes' });
    expect(enlace).not.toHaveAttribute('aria-current');
    expect(enlace).toHaveAttribute('href', '/recetas');
  });
});
