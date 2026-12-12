// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
// La clase de error con la que Next avisa de que una ruta tiene que ser dinámica.
// Es interna de Next: se importa solo aquí, para reproducir el fallo de verdad.
import { DynamicServerError } from 'next/dist/client/components/hooks-server-context';

// 'server-only' lanza un error si se importa fuera de un Server Component de Next.
// En Vitest no hay Next, así que se sustituye por un módulo vacío.
vi.mock('server-only', () => ({}));

const { pedirCatalogo, pedirReceta, pedirRecetaAleatoria } = await import('./mealdb');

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

  it('si TheMealDB responde 200 pero no manda JSON (p. ej. una página de error HTML), lo dice', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('<html>Maintenance</html>', { status: 200 })));

    await expect(pedirRecetaAleatoria()).rejects.toThrow('TheMealDB sent something that is not JSON.');
  });

  it('sin MEALDB_URL avisa de qué falta, en vez de pedir a «undefined/random.php»', async () => {
    vi.stubEnv('MEALDB_URL', '');
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);

    await expect(pedirRecetaAleatoria()).rejects.toThrow(/MEALDB_URL is not set/);
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe('pedirReceta y pedirRecetaAleatoria', () => {
  const teriyaki = { idMeal: '52772', strMeal: 'Teriyaki Chicken Casserole', strMealThumb: 'https://x.test/t.jpg', strCategory: 'Chicken' };

  it('pide la receta por su id (codificado en la URL) y la devuelve ya transformada', async () => {
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({ meals: [teriyaki] })));
    vi.stubGlobal('fetch', fetch);

    const receta = await pedirReceta('52772');

    expect(receta).toMatchObject({ id: '52772', nombre: 'Teriyaki Chicken Casserole' });
    expect(fetch.mock.calls[0][0]).toBe('https://mealdb.test/api/lookup.php?i=52772');
  });

  // Con null, la página llama a notFound(): un id que TheMealDB no conoce es un 404.
  it('si TheMealDB no conoce el id ({ meals: null }), devuelve null en vez de fallar', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify({ meals: null }))));
    await expect(pedirReceta('99999999')).resolves.toBeNull();
  });

  it('la aleatoria va sin caché (si no, «Surprise me» daría siempre la misma) y devuelve null si no llega ninguna', async () => {
    const fetch = vi.fn().mockResolvedValue(new Response(JSON.stringify({ meals: null })));
    vi.stubGlobal('fetch', fetch);

    await expect(pedirRecetaAleatoria()).resolves.toBeNull();
    expect(fetch.mock.calls[0][1]).toMatchObject({ cache: 'no-store' });
  });
});

describe('pedirCatalogo', () => {
  // Receta mínima con el formato de TheMealDB.
  const meal = (idMeal: string, strMeal: string) => ({
    idMeal,
    strMeal,
    strMealThumb: `https://x.test/${idMeal}.jpg`,
    strCategory: 'Side',
  });

  it('pide las 36 iniciales, aguanta las que no tienen recetas, quita repetidas y ordena por nombre', async () => {
    // Cada inicial devuelve lo suyo; casi todas, { meals: null } como TheMealDB.
    const porInicial: Record<string, ReturnType<typeof meal>[]> = {
      b: [meal('2', 'Burger'), meal('1', 'apple pie')], // desordenadas y con minúscula
      a: [meal('1', 'apple pie')], // repetida (mismo id) en otra inicial
      '1': [meal('3', '15-minute Soup')],
    };
    const fetch = vi.fn(async (url: string) => {
      const inicial = new URL(url).searchParams.get('f') ?? '';
      return new Response(JSON.stringify({ meals: porInicial[inicial] ?? null }));
    });
    vi.stubGlobal('fetch', fetch);

    const catalogo = await pedirCatalogo();

    expect(fetch).toHaveBeenCalledTimes(36);
    expect(catalogo.map((receta) => receta.nombre)).toEqual(['15-minute Soup', 'apple pie', 'Burger']);
  });
});
