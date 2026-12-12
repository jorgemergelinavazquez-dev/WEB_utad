// Funciones PURAS que pasan del formato de TheMealDB (strMeal, strCategory...)
// al de la app. No hacen peticiones ni leen nada de fuera: reciben el JSON y
// devuelven datos limpios. Por eso están separadas de mealdb.ts (que hace los
// fetch en el servidor) y se pueden probar con Vitest sin red.

// --- Lo que manda TheMealDB ------------------------------------------------

// Una receta tal y como llega de search.php, lookup.php o random.php.
// Trae 20 pares strIngredientN / strMeasureN, muchos vacíos o null.
export type MealApi = {
  idMeal: string;
  strMeal: string;
  strMealThumb?: string | null;
  strCategory?: string | null;
  strArea?: string | null;
  strInstructions?: string | null;
  [campo: `strIngredient${number}`]: string | null | undefined;
  [campo: `strMeasure${number}`]: string | null | undefined;
};

// Cuando no encuentra nada, TheMealDB no devuelve [] sino { meals: null }.
export type RespuestaMealDB = { meals: MealApi[] | null };

// filter.php?c=Beef solo trae id, nombre y foto (ni categoría ni ingredientes).
export type MealResumenApi = Pick<MealApi, 'idMeal' | 'strMeal' | 'strMealThumb'>;
export type RespuestaResumenes = { meals: MealResumenApi[] | null };

// list.php?c=list: { meals: [{ strCategory: 'Beef' }, ...] }
export type RespuestaCategorias = { meals: { strCategory: string }[] | null };

// --- Lo que usa la app -----------------------------------------------------

export type Ingrediente = { posicion: number; nombre: string; medida: string };

export type Receta = {
  id: string;
  nombre: string;
  imagen: string;
  categoria: string;
  origen: string | null;
  instrucciones: string;
  ingredientes: Ingrediente[];
};

// Lo mínimo para pintar una tarjeta: vale tanto para una búsqueda como para un filtro.
export type RecetaResumen = Pick<Receta, 'id' | 'nombre' | 'imagen' | 'categoria'>;

// --- Transformaciones ------------------------------------------------------

// De los 20 pares se quedan solo los que tienen ingrediente (la medida puede faltar).
export function extraerIngredientes(meal: MealApi): Ingrediente[] {
  const ingredientes: Ingrediente[] = [];
  for (let posicion = 1; posicion <= 20; posicion++) {
    const nombre = meal[`strIngredient${posicion}`]?.trim();
    if (nombre) {
      ingredientes.push({ posicion, nombre, medida: meal[`strMeasure${posicion}`]?.trim() ?? '' });
    }
  }
  return ingredientes;
}

// Recetas completas. Las que llegan sin foto o sin categoría se descartan,
// porque la tarjeta y el filtro las necesitan (igual que en la M4).
export function transformarRecetas(meals: MealApi[] | null): Receta[] {
  return (meals ?? []).flatMap((meal) =>
    meal.strMealThumb && meal.strCategory
      ? [
          {
            id: meal.idMeal,
            nombre: meal.strMeal,
            imagen: meal.strMealThumb,
            categoria: meal.strCategory,
            origen: meal.strArea?.trim() || null,
            instrucciones: meal.strInstructions?.trim() ?? '',
            ingredientes: extraerIngredientes(meal),
          },
        ]
      : [],
  );
}

// Resultados de filter.php: la categoría no viene en cada receta, pero es la que se ha pedido.
export function transformarResumenes(meals: MealResumenApi[] | null, categoria: string): RecetaResumen[] {
  return (meals ?? []).flatMap((meal) =>
    meal.strMealThumb
      ? [{ id: meal.idMeal, nombre: meal.strMeal, imagen: meal.strMealThumb, categoria }]
      : [],
  );
}

// Nombres de categoría, sin vacíos ni repetidos y en orden alfabético.
export function transformarCategorias(meals: RespuestaCategorias['meals']): string[] {
  const nombres = (meals ?? []).map((meal) => meal.strCategory?.trim()).filter((nombre): nombre is string => !!nombre);
  return [...new Set(nombres)].sort((a, b) => a.localeCompare(b));
}
