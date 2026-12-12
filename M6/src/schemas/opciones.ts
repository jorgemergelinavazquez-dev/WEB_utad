// Opciones fijas del formulario "Share your recipe" (de la M4/M5).
// Un único sitio para ellas: el esquema Zod las usa para validar (z.enum)
// y el formulario para pintar los <select>, radios y checkboxes.
// "valor" es lo que se guarda en la API; "etiqueta" lo que ve el usuario (en inglés).
//
// «as const» hace que TypeScript recuerde los valores exactos ('easy', 'medium'...)
// y no solo «string»: así el tipo de una receta solo admite esos valores.

// Las mismas categorías que usa TheMealDB, para que encajen con el filtro.
export const CATEGORIAS = [
  'Beef',
  'Breakfast',
  'Chicken',
  'Dessert',
  'Goat',
  'Lamb',
  'Miscellaneous',
  'Pasta',
  'Pork',
  'Seafood',
  'Side',
  'Starter',
  'Vegan',
  'Vegetarian',
] as const;

export type Categoria = (typeof CATEGORIAS)[number];

// Categorías que llevan carne o pescado: no pueden ser vegetarianas ni veganas.
export const CATEGORIAS_CON_CARNE: readonly Categoria[] = ['Beef', 'Chicken', 'Goat', 'Lamb', 'Pork', 'Seafood'];

export const DIFICULTADES = [
  { valor: 'easy', etiqueta: 'Easy' },
  { valor: 'medium', etiqueta: 'Medium' },
  { valor: 'hard', etiqueta: 'Hard' },
] as const;

export const DIETAS = [
  { valor: 'none', etiqueta: 'No special diet' },
  { valor: 'vegetarian', etiqueta: 'Vegetarian' },
  { valor: 'vegan', etiqueta: 'Vegan' },
] as const;

export const ALERGENOS = [
  { valor: 'wheat', etiqueta: 'Wheat' },
  { valor: 'lactose', etiqueta: 'Lactose' },
  { valor: 'nuts', etiqueta: 'Nuts' },
  { valor: 'shellfish', etiqueta: 'Shellfish' },
  { valor: 'fish', etiqueta: 'Fish' },
  { valor: 'fruit-veg', etiqueta: 'Fruit & vegetables' },
  { valor: 'meat', etiqueta: 'Meat' },
  { valor: 'eggs', etiqueta: 'Eggs' },
] as const;

export type Dificultad = (typeof DIFICULTADES)[number]['valor'];
export type Dieta = (typeof DIETAS)[number]['valor'];
export type Alergeno = (typeof ALERGENOS)[number]['valor'];

// Qué alérgenos no puede llevar cada dieta. Record<Dieta, ...> obliga a que
// estén todas las dietas: si mañana se añade una, TypeScript avisa aquí.
export const ALERGENOS_PROHIBIDOS: Record<Dieta, readonly Alergeno[]> = {
  none: [],
  vegetarian: ['meat', 'fish', 'shellfish'],
  vegan: ['meat', 'fish', 'shellfish', 'lactose', 'eggs'],
};

type Opcion = { readonly valor: string; readonly etiqueta: string };

// Sacar solo los valores, que es lo que necesita z.enum. El tipo de vuelta
// conserva los valores exactos (['easy', 'medium', 'hard'], no string[]).
export const valores = <const T extends readonly Opcion[]>(opciones: T) =>
  opciones.map((opcion) => opcion.valor) as { [K in keyof T]: T[K]['valor'] };

// Del valor a la etiqueta en inglés (para mensajes y para el listado).
export const etiquetaDe = (opciones: readonly Opcion[], valor: string): string =>
  opciones.find((opcion) => opcion.valor === valor)?.etiqueta ?? valor;
