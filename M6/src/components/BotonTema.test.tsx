import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CLAVE_TEMA } from '@/lib/tema';
import { BotonTema } from './BotonTema';

const temaDeHtml = () => document.documentElement.dataset.tema;

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.tema;
  vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: false }))); // sistema en claro
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('BotonTema', () => {
  it('al pulsarlo cambia el tema de <html> y lo guarda en JSON (con comillas, como en la M4/M5)', async () => {
    const usuario = userEvent.setup();
    render(<BotonTema />);
    expect(temaDeHtml()).toBe('claro');

    await usuario.click(screen.getByRole('button'));
    expect(temaDeHtml()).toBe('oscuro');
    expect(localStorage.getItem(CLAVE_TEMA)).toBe('"oscuro"');

    await usuario.click(screen.getByRole('button'));
    expect(temaDeHtml()).toBe('claro');
    expect(localStorage.getItem(CLAVE_TEMA)).toBe('"claro"');
  });

  // En desarrollo React vuelve a montar <html> y borra el data-tema del script del <head>.
  it('al montarse vuelve a poner el tema guardado en <html>', () => {
    localStorage.setItem(CLAVE_TEMA, '"oscuro"');
    render(<BotonTema />);
    expect(temaDeHtml()).toBe('oscuro');
  });

  it('si no se puede guardar (modo incógnito estricto), el tema cambia igualmente', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('full', 'QuotaExceededError');
    });
    const usuario = userEvent.setup();
    render(<BotonTema />);

    await usuario.click(screen.getByRole('button'));
    expect(temaDeHtml()).toBe('oscuro');
  });

  // Las dos etiquetas están en el HTML y el CSS (dark:) enseña la que toca: así sale
  // bien antes de hidratar. Cada una dice el tema actual y la acción.
  it('trae las dos etiquetas accesibles; el CSS elige cuál se ve', () => {
    render(<BotonTema />);
    const boton = screen.getByRole('button');
    expect(boton).toHaveTextContent('Light theme, switch to dark');
    expect(boton).toHaveTextContent('Dark theme, switch to light');
  });
});
