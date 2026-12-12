import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CLAVE_FAVORITAS, parsearFavoritas } from '@/lib/favoritas';
import type { RecetaResumen } from '@/lib/mealdb-transformar';
import { BotonFavorito } from './BotonFavorito';

const teriyaki: RecetaResumen = {
  id: '52772',
  nombre: 'Teriyaki Chicken Casserole',
  imagen: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
  categoria: 'Chicken',
  origen: 'Japanese',
};

const guardadas = () => parsearFavoritas(localStorage.getItem(CLAVE_FAVORITAS) ?? '[]');

beforeEach(() => {
  localStorage.clear();
});
afterEach(() => {
  vi.restoreAllMocks();
});

describe('BotonFavorito', () => {
  // Se busca por rol y nombre, como lo encontraría un lector de pantalla.
  it('al pulsarlo queda pulsado y la receta se guarda; al pulsarlo otra vez se quita', async () => {
    const usuario = userEvent.setup();
    render(<BotonFavorito receta={teriyaki} />);
    const boton = screen.getByRole('button', { name: 'Save Teriyaki Chicken Casserole to favorites' });
    expect(boton).toHaveAttribute('aria-pressed', 'false');

    await usuario.click(boton);
    expect(boton).toHaveAttribute('aria-pressed', 'true');
    expect(guardadas().map((receta) => receta.id)).toEqual(['52772']);

    await usuario.click(boton);
    expect(boton).toHaveAttribute('aria-pressed', 'false');
    expect(guardadas()).toEqual([]);
  });

  // La ficha y el detalle de la misma receta tienen cada uno su botón: tienen que ir a la par.
  it('dos botones de la misma receta se actualizan a la vez', async () => {
    const usuario = userEvent.setup();
    render(
      <>
        <BotonFavorito receta={teriyaki} />
        <BotonFavorito receta={teriyaki} variante="detalle" />
      </>,
    );
    const [ficha, detalle] = screen.getAllByRole('button');

    await usuario.click(detalle);
    expect(ficha).toHaveAttribute('aria-pressed', 'true');
    expect(detalle).toHaveAttribute('aria-pressed', 'true');
  });

  // Modo incógnito estricto o almacenamiento lleno: la app no se rompe.
  it('si el navegador no deja leer ni guardar, el botón funciona sin romper y no marca nada', async () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('denied', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    const usuario = userEvent.setup();
    render(<BotonFavorito receta={teriyaki} />);
    const boton = screen.getByRole('button');

    await usuario.click(boton);
    expect(boton).toHaveAttribute('aria-pressed', 'false');
  });

  // Antes de hidratar el servidor no sabe si es favorita: el botón ocupa su sitio, pero no se ve.
  it('en el HTML del servidor el botón sale invisible (no una ☆ que luego cambie a ★)', () => {
    expect(renderToString(<BotonFavorito receta={teriyaki} />)).toMatch(/class="[^"]*\binvisible\b/);
    expect(renderToString(<BotonFavorito receta={teriyaki} variante="detalle" />)).toMatch(/class="[^"]*\binvisible\b/);
  });

  it('respeta lo que ya había guardado (por ejemplo, de la M5)', () => {
    localStorage.setItem(CLAVE_FAVORITAS, JSON.stringify([teriyaki]));
    render(<BotonFavorito receta={teriyaki} />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  });
});

describe('parsearFavoritas', () => {
  it('con un texto roto o que no es una lista devuelve [], y descarta entradas incompletas', () => {
    expect(parsearFavoritas('{roto')).toEqual([]);
    expect(parsearFavoritas('"hola"')).toEqual([]);
    expect(parsearFavoritas(JSON.stringify([teriyaki, { id: '1' }, null]))).toEqual([teriyaki]);
  });
});
