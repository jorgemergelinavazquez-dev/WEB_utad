import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ListaMisRecetas } from './ListaMisRecetas';

const receta = (id: string, nombre: string) => ({
  id,
  nombre,
  categoria: 'Side',
  dificultad: 'easy',
  dieta: 'none',
  tiempo: 10,
  raciones: 2,
  ingredientes: ['One', 'Two'],
  instrucciones: 'Just a recipe for the tests.',
  imagen: '',
  alergenos: [] as string[], // sin el tipo, TypeScript lo trata como «siempre vacío» (never[])
  creadaEn: '2026-12-12T20:00:00.000Z',
});

// Un «servidor» falso en memoria: GET devuelve la lista y DELETE borra de verdad,
// para comprobar que tras borrar la lista se vuelve a pedir y la receta ya no está.
function simularApi(iniciales: ReturnType<typeof receta>[]) {
  let recetas = [...iniciales];
  const fetch = vi.fn(async (url: string, opciones?: RequestInit) => {
    if (opciones?.method === 'DELETE') {
      recetas = recetas.filter((r) => !url.endsWith(r.id));
      return { ok: true, status: 204, json: async () => ({}) };
    }
    return { ok: true, status: 200, json: async () => recetas };
  });
  vi.stubGlobal('fetch', fetch);
  return fetch;
}

function renderizar() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return render(<ListaMisRecetas />, { wrapper });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ListaMisRecetas: lo que se pinta', () => {
  it('mientras carga lo dice, y luego enseña cada receta con sus datos', async () => {
    simularApi([
      {
        ...receta('1', 'Gazpacho'),
        raciones: 1,
        dieta: 'vegan',
        alergenos: ['nuts'],
        imagen: 'https://x.test/gazpacho.jpg',
      },
    ]);
    renderizar();

    expect(screen.getByRole('status')).toHaveTextContent(/loading your recipes/i);
    const ficha = await screen.findByRole('article');
    expect(within(ficha).getByRole('heading', { name: 'Gazpacho' })).toBeInTheDocument();
    expect(within(ficha).getByText(/side · easy · 10 min · 1 serving$/i)).toBeInTheDocument();
    expect(within(ficha).getByText(/vegan/i)).toBeInTheDocument();
    expect(within(ficha).getByRole('list', { name: 'Allergens' })).toHaveTextContent('Nuts');
    // alt="" (decorativa: el nombre ya está en el título) → no tiene rol img; se busca la etiqueta.
    expect(ficha.querySelector('img')).toHaveAttribute('src', 'https://x.test/gazpacho.jpg');
    expect(screen.getByRole('heading', { name: 'Shared recipes (1)' })).toBeInTheDocument();
  });

  // Solo se pintan imágenes http(s): un «javascript:» venido del servidor nunca llega a un <img>.
  it('sin foto (o con una que no es http) pone el dibujo de la olla, y sin alérgenos lo dice', async () => {
    simularApi([receta('1', 'Gazpacho')]);
    renderizar();
    const ficha = await screen.findByRole('article');
    expect(ficha.querySelector('img')).toBeNull();
    expect(within(ficha).getByText('No allergens listed.')).toBeInTheDocument();
    expect(within(ficha).getByText(/2 servings$/)).toBeInTheDocument();
  });

  it('sin recetas, invita a compartir la primera', async () => {
    simularApi([]);
    renderizar();
    expect(await screen.findByText(/no recipes yet/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Shared recipes' })).toBeInTheDocument();
  });

  // Bonus de la M4: la receta corrupta no rompe la lista; se avisa de cuántas se esconden.
  it('avisa de las recetas que llegan corruptas y pinta solo las buenas', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    simularApi([receta('1', 'Gazpacho'), { ...receta('2', 'Rota'), tiempo: 'twenty' } as never, { ...receta('3', 'Rota 2'), imagen: 'javascript:x' }]);
    renderizar();
    expect(await screen.findByText(/2 recipes were hidden because the data from the server is corrupted/i)).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(1);
    vi.restoreAllMocks();
  });

  it('con una sola receta corrupta, el aviso va en singular', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    simularApi([{ ...receta('2', 'Rota'), tiempo: 'twenty' } as never]);
    renderizar();
    expect(await screen.findByText(/1 recipe was hidden/i)).toBeInTheDocument();
    vi.restoreAllMocks();
  });

  // Tras borrar, la lista se vuelve a pedir (invalidateQueries): mientras llega, se avisa.
  it('mientras vuelve a pedir la lista tras un cambio, enseña «Updating…» sin quitar las fichas', async () => {
    let pedidas = 0;
    let terminar: (valor: unknown) => void = () => {};
    vi.stubGlobal(
      'fetch',
      vi.fn((_url: string, opciones?: RequestInit) => {
        if (opciones?.method === 'DELETE') return Promise.resolve({ ok: true, status: 204, json: async () => ({}) });
        pedidas++;
        return pedidas === 1
          ? Promise.resolve({ ok: true, status: 200, json: async () => [receta('1', 'Gazpacho'), receta('2', 'Salmorejo')] })
          : new Promise((resolver) => (terminar = resolver));
      }),
    );
    const usuario = userEvent.setup();
    renderizar();

    await usuario.click(await screen.findByRole('button', { name: 'Delete Gazpacho' }));
    await usuario.click(screen.getByRole('button', { name: 'Yes, delete' }));

    expect(await screen.findByText('Updating…')).toHaveAttribute('role', 'status');
    expect(screen.getAllByRole('article')).toHaveLength(2); // las fichas siguen mientras tanto
    terminar({ ok: true, status: 200, json: async () => [receta('2', 'Salmorejo')] });
    await vi.waitFor(() => expect(screen.queryByText('Updating…')).not.toBeInTheDocument());
    expect(screen.getAllByRole('article')).toHaveLength(1);
  });

  it('si el API falla al cargar, lo dice y «Try again» vuelve a pedir la lista', async () => {
    let falla = true;
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => (falla ? { ok: false, status: 500, json: async () => ({}) } : { ok: true, status: 200, json: async () => [receta('1', 'Gazpacho')] })),
    );
    const usuario = userEvent.setup();
    renderizar();

    expect(await screen.findByRole('alert')).toHaveTextContent(/HTTP 500/);
    falla = false;
    await usuario.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('heading', { name: 'Gazpacho' })).toBeInTheDocument();
  });
});

describe('ListaMisRecetas: borrar con confirmación dentro de la ficha', () => {
  it('pregunta antes de borrar: el foco va a «Keep it» y Escape cancela sin llamar al API', async () => {
    const fetch = simularApi([receta('1', 'Gazpacho')]);
    const usuario = userEvent.setup();
    renderizar();

    await usuario.click(await screen.findByRole('button', { name: 'Delete Gazpacho' }));

    const pregunta = screen.getByRole('group', { name: 'Delete Gazpacho?' });
    expect(within(pregunta).getByRole('button', { name: 'Keep it' })).toHaveFocus();

    await usuario.keyboard('{Escape}');
    expect(screen.queryByRole('group', { name: 'Delete Gazpacho?' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Delete Gazpacho' })).toHaveFocus();
    expect(fetch).not.toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ method: 'DELETE' }));
  });

  it('con «Yes, delete» manda el DELETE de esa receta y desaparece de la lista', async () => {
    const fetch = simularApi([receta('1', 'Gazpacho'), receta('2', 'Salmorejo')]);
    const usuario = userEvent.setup();
    renderizar();

    await usuario.click(await screen.findByRole('button', { name: 'Delete Gazpacho' }));
    await usuario.click(screen.getByRole('button', { name: 'Yes, delete' }));

    // invalidateQueries vuelve a pedir la lista: Gazpacho ya no está y Salmorejo sí.
    await vi.waitFor(() => expect(screen.queryByRole('heading', { name: 'Gazpacho' })).not.toBeInTheDocument());
    expect(screen.getByRole('heading', { name: 'Salmorejo' })).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith('/api/recetas/1', { method: 'DELETE' });
  });

  // Mientras se borra, esa ficha dice «Deleting…» y no se puede volver a pulsar; si el
  // borrado falla, se avisa y la lista se vuelve a pedir para coincidir con el servidor.
  it('mientras se borra lo dice, y si falla avisa y la receta sigue ahí', async () => {
    let terminar: (valor: unknown) => void = () => {};
    vi.stubGlobal(
      'fetch',
      vi.fn((_url: string, opciones?: RequestInit) =>
        opciones?.method === 'DELETE'
          ? new Promise((resolver) => (terminar = resolver))
          : Promise.resolve({ ok: true, status: 200, json: async () => [receta('1', 'Gazpacho')] }),
      ),
    );
    const usuario = userEvent.setup();
    renderizar();

    await usuario.click(await screen.findByRole('button', { name: 'Delete Gazpacho' }));
    await usuario.click(screen.getByRole('button', { name: 'Yes, delete' }));
    expect(await screen.findByRole('button', { name: 'Delete Gazpacho' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Delete Gazpacho' })).toHaveTextContent('Deleting…');

    terminar({ ok: false, status: 500, json: async () => ({}) });
    expect(await screen.findByRole('alert')).toHaveTextContent(/HTTP 500/);
    expect(screen.getByRole('heading', { name: 'Gazpacho' })).toBeInTheDocument();
  });
});
