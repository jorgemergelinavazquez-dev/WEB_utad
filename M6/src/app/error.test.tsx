import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import ErrorInesperado from './error';

// error.tsx es un Client Component normal: recibe el error y retry() de Next.
const conDigest = (mensaje: string, digest: string) => Object.assign(new Error(mensaje), { digest });

beforeEach(() => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
});

describe('error.tsx', () => {
  it('«Try again» llama a retry() (vuelve a pedir los datos) y se enseña el código para los logs', async () => {
    const retry = vi.fn();
    const usuario = userEvent.setup();
    render(<ErrorInesperado error={conDigest('fetch failed', '3075914406')} retry={retry} />);

    expect(screen.getByRole('alert')).toHaveTextContent(/something burnt in the kitchen/i);
    await usuario.click(screen.getByRole('button', { name: 'Try again' }));
    expect(retry).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Error code: 3075914406')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to the start' })).toHaveAttribute('href', '/');
  });

  it('registra el error en la consola y pone título a la pestaña aunque falle generateMetadata', () => {
    const error = conDigest('boom', '1');
    render(<ErrorInesperado error={error} retry={vi.fn()} />);
    expect(console.error).toHaveBeenCalledWith(error);
    expect(document.title).toBe('Something went wrong · Recipe Box');
  });

  // En producción Next ya ha cambiado el mensaje por uno genérico; en desarrollo se ve el real.
  it('el mensaje real solo se enseña en desarrollo', () => {
    const error = new Error('TheMealDB answered with HTTP 500.');
    const { unmount } = render(<ErrorInesperado error={error} retry={vi.fn()} />);
    expect(screen.queryByText(/HTTP 500/)).not.toBeInTheDocument();
    unmount();

    vi.stubEnv('NODE_ENV', 'development');
    render(<ErrorInesperado error={error} retry={vi.fn()} />);
    expect(screen.getByText('TheMealDB answered with HTTP 500.')).toBeInTheDocument();
  });

  // Un Client Component puede lanzar cualquier cosa, no solo un Error.
  it('si lo lanzado no es un Error, no intenta leer su mensaje ni su código', () => {
    render(<ErrorInesperado error="algo raro" retry={vi.fn()} />);
    expect(screen.queryByText(/error code/i)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });
});
