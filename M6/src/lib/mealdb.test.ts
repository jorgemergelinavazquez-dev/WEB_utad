// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
// La clase de error con la que Next avisa de que una ruta tiene que ser dinámica.
// Es interna de Next: se importa solo aquí, para reproducir el fallo de verdad.
import { DynamicServerError } from 'next/dist/client/components/hooks-server-context';

// 'server-only' lanza un error si se importa fuera de un Server Component de Next.
// En Vitest no hay Next, así que se sustituye por un módulo vacío.
vi.mock('server-only', () => ({}));

const { pedirRecetaAleatoria } = await import('./mealdb');

beforeEach(() => {
  vi.stubEnv('MEALDB_URL', 'https://mealdb.test/api');
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe('pedirJSON (a través de pedirRecetaAleatoria)', () => {
  // TEST DE REGRESIÓN (paso 5). Al compilar, Next intenta generar
  // /recetas/aleatoria como página estática. Su fetch con cache: 'no-store'
  // lanza entonces un DynamicServerError, que es la forma que tiene Next de
  // decir «esta ruta es dinámica». pedirJSON lo capturaba en su try/catch y lo
  // convertía en «Couldn't reach TheMealDB.», así que Next no reconocía su
  // señal y `npm run build` fallaba. Arreglado con unstable_rethrow.
  it('deja pasar sin tocar el error interno con el que Next marca una ruta como dinámica', async () => {
    const senalDeNext = new DynamicServerError('used cache: no-store');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(senalDeNext));

    await expect(pedirRecetaAleatoria()).rejects.toBe(senalDeNext);
  });

  it('si no hay red, lanza un error propio y guarda el original en cause', async () => {
    const sinRed = new TypeError('fetch failed');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(sinRed));

    await expect(pedirRecetaAleatoria()).rejects.toMatchObject({
      message: "Couldn't reach TheMealDB.",
      cause: sinRed,
    });
  });

  it('si TheMealDB responde con un error HTTP, lo dice (fetch no falla solo con un 500)', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('boom', { status: 500 })));

    await expect(pedirRecetaAleatoria()).rejects.toThrow('TheMealDB answered with HTTP 500.');
  });
});
