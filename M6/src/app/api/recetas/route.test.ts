// @vitest-environment node
// Los Route Handlers son funciones normales: reciben un Request y devuelven un
// Response. Se prueban llamándolas directamente, sin arrancar ningún servidor.
import { beforeEach, describe, expect, it } from 'vitest';
import { reiniciarAlmacen } from '@/lib/almacen';
import { GET as listar, POST as crear } from './route';
import { DELETE as borrar, GET as leer } from './[id]/route';

// Lo que mandaría el formulario después de validar (números y array de ingredientes).
const recetaValida = {
  nombre: 'Gazpacho',
  email: 'chef@example.com',
  categoria: 'Starter',
  dificultad: 'easy',
  dieta: 'vegan',
  tiempo: 15,
  raciones: 4,
  ingredientes: ['Tomatoes', 'Cucumber', 'Olive oil'],
  instrucciones: 'Blend everything until smooth and chill it for an hour.',
  imagen: '',
  alergenos: [],
};

const peticionPost = (cuerpo: string) =>
  new Request('http://localhost/api/recetas', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: cuerpo,
  });

// En Next 16 params llega como Promise: así lo recibe el handler de verdad.
const contexto = (id: string) => ({ params: Promise.resolve({ id }) });

beforeEach(() => {
  reiniciarAlmacen(); // cada test empieza solo con la semilla (la tortilla)
});

describe('GET /api/recetas', () => {
  it('200 con la semilla y sin enseñar el email de nadie', async () => {
    const respuesta = listar();
    expect(respuesta.status).toBe(200);
    const recetas = await respuesta.json();
    expect(recetas.map((r: { nombre: string }) => r.nombre)).toEqual(['Tortilla de patatas']);
    expect(recetas[0]).not.toHaveProperty('email');
  });
});

describe('POST /api/recetas', () => {
  it('201 con la receta creada, cabecera Location, y después aparece en el GET', async () => {
    const respuesta = await crear(peticionPost(JSON.stringify(recetaValida)));
    expect(respuesta.status).toBe(201);

    const creada = await respuesta.json();
    expect(creada).toMatchObject({ nombre: 'Gazpacho', tiempo: 15 });
    expect(creada.id).toEqual(expect.any(String));
    expect(respuesta.headers.get('Location')).toBe(`/api/recetas/${creada.id}`);

    const lista = await listar().json();
    expect(lista.map((r: { id: string }) => r.id)).toContain(creada.id);
  });

  it('el id y la fecha los pone el servidor aunque el cliente intente mandarlos', async () => {
    const respuesta = await crear(peticionPost(JSON.stringify({ ...recetaValida, id: 'mio', creadaEn: 'ayer' })));
    const creada = await respuesta.json();
    expect(creada.id).not.toBe('mio');
    expect(Number.isNaN(Date.parse(creada.creadaEn))).toBe(false);
  });

  it('400 con el campo que falla si no pasa el esquema de Zod (y no se guarda)', async () => {
    const respuesta = await crear(peticionPost(JSON.stringify({ ...recetaValida, nombre: 'ab', tiempo: 0 })));
    expect(respuesta.status).toBe(400);
    const cuerpo = await respuesta.json();
    expect(Object.keys(cuerpo.fieldErrors).sort()).toEqual(['nombre', 'tiempo']);
    expect(await listar().json()).toHaveLength(1);
  });

  it.each([
    ['texto que no es JSON', 'esto no es JSON'],
    ['JSON a medias', '{"nombre": "Gazpacho"'],
    ['cuerpo vacío', ''],
  ])('400 «Invalid JSON» con %s', async (_caso, cuerpo) => {
    const respuesta = await crear(peticionPost(cuerpo));
    expect(respuesta.status).toBe(400);
    expect(await respuesta.json()).toEqual({ error: 'Invalid JSON' });
  });
});

describe('GET y DELETE /api/recetas/[id]', () => {
  it('200 con la receta si existe, también sin el email', async () => {
    const respuesta = await leer(new Request('http://localhost'), contexto('tortilla-de-patatas'));
    expect(respuesta.status).toBe(200);
    const receta = await respuesta.json();
    expect(receta).toMatchObject({ id: 'tortilla-de-patatas', nombre: 'Tortilla de patatas' });
    expect(receta).not.toHaveProperty('email');
  });

  it('404 si el id no existe', async () => {
    const lectura = await leer(new Request('http://localhost'), contexto('no-existe'));
    const borrado = await borrar(new Request('http://localhost'), contexto('no-existe'));
    expect(lectura.status).toBe(404);
    expect(borrado.status).toBe(404);
    expect(await lectura.json()).toEqual({ error: 'Not found' });
  });

  it('DELETE da 204 sin cuerpo y después el GET de esa receta da 404', async () => {
    const borrado = await borrar(new Request('http://localhost'), contexto('tortilla-de-patatas'));
    expect(borrado.status).toBe(204);
    expect(await borrado.text()).toBe('');

    const lectura = await leer(new Request('http://localhost'), contexto('tortilla-de-patatas'));
    expect(lectura.status).toBe(404);
  });
});
