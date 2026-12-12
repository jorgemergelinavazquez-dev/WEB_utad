import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { leerFiltros } from '@/lib/filtros';
import { PanelFiltros } from './PanelFiltros';

// PanelFiltros es un Server Component SÍNCRONO (no async): React Testing Library
// sí lo puede pintar. Pinta dos presentaciones (panel de escritorio y <details>
// de móvil); en jsdom no hay CSS, así que están las dos y se mira cada una por separado.
const escritorio = () => within(screen.getByRole('region', { name: 'Filters' }));
const movil = (container: HTMLElement) => container.querySelector('details')!;

describe('PanelFiltros', () => {
  it('cada chapa enlaza a la URL con los filtros que quedarían al pulsarla', () => {
    render(<PanelFiltros filtros={leerFiltros({ ingrediente: 'pasta', dieta: 'vegetarian' })} />);

    // Pulsar una elegida la quita…
    expect(escritorio().getByRole('link', { name: /pasta.*selected/i })).toHaveAttribute('href', '/recetas?dieta=vegetarian');
    // …y pulsar otra la añade a las que ya había (entre grupos se combinan).
    expect(escritorio().getByRole('link', { name: /breakfast/i })).toHaveAttribute(
      'href',
      '/recetas?ingrediente=pasta&tipo=breakfast&dieta=vegetarian',
    );
  });

  it('con una dieta elegida, las carnes se ven apagadas pero no son enlaces', () => {
    render(<PanelFiltros filtros={leerFiltros({ dieta: 'vegan' })} />);

    expect(escritorio().queryByRole('link', { name: /pork/i })).not.toBeInTheDocument();
    const pork = escritorio().getByText('Pork').closest('[aria-disabled]');
    expect(pork).toHaveAttribute('aria-disabled', 'true');
    expect(pork).toHaveTextContent(/not available with the chosen diet/i);
    // Lo que no es carne sigue siendo un enlace.
    expect(escritorio().getByRole('link', { name: /pasta/i })).toBeInTheDocument();
  });

  it('«Clear filters» lleva a /recetas, y en móvil el panel se abre solo si hay filtros', () => {
    const { container, unmount } = render(<PanelFiltros filtros={leerFiltros({ tipo: ['side', 'starter'] })} />);
    expect(escritorio().getByRole('link', { name: /clear filters/i })).toHaveAttribute('href', '/recetas');
    expect(movil(container)).toHaveAttribute('open');
    expect(within(movil(container)).getByText(/2 on/)).toBeInTheDocument();
    unmount();

    const sinFiltros = render(<PanelFiltros filtros={leerFiltros({})} />);
    expect(escritorio().queryByRole('link', { name: /clear filters/i })).not.toBeInTheDocument();
    expect(movil(sinFiltros.container)).not.toHaveAttribute('open');
  });
});
