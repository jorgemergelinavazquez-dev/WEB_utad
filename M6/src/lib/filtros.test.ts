import { describe, expect, it } from 'vitest';
import type { Receta } from './mealdb-transformar';
import {
  alternar,
  aQuery,
  esVegana,
  esVegetariana,
  estaApagada,
  estaElegida,
  filtrarRecetas,
  hayFiltros,
  leerFiltros,
  POR_PAGINA,
} from './filtros';

// Receta mínima: solo importan nombre, categoría e ingredientes.
const receta = (nombre: string, categoria: string, ingredientes: string[]): Receta => ({
  id: nombre,
  nombre,
  imagen: 'https://x.test/foto.jpg',
  categoria,
  origen: null,
  instrucciones: '',
  ingredientes: ingredientes.map((nombre, i) => ({ posicion: i + 1, nombre, medida: '' })),
});

const nombres = (recetas: Receta[]) => recetas.map((r) => r.nombre);

const CATALOGO = [
  receta('Lasagne', 'Pasta', ['Lasagne Sheets', 'Bacon', 'Mozzarella']),
  receta('Pesto Pasta', 'Vegetarian', ['Penne Rigate', 'Basil', 'Parmesan']),
  receta('Pork Chops', 'Pork', ['Pork Chops', 'Apple']),
  receta('Chips', 'Side', ['Potatoes', 'Vegetable Oil']),
  receta('Chicken Soup', 'Side', ['Chicken Stock', 'Carrots']),
  receta('Crème Brûlée', 'Dessert', ['Double Cream', 'Egg Yolks', 'Sugar']),
];

describe('leerFiltros', () => {
  it('acepta un valor o varios, ignora los desconocidos y no repite', () => {
    const filtros = leerFiltros({ ingrediente: ['pork', 'pasta', 'pork', 'unicornio'], tipo: 'side', q: '  pie ' });
    // El orden es el de las chapas (pasta va después de pork en la lista).
    expect(filtros).toEqual({ texto: 'pie', ingredientes: ['pork', 'pasta'], tipos: ['side'], dietas: [], mostrar: POR_PAGINA });
  });

  it('con una dieta en la URL, las carnes se ignoran aunque vengan escritas a mano', () => {
    expect(leerFiltros({ ingrediente: ['pork', 'pasta'], dieta: 'vegetarian' }).ingredientes).toEqual(['pasta']);
  });

  it('traduce las URL antiguas con ?categoria= al grupo que toca, e ignora una categoría que no existe', () => {
    expect(leerFiltros({ categoria: 'Dessert' }).tipos).toEqual(['dessert']);
    expect(leerFiltros({ categoria: 'Vegan' }).dietas).toEqual(['vegan']);
    expect(leerFiltros({ categoria: 'Vegetarian' }).dietas).toEqual(['vegetarian']);
    expect(leerFiltros({ categoria: 'Beef' }).ingredientes).toEqual(['beef']);
    expect(leerFiltros({ categoria: 'Inventada' })).toEqual(leerFiltros({}));
  });

  // ?mostrar= lo puede escribir cualquiera a mano: ni menos de una página ni un número absurdo.
  it('«mostrar» va de 48 en 48, con un mínimo de una página y un tope de 1000', () => {
    expect(leerFiltros({ mostrar: '96' }).mostrar).toBe(96);
    expect(leerFiltros({ mostrar: '5' }).mostrar).toBe(POR_PAGINA);
    expect(leerFiltros({ mostrar: '999999' }).mostrar).toBe(1000);
    expect(leerFiltros({ mostrar: 'muchas' }).mostrar).toBe(POR_PAGINA);
  });
});

describe('filtrarRecetas', () => {
  const filtrar = (parametros: Record<string, string | string[]>) => nombres(filtrarRecetas(CATALOGO, leerFiltros(parametros)));

  it('dentro de Ingredients suman: pasta O cerdo, por categoría o por ingrediente', () => {
    // Lasagne (categoría Pasta y además bacon), Pesto Pasta (penne) y Pork Chops (categoría Pork).
    expect(filtrar({ ingrediente: ['pasta', 'pork'] })).toEqual(['Lasagne', 'Pesto Pasta', 'Pork Chops']);
  });

  it('entre grupos se combinan: pasta Y vegetariana', () => {
    expect(filtrar({ ingrediente: 'pasta', dieta: 'vegetarian' })).toEqual(['Pesto Pasta']);
  });

  // Vegana es más estricta que vegetariana: sin lácteos ni huevo.
  it('Vegan deja fuera lo que lleva lácteos o huevo aunque sea vegetariano', () => {
    expect(filtrar({ dieta: 'vegetarian' })).toEqual(['Pesto Pasta', 'Chips', 'Crème Brûlée']);
    expect(filtrar({ dieta: 'vegan' })).toEqual(['Chips']);
  });

  it('la búsqueda por nombre se combina con los filtros y no distingue tildes ni mayúsculas', () => {
    expect(filtrar({ q: 'CREME' })).toEqual(['Crème Brûlée']);
    expect(filtrar({ q: 'chi', tipo: 'side' })).toEqual(['Chips', 'Chicken Soup']);
    expect(filtrar({ q: 'chi', tipo: 'side', dieta: 'vegetarian' })).toEqual(['Chips']);
  });

  it('sin filtros devuelve todo', () => {
    expect(filtrar({})).toHaveLength(CATALOGO.length);
  });
});

describe('dieta calculada por ingredientes', () => {
  it('el caldo de pollo o la salsa de pescado hacen que no sea vegetariana', () => {
    expect(esVegetariana(receta('Soup', 'Side', ['Chicken Stock']))).toBe(false);
    expect(esVegetariana(receta('Pad Thai', 'Side', ['Rice Noodles', 'Fish Sauce']))).toBe(false);
  });

  it('el queso de cabra o los canónigos no son carne', () => {
    expect(esVegetariana(receta('Salad', 'Starter', ['Goats Cheese', "Lamb's Lettuce"]))).toBe(true);
  });

  it('la leche de coco, la mantequilla de cacahuete y la berenjena son veganas; la mantequilla y el huevo no', () => {
    expect(esVegana(receta('Curry', 'Side', ['Coconut Milk', 'Peanut Butter', 'Eggplant', 'Butter Beans']))).toBe(true);
    expect(esVegana(receta('Toast', 'Breakfast', ['Bread', 'Butter']))).toBe(false);
    expect(esVegana(receta('Omelette', 'Breakfast', ['Eggs']))).toBe(false);
  });

  it('una receta de categoría de carne nunca es vegetariana, aunque no se reconozca el ingrediente', () => {
    expect(esVegetariana(receta('Mystery', 'Beef', ['Secret Ingredient']))).toBe(false);
  });
});

describe('chapas: alternar y apagar', () => {
  const vacios = leerFiltros({});

  it('pulsar una chapa elegida la quita (y vuelve a la primera página)', () => {
    const conPasta = alternar({ ...vacios, mostrar: 96 }, 'ingrediente', 'pasta');
    expect(conPasta.ingredientes).toEqual(['pasta']);
    expect(conPasta.mostrar).toBe(POR_PAGINA);
    expect(alternar(conPasta, 'ingrediente', 'pasta').ingredientes).toEqual([]);
  });

  it('elegir Vegetarian quita Pork y lo deja apagado; Pasta sigue elegida y encendida', () => {
    const conPorkYPasta = { ...vacios, ingredientes: ['pork', 'pasta'] };
    const vegetariano = alternar(conPorkYPasta, 'dieta', 'vegetarian');
    expect(vegetariano.ingredientes).toEqual(['pasta']);
    expect(estaApagada(vegetariano, 'ingrediente', 'pork')).toBe(true);
    expect(estaApagada(vegetariano, 'ingrediente', 'pasta')).toBe(false);
    expect(estaApagada(conPorkYPasta, 'ingrediente', 'pork')).toBe(false);
  });

  it('aQuery deja fuera lo vacío para que la URL quede limpia', () => {
    expect(aQuery({ ...vacios, texto: 'pie', dietas: ['vegan'] })).toEqual({ q: 'pie', dieta: ['vegan'] });
    expect(aQuery({ ...vacios, ingredientes: ['pasta'], tipos: ['side'], mostrar: 96 })).toEqual({
      ingrediente: ['pasta'],
      tipo: ['side'],
      mostrar: '96',
    });
    expect(aQuery(vacios)).toEqual({});
  });

  // Decide si se enseña «Clear filters»: la búsqueda también cuenta como filtro.
  it('hayFiltros cuenta la búsqueda y cualquier chapa, pero no «mostrar»', () => {
    expect(hayFiltros(vacios)).toBe(false);
    expect(hayFiltros({ ...vacios, mostrar: 96 })).toBe(false);
    expect(hayFiltros({ ...vacios, texto: 'pie' })).toBe(true);
    expect(hayFiltros({ ...vacios, tipos: ['side'] })).toBe(true);
  });

  it('estaElegida mira el grupo que toca', () => {
    const filtros = { ...vacios, tipos: ['side'] };
    expect(estaElegida(filtros, 'tipo', 'side')).toBe(true);
    expect(estaElegida(filtros, 'ingrediente', 'side')).toBe(false);
  });
});
