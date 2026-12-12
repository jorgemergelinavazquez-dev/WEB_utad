import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { SCRIPT_TEMA } from '@/lib/tema';

// next/font solo funciona compilado por Next (descarga las fuentes al compilar).
// En el test se sustituye por lo que devuelve: el nombre de la variable CSS.
vi.mock('next/font/google', () => ({
  Fraunces: () => ({ variable: 'fuente-fraunces' }),
  DM_Sans: () => ({ variable: 'fuente-dm-sans' }),
}));
vi.mock('next/navigation', () => ({ usePathname: () => '/favoritas' }));
const { default: RootLayout, metadata } = await import('./layout');

// El layout raíz pinta <html> y <body>: se convierte a HTML como haría el servidor.
const html = renderToStaticMarkup(
  <RootLayout {...({ params: Promise.resolve({}) } as unknown as LayoutProps<'/'>)}>
    <p>contenido de la página</p>
  </RootLayout>,
);

describe('Layout raíz', () => {
  it('pinta <html lang="en"> con las fuentes y el script anti-parpadeo en el <head>', () => {
    expect(html).toMatch(/^<html lang="en" class="fuente-fraunces fuente-dm-sans /);
    // El script va tal cual (sin escapar) para que el navegador lo ejecute antes de pintar.
    expect(html).toContain(`<head><script>${SCRIPT_TEMA}</script>`);
  });

  it('envuelve cada página con la cabecera (marca, tema y navegación) y el pie', () => {
    // Se lee el HTML como lo leería el navegador, para no depender del orden de los atributos.
    const documento = new DOMParser().parseFromString(html, 'text/html');
    expect(documento.querySelector('main')?.innerHTML).toBe('<p>contenido de la página</p>');
    // (Ese documento no tiene ventana, así que se comprueba con texto y atributos, sin jest-dom.)
    expect(documento.querySelector('header a[href="/"]')?.textContent).toBe('Recipe Box');
    expect(documento.querySelector('header button')).not.toBeNull(); // BotonTema
    const pestanas = [...documento.querySelectorAll('nav[aria-label="Main"] a')];
    expect(pestanas.map((a) => a.getAttribute('href'))).toEqual(['/recetas', '/favoritas', '/mis-recetas']);
    expect(documento.querySelector('nav a[aria-current="page"]')?.getAttribute('href')).toBe('/favoritas');
    expect(documento.querySelector('footer a')?.getAttribute('href')).toBe('https://www.themealdb.com');
  });

  it('las páginas solo ponen su parte del título: «Flan · Recipe Box»', () => {
    expect(metadata.title).toEqual({ default: 'Recipe Box', template: '%s · Recipe Box' });
  });
});
