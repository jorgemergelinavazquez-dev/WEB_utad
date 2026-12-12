import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FormularioReceta } from './FormularioReceta';

// El formulario usa useMutation, así que necesita su proveedor. Un QueryClient
// NUEVO por test (nada compartido entre tests) y sin reintentos: en producción
// un fallo se reintenta solo, pero en un test convertiría el error en una espera.
function renderizar() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  const wrapper = ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  return render(<FormularioReceta />, { wrapper });
}

// La frontera que se simula es fetch (la red). El formulario, el esquema Zod y
// mis-recetas-api.ts se ejecutan de verdad.
const responder = (status: number, cuerpo: unknown) =>
  vi.fn().mockResolvedValue({ ok: status < 400, status, json: async () => cuerpo });

afterEach(() => {
  vi.unstubAllGlobals();
});

// Rellena el formulario como una persona: buscando cada campo por su etiqueta.
async function rellenar(usuario: ReturnType<typeof userEvent.setup>) {
  await usuario.type(screen.getByLabelText(/recipe name/i), '  Salmorejo ');
  await usuario.type(screen.getByLabelText(/your email/i), 'chef@example.com');
  await usuario.selectOptions(screen.getByLabelText(/category/i), 'Starter');
  await usuario.type(screen.getByLabelText(/prep time/i), '20');
  await usuario.type(screen.getByLabelText(/servings/i), '4');
  await usuario.click(screen.getByRole('radio', { name: 'Easy' }));
  await usuario.click(screen.getByRole('radio', { name: 'Vegetarian' }));
  await usuario.click(screen.getByRole('checkbox', { name: 'Eggs' }));
  await usuario.type(screen.getByLabelText(/ingredients/i), 'Tomatoes{Enter}Bread{Enter}{Enter}Eggs');
  await usuario.type(screen.getByLabelText(/instructions/i), 'Blend everything and top with chopped egg.');
}

describe('FormularioReceta', () => {
  it('al enviar vacío muestra los errores accesibles, lleva el foco al primero y no llama al API', async () => {
    const fetch = responder(201, {});
    vi.stubGlobal('fetch', fetch);
    const usuario = userEvent.setup();
    renderizar();

    await usuario.click(screen.getByRole('button', { name: /share recipe/i }));

    // La validación de RHF es asíncrona: findBy espera a que aparezca.
    expect(await screen.findByText(/give your recipe a name/i)).toBeInTheDocument();
    expect(screen.getByText(/tell us your email/i)).toBeInTheDocument();
    const nombre = screen.getByLabelText(/recipe name/i);
    expect(nombre).toHaveAttribute('aria-invalid', 'true');
    expect(nombre).toHaveFocus();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('con datos válidos manda al API los datos YA limpios por Zod y avisa del éxito', async () => {
    const guardada = {
      id: 'abc-123',
      nombre: 'Salmorejo',
      categoria: 'Starter',
      dificultad: 'easy',
      dieta: 'vegetarian',
      tiempo: 20,
      raciones: 4,
      ingredientes: ['Tomatoes', 'Bread', 'Eggs'],
      instrucciones: 'Blend everything and top with chopped egg.',
      imagen: '',
      alergenos: ['eggs'],
      creadaEn: '2026-12-12T20:00:00.000Z',
    };
    const fetch = responder(201, guardada);
    vi.stubGlobal('fetch', fetch);
    const usuario = userEvent.setup();
    renderizar();

    await rellenar(usuario);
    await usuario.click(screen.getByRole('button', { name: /share recipe/i }));

    expect(await screen.findByText(/“salmorejo” is now in my recipes/i)).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledTimes(1);
    const [url, opciones] = fetch.mock.calls[0];
    expect(url).toBe('/api/recetas');
    expect(opciones.method).toBe('POST');
    // Recortado, número de verdad, ingredientes en array y sin la línea vacía.
    expect(JSON.parse(opciones.body)).toMatchObject({
      nombre: 'Salmorejo',
      tiempo: 20,
      raciones: 4,
      ingredientes: ['Tomatoes', 'Bread', 'Eggs'],
      alergenos: ['eggs'],
    });
    // Tras guardar, el formulario se vacía para la siguiente receta.
    expect(screen.getByLabelText(/recipe name/i)).toHaveValue('');
  });

  it('si el servidor rechaza un campo (400 de Zod), el error aparece debajo de ese campo', async () => {
    vi.stubGlobal(
      'fetch',
      responder(400, { error: 'Invalid recipe', fieldErrors: { nombre: ['That name is already taken.'] } }),
    );
    const usuario = userEvent.setup();
    renderizar();

    await rellenar(usuario);
    await usuario.click(screen.getByRole('button', { name: /share recipe/i }));

    expect(await screen.findByText('That name is already taken.')).toBeInTheDocument();
    expect(screen.getByLabelText(/recipe name/i)).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByText(/the server rejected the recipe/i)).toBeInTheDocument();
  });

  // Un fallo que no es de validación no se pinta en ningún campo; y un campo que el
  // formulario no tiene (respuesta rara del servidor) se ignora sin romper nada.
  it('si el servidor falla (500) o nombra un campo que no existe, solo sale el aviso general', async () => {
    vi.stubGlobal('fetch', responder(500, { error: 'Boom', fieldErrors: { campoQueNoExiste: ['?'] } }));
    const usuario = userEvent.setup();
    renderizar();

    await rellenar(usuario);
    await usuario.click(screen.getByRole('button', { name: /share recipe/i }));

    expect(await screen.findByText(/something went wrong on the recipes api \(HTTP 500\)/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/recipe name/i)).toHaveAttribute('aria-invalid', 'false');
    expect(screen.queryByText('?')).not.toBeInTheDocument();
  });

  it('sin red, avisa con un mensaje que se puede leer y no marca ningún campo', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));
    const usuario = userEvent.setup();
    renderizar();
    await rellenar(usuario);
    await usuario.click(screen.getByRole('button', { name: /share recipe/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent(/couldn't reach the recipes api/i);
    expect(screen.getByLabelText(/recipe name/i)).toHaveAttribute('aria-invalid', 'false');
  });

  // Las reglas entre campos del esquema (de la M4) se ven donde toca, en cuanto se cumplen sus campos.
  it('las reglas entre campos salen en su grupo: carne + vegana, y vegana + huevo', async () => {
    const fetch = responder(201, {});
    vi.stubGlobal('fetch', fetch);
    const usuario = userEvent.setup();
    renderizar();

    await usuario.selectOptions(screen.getByLabelText(/category/i), 'Beef');
    await usuario.click(screen.getByRole('radio', { name: 'Vegan' }));
    await usuario.click(screen.getByRole('checkbox', { name: 'Eggs' }));
    await usuario.click(screen.getByRole('button', { name: /share recipe/i }));

    const dieta = screen.getByRole('radiogroup', { name: 'Diet' });
    expect(await within(dieta).findByText('A Beef recipe can’t be vegetarian or vegan.')).toBeInTheDocument();
    expect(dieta).toHaveAttribute('aria-invalid', 'true');
    expect(dieta).toHaveAccessibleDescription(/beef recipe can’t be vegetarian/i);
    const alergenos = screen.getByRole('group', { name: 'Allergens' });
    expect(within(alergenos).getByText('A vegan recipe can’t contain: Eggs.')).toBeInTheDocument();
    expect(alergenos).toHaveAccessibleDescription(/tick everything.*can’t contain: eggs/i);
    expect(fetch).not.toHaveBeenCalled();
  });

  it('«Clear form» vacía los campos y quita el aviso del envío anterior', async () => {
    vi.stubGlobal('fetch', responder(500, {}));
    const usuario = userEvent.setup();
    renderizar();
    await rellenar(usuario);
    await usuario.click(screen.getByRole('button', { name: /share recipe/i }));
    expect(await screen.findByText(/HTTP 500/)).toBeInTheDocument();

    await usuario.click(screen.getByRole('button', { name: 'Clear form' }));

    expect(screen.getByLabelText(/recipe name/i)).toHaveValue('');
    expect(screen.getByLabelText(/ingredients/i)).toHaveValue('');
    expect(screen.queryByText(/HTTP 500/)).not.toBeInTheDocument();
  });

  // Mientras se envía no se puede volver a pulsar (dos recetas iguales por un doble clic).
  it('mientras se guarda, el botón se desactiva y dice «Saving…»', async () => {
    let terminar: (valor: unknown) => void = () => {};
    vi.stubGlobal('fetch', vi.fn(() => new Promise((resolver) => (terminar = resolver))));
    const usuario = userEvent.setup();
    renderizar();
    await rellenar(usuario);

    await usuario.click(screen.getByRole('button', { name: /share recipe/i }));

    expect(await screen.findByRole('button', { name: 'Saving…' })).toBeDisabled();
    terminar({ ok: false, status: 500, json: async () => ({}) });
    expect(await screen.findByRole('button', { name: /share recipe/i })).toBeEnabled();
  });
});
