import { describe, expect, it } from 'vitest';
import { crearSlug, idDesdeSlug } from './slug';

describe('crearSlug', () => {
  it('quita tildes y símbolos y deja solo letras, números y guiones', () => {
    expect(crearSlug('52772', 'Crème Brûlée & Co!')).toBe('52772-creme-brulee-co');
  });

  it('no deja guiones repetidos, ni al principio ni al final del nombre', () => {
    expect(crearSlug('1', '  --Fish  --  Chips--  ')).toBe('1-fish-chips');
  });

  it('si el nombre se queda en nada, el slug es solo el id (sin guion colgando)', () => {
    expect(crearSlug('52772', '')).toBe('52772');
    expect(crearSlug('52772', '¡¿!?')).toBe('52772');
  });
});

describe('idDesdeSlug', () => {
  it('saca el id de un slug normal y de un slug que es solo el id', () => {
    expect(idDesdeSlug('52772-teriyaki-chicken-casserole')).toBe('52772');
    expect(idDesdeSlug('52772')).toBe('52772');
  });

  // Con null la página llama a notFound() sin pedir nada a TheMealDB.
  it.each([
    ['sin id', 'abc'],
    ['vacío', ''],
    ['guion delante', '-52772'],
    ['letras pegadas al id', '52772abc'],
  ])('devuelve null si no empieza por un id (%s)', (_caso, slug) => {
    expect(idDesdeSlug(slug)).toBeNull();
  });

  // Si esto fallara, un enlace creado por la app llevaría a un 404.
  it.each([
    ['52772', 'Teriyaki Chicken Casserole'],
    ['53049', 'Apam balik'],
    ['52893', 'Apple & Blackberry Crumble'],
    ['1', '123 Números 456'],
    ['99', ''],
  ])('recupera el id de cualquier slug que crea la app (%s, %s)', (id, nombre) => {
    expect(idDesdeSlug(crearSlug(id, nombre))).toBe(id);
  });
});
