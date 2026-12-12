import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CLAVE_TEMA, leerTemaPreferido, SCRIPT_TEMA } from './tema';

// jsdom no trae matchMedia: se simula la preferencia del sistema operativo.
const sistemaOscuro = (oscuro: boolean) => vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: oscuro })));

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.tema;
});
afterEach(() => {
  vi.unstubAllGlobals();
});

describe('leerTemaPreferido', () => {
  it('manda lo guardado (en JSON, como en la M4/M5) aunque el sistema diga otra cosa', () => {
    sistemaOscuro(true);
    localStorage.setItem(CLAVE_TEMA, '"claro"');
    expect(leerTemaPreferido()).toBe('claro');
  });

  it.each([
    ['nada guardado', null],
    ['un valor que no es un tema', '"azul"'],
    ['un texto que no es JSON', 'oscuro sin comillas'],
  ])('con %s usa el tema del sistema', (_caso, guardado) => {
    if (guardado !== null) localStorage.setItem(CLAVE_TEMA, guardado);
    sistemaOscuro(true);
    expect(leerTemaPreferido()).toBe('oscuro');
    sistemaOscuro(false);
    expect(leerTemaPreferido()).toBe('claro');
  });
});

// El <script> del <head> es TEXTO (no la función de arriba): si alguien cambia una
// regla en un sitio y no en el otro, el tema de antes de hidratar y el de después
// no coincidirían. Aquí se ejecuta ese texto de verdad y se compara con la función.
describe('SCRIPT_TEMA (el script anti-parpadeo del <head>)', () => {
  it.each([
    ['"oscuro"', false],
    ['"claro"', true],
    ['"azul"', true],
    [null, false],
  ])('con «%s» guardado (sistema oscuro: %s) pone en <html> lo mismo que leerTemaPreferido', (guardado, oscuro) => {
    if (guardado !== null) localStorage.setItem(CLAVE_TEMA, guardado);
    sistemaOscuro(oscuro);

    new Function(SCRIPT_TEMA)();

    expect(document.documentElement.dataset.tema).toBe(leerTemaPreferido());
  });
});
