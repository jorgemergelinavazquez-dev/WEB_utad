import { afterEach, describe, expect, it, vi } from 'vitest';
import { crearReceta, ErrorApi, obtenerMisRecetas } from './mis-recetas-api';

const valida = {
  id: 'tortilla-de-patatas',
  nombre: 'Tortilla de patatas',
  categoria: 'Side',
  dificultad: 'medium',
  dieta: 'vegetarian',
  tiempo: 120,
  raciones: 4,
  ingredientes: ['Potatoes', 'Eggs'],
  instrucciones: 'Fry the potatoes, mix with eggs.',
  imagen: '',
  alergenos: ['eggs'],
  creadaEn: '2026-11-17T17:08:52.776Z',
};

// Como la receta corrupta del db.json de la M4: dificultad imposible, tiempo en
// texto y una imagen con javascript: que no puede llegar nunca a un <img src>.
const corrupta = { ...valida, id: 'corrupta', dificultad: 'impossible', tiempo: 'twenty', imagen: "javascript:alert('xss')" };

const responder = (status: number, cuerpo: unknown) =>
  vi.fn().mockResolvedValue({ ok: status < 400, status, json: async () => cuerpo });

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('obtenerMisRecetas', () => {
  // Bonus de la M4 que sigue en la M6: tampoco nos fiamos del servidor.
  it('descarta y cuenta las recetas que no cumplen el esquema, sin romper la lista', async () => {
    vi.stubGlobal('fetch', responder(200, [valida, corrupta]));
    const aviso = vi.spyOn(console, 'warn').mockImplementation(() => {});

    const { recetas, descartadas } = await obtenerMisRecetas();

    expect(recetas.map((receta) => receta.id)).toEqual(['tortilla-de-patatas']);
    expect(descartadas).toBe(1);
    expect(aviso).toHaveBeenCalledTimes(1); // el detalle de Zod queda en la consola
  });

  it('si el API no devuelve una lista, lanza un error en vez de pintar algo raro', async () => {
    vi.stubGlobal('fetch', responder(200, { recetas: [] }));
    await expect(obtenerMisRecetas()).rejects.toThrow(/unexpected/i);
  });

  it('sin red, lanza un mensaje que se puede enseñar y guarda el error original en cause', async () => {
    const sinRed = new TypeError('Failed to fetch');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(sinRed));
    await expect(obtenerMisRecetas()).rejects.toMatchObject({ message: expect.stringMatching(/couldn't reach/i), cause: sinRed });
  });


  // Si TanStack Query cancela la petición (el usuario se va de la página), no es un fallo de red.
  it('si la petición se cancela, deja pasar el AbortError tal cual (no lo disfraza de «sin red»)', async () => {
    const cancelada = new DOMException('The operation was aborted.', 'AbortError');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(cancelada));
    await expect(obtenerMisRecetas()).rejects.toBe(cancelada);
  });

  it('un error del servidor sin cuerpo JSON (500) da un mensaje con el código y sin campos', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500, json: async () => { throw new SyntaxError('no JSON'); } }));
    const error = await obtenerMisRecetas().catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ErrorApi);
    expect(error).toMatchObject({ status: 500, campos: {}, message: expect.stringContaining('HTTP 500') });
  });
});

describe('crearReceta', () => {
  it('un 400 de Zod llega como ErrorApi con el error de cada campo', async () => {
    vi.stubGlobal('fetch', responder(400, { error: 'Invalid recipe', fieldErrors: { nombre: ['Too short.'] } }));
    const error = await crearReceta({} as never).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ErrorApi);
    expect(error).toMatchObject({ status: 400, campos: { nombre: ['Too short.'] } });
  });

  // La receta se guardó (201), pero lo que contesta el servidor no es una receta: no se pinta.
  it('si el 201 trae algo que no es una receta válida, avisa en vez de enseñarlo', async () => {
    vi.stubGlobal('fetch', responder(201, { ...valida, imagen: 'javascript:alert(1)' }));
    await expect(crearReceta({} as never)).rejects.toThrow(/reply looks wrong/i);
  });
});
