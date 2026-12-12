import { describe, expect, it } from 'vitest';
import { extraerIngredientes, transformarRecetas, type MealApi } from './mealdb-transformar';

// Receta mínima con el formato de TheMealDB; cada test cambia solo lo que le interesa.
const meal = (cambios: Partial<MealApi> = {}): MealApi => ({
  idMeal: '52772',
  strMeal: 'Teriyaki Chicken Casserole',
  strMealThumb: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
  strCategory: 'Chicken',
  strArea: 'Japanese',
  strInstructions: 'Preheat oven to 350° F.',
  ...cambios,
});

describe('transformarRecetas', () => {
  it('con { meals: null } (TheMealDB no encontró nada) devuelve una lista vacía', () => {
    expect(transformarRecetas(null)).toEqual([]);
  });

  it('descarta las recetas sin foto o sin categoría y se queda con las demás', () => {
    const recetas = transformarRecetas([
      meal({ idMeal: '1', strMealThumb: null }),
      meal({ idMeal: '2', strCategory: '' }),
      meal({ idMeal: '3' }),
    ]);
    expect(recetas.map((receta) => receta.id)).toEqual(['3']);
  });

  it('pasa los nombres de TheMealDB a los de la app', () => {
    const [receta] = transformarRecetas([meal({ strIngredient1: 'soy sauce', strMeasure1: '3/4 cup' })]);
    expect(receta).toEqual({
      id: '52772',
      nombre: 'Teriyaki Chicken Casserole',
      imagen: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
      categoria: 'Chicken',
      origen: 'Japanese',
      instrucciones: 'Preheat oven to 350° F.',
      ingredientes: [{ posicion: 1, nombre: 'soy sauce', medida: '3/4 cup' }],
    });
  });
});

describe('transformarRecetas con datos incompletos', () => {
  // Algunas recetas de TheMealDB llegan sin país (o con espacios) o sin instrucciones.
  it('sin país queda origen null (no un texto vacío) y sin instrucciones queda un texto vacío', () => {
    const [sinNada] = transformarRecetas([meal({ strArea: null, strInstructions: null })]);
    const [conEspacios] = transformarRecetas([meal({ strArea: '   ' })]);
    expect(sinNada.origen).toBeNull();
    expect(sinNada.instrucciones).toBe('');
    expect(conEspacios.origen).toBeNull();
  });
});

describe('extraerIngredientes', () => {
  it('de los 20 pares se queda solo con los que tienen ingrediente', () => {
    // TheMealDB rellena los huecos con "", con espacios o con null, según la receta.
    const vacios = Object.fromEntries(
      Array.from({ length: 20 }, (_, i) => [
        [`strIngredient${i + 1}`, i % 2 === 0 ? '' : null],
        [`strMeasure${i + 1}`, ' '],
      ]).flat(),
    );
    const ingredientes = extraerIngredientes(
      meal({
        ...vacios,
        strIngredient1: '  Rice ',
        strMeasure1: ' 1 cup ',
        strIngredient7: '   ', // solo espacios: cuenta como vacío
        strIngredient20: 'Salt',
        strMeasure20: null, // ingrediente sin medida: se queda, con medida ''
      }),
    );
    expect(ingredientes).toEqual([
      { posicion: 1, nombre: 'Rice', medida: '1 cup' },
      { posicion: 20, nombre: 'Salt', medida: '' },
    ]);
  });
});
