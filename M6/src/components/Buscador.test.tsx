import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Buscador } from './Buscador';

describe('Buscador', () => {
  // Buscar NO quita los filtros: viajan como campos ocultos en el mismo <form method="get">.
  it('envía a /recetas el texto escrito y los filtros que hay puestos', () => {
    render(
      <Buscador
        textoInicial="pie"
        camposOcultos={[
          ['ingrediente', 'pasta'],
          ['ingrediente', 'pork'],
          ['dieta', 'vegan'],
        ]}
      />,
    );
    const formulario = screen.getByRole('search');
    expect(formulario).toHaveAttribute('action', '/recetas');
    expect(formulario).toHaveAttribute('method', 'get');
    expect(formulario).toHaveFormValues({ q: 'pie', ingrediente: ['pasta', 'pork'], dieta: 'vegan' });
  });

  it('sin filtros solo manda el texto, y «Surprise me» lleva a la receta aleatoria', () => {
    render(<Buscador />);
    expect(screen.getByRole('search')).toHaveFormValues({ q: '' });
    expect(screen.getByRole('searchbox', { name: 'Dish name' })).toHaveValue('');
    expect(screen.getByRole('link', { name: /surprise me/i })).toHaveAttribute('href', '/recetas/aleatoria');
  });
});
