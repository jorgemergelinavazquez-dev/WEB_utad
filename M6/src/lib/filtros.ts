// Filtros del listado /recetas. Lógica PURA: recibe datos y devuelve datos, sin
// React ni peticiones. La usa la página (Server Component) y se prueba con Vitest.
//
// Cómo combinan (decidido por mí, ver PROMPTS.md):
//   - Dentro de un grupo SUMAN: «Pasta + Pork» = recetas con pasta O con cerdo.
//   - Entre grupos se COMBINAN: «Pasta + Side + Vegetarian» = las tres cosas a la vez.
//   - La búsqueda por nombre también se combina con los filtros.
//   - Al elegir una dieta, las carnes se quitan y quedan apagadas.
//
// Todo el estado vive en la URL: /recetas?ingrediente=pasta&ingrediente=pork&dieta=vegetarian
// Así un filtro se puede compartir, el botón Atrás funciona y no hace falta JavaScript.

import type { Receta } from '@/lib/mealdb-transformar';

export type Grupo = 'ingrediente' | 'tipo' | 'dieta';

export type Opcion = {
  valor: string; // lo que va en la URL
  etiqueta: string; // lo que se ve (la interfaz está en inglés)
  icono: string;
};

type OpcionIngrediente = Opcion & {
  categoria: string; // la categoría de TheMealDB que también cuenta
  carne: boolean; // se apaga al elegir una dieta
  patron: RegExp; // nombres de ingrediente que cuentan
  excepto?: RegExp; // falsos positivos («goat cheese» no es cabra)
};

type OpcionTipo = Opcion & { categoria: string };

// --- Las opciones de cada grupo --------------------------------------------

// «Ingredients»: la categoría de TheMealDB O el ingrediente. Así una lasaña de
// categoría Pasta que lleva bacon sale tanto en Pasta como en Pork.
export const INGREDIENTES: readonly OpcionIngrediente[] = [
  { valor: 'beef', etiqueta: 'Beef', icono: '🐄', categoria: 'Beef', carne: true, patron: /\b(beef|steak|veal|oxtail|brisket|sirloin|bresaola)\b/ },
  { valor: 'chicken', etiqueta: 'Chicken', icono: '🐔', categoria: 'Chicken', carne: true, patron: /\b(chicken|poussin)\b/ },
  { valor: 'goat', etiqueta: 'Goat', icono: '🐐', categoria: 'Goat', carne: true, patron: /\bgoats?\b/, excepto: /cheese|milk|curd/ },
  { valor: 'lamb', etiqueta: 'Lamb', icono: '🐑', categoria: 'Lamb', carne: true, patron: /\b(lamb|mutton)\b/, excepto: /lettuce/ },
  {
    valor: 'pork',
    etiqueta: 'Pork',
    icono: '🐖',
    categoria: 'Pork',
    carne: true,
    patron: /\b(pork|bacon|ham|gammon|pancetta|chorizo|prosciutto|guanciale|lardons?|salami|pepperoni|sausages?)\b/,
  },
  {
    valor: 'seafood',
    etiqueta: 'Seafood',
    icono: '🐟',
    categoria: 'Seafood',
    carne: true,
    patron:
      /\b(fish|salmon|tuna|cod|haddock|hake|pollock|monkfish|sea bass|sea bream|trout|mackerel|sardines?|anchov(y|ies)|herring|kippers?|tilapia|prawns?|shrimps?|mussels?|clams?|squid|octopus|crab|lobster|scallops?|oysters?|calamari)\b/,
    excepto: /sauce/, // la salsa de pescado no hace que un plato sea «de marisco»
  },
  {
    valor: 'pasta',
    etiqueta: 'Pasta',
    icono: '🍝',
    categoria: 'Pasta',
    carne: false,
    patron:
      /\b(pasta|spaghetti|penne|macaroni|lasagne|lasagna|linguine|fettuccine|tagliatelle|rigatoni|farfalle|fusilli|orzo|tortellini|ravioli|cannelloni|conchiglie|pappardelle)\b/,
  },
];

// «Meal type»: solo por categoría de TheMealDB.
export const TIPOS: readonly OpcionTipo[] = [
  { valor: 'breakfast', etiqueta: 'Breakfast', icono: '🍳', categoria: 'Breakfast' },
  { valor: 'starter', etiqueta: 'Starter', icono: '🥗', categoria: 'Starter' },
  { valor: 'side', etiqueta: 'Side', icono: '🥔', categoria: 'Side' },
  { valor: 'dessert', etiqueta: 'Dessert', icono: '🍰', categoria: 'Dessert' },
  { valor: 'miscellaneous', etiqueta: 'Miscellaneous', icono: '🍲', categoria: 'Miscellaneous' },
];

// «Diet»: calculada a partir de los ingredientes (ver esVegetariana / esVegana).
export const DIETAS: readonly Opcion[] = [
  { valor: 'vegetarian', etiqueta: 'Vegetarian', icono: '🥕' },
  { valor: 'vegan', etiqueta: 'Vegan', icono: '🌱' },
];

export const GRUPOS: readonly { grupo: Grupo; titulo: string; ayuda: string; opciones: readonly Opcion[] }[] = [
  { grupo: 'ingrediente', titulo: 'Ingredients', ayuda: 'Any of them', opciones: INGREDIENTES },
  { grupo: 'tipo', titulo: 'Meal type', ayuda: 'Any of them', opciones: TIPOS },
  { grupo: 'dieta', titulo: 'Diet', ayuda: 'Worked out from the ingredients', opciones: DIETAS },
];

// --- Dieta a partir de los ingredientes --------------------------------------

const contiene = (receta: Receta, patron: RegExp, excepto?: RegExp) =>
  receta.ingredientes.some(({ nombre }) => {
    const texto = nombre.toLowerCase();
    return patron.test(texto) && !excepto?.test(texto);
  });

const CARNES = INGREDIENTES.filter((opcion) => opcion.carne);

// Lo que no es vegetariano aunque no sea una de las carnes de los filtros.
const OTROS_ANIMALES =
  /\b(meat|duck|turkey|goose|venison|rabbit|pheasant|quail|partridge|liver|kidneys?|suet|lard|dripping|gelatine?|fish sauce|oyster sauce|worcestershire)\b/;

// Lo que no es vegano (lácteos, huevo, miel)...
const PRODUCTOS_ANIMALES =
  /\b(milk|butter|buttermilk|cheese|cheddar|parmesan|parmigiano|mozzarella|feta|ricotta|mascarpone|gruy[eè]re|brie|camembert|halloumi|paneer|gouda|stilton|pecorino|emmental|cream|cr[eè]me|yogh?urt|eggs?|yolks?|honey|ghee|custard|whey|mayonnaise|mayo)\b/;
// ...salvo los vegetales que se llaman parecido.
const VEGETALES_PARECIDOS =
  /\b(coconut|almond|soy|soya|oat|rice|peanut|cocoa|cacao|shea|nut) (milk|butter|cream)\b|butter ?beans?|butternut|cream of tartar|eggplant/;

export function esVegetariana(receta: Receta): boolean {
  return (
    !CARNES.some((carne) => receta.categoria === carne.categoria || contiene(receta, carne.patron, carne.excepto)) &&
    !contiene(receta, OTROS_ANIMALES)
  );
}

export function esVegana(receta: Receta): boolean {
  return esVegetariana(receta) && !contiene(receta, PRODUCTOS_ANIMALES, VEGETALES_PARECIDOS);
}

// --- Leer los filtros de la URL ----------------------------------------------

export const POR_PAGINA = 48;

export type Filtros = {
  texto: string;
  ingredientes: string[];
  tipos: string[];
  dietas: string[];
  mostrar: number; // cuántas fichas se enseñan («Show more» suma POR_PAGINA)
};

type Parametros = Record<string, string | string[] | undefined>;

// ?dieta=vegan llega como texto y ?dieta=vegan&dieta=vegetarian como array: siempre array.
const comoLista = (valor: string | string[] | undefined): string[] =>
  Array.isArray(valor) ? valor : valor === undefined ? [] : [valor];

// Solo valores conocidos, sin repetidos y en el orden de las chapas.
const validos = (valores: string[], opciones: readonly Opcion[]) =>
  opciones.map((opcion) => opcion.valor).filter((valor) => valores.includes(valor));

// Con una dieta elegida, las carnes no pueden estar puestas.
const sinCarneSiHayDieta = (ingredientes: string[], dietas: string[]) =>
  dietas.length === 0 ? ingredientes : ingredientes.filter((valor) => !esCarne(valor));

const esCarne = (valor: string) => CARNES.some((carne) => carne.valor === valor);

// Las URL del paso 4 usaban ?categoria=Beef: se traducen al grupo que toca.
export function filtroDeCategoria(categoria: string): Partial<Record<Grupo, string>> {
  const ingrediente = INGREDIENTES.find((opcion) => opcion.categoria === categoria);
  if (ingrediente) return { ingrediente: ingrediente.valor };
  const tipo = TIPOS.find((opcion) => opcion.categoria === categoria);
  if (tipo) return { tipo: tipo.valor };
  if (categoria === 'Vegetarian') return { dieta: 'vegetarian' };
  if (categoria === 'Vegan') return { dieta: 'vegan' };
  return {};
}

export function leerFiltros(parametros: Parametros): Filtros {
  const primero = (clave: string) => comoLista(parametros[clave])[0]?.trim() ?? '';
  const deCategoria = comoLista(parametros.categoria).map((categoria) => filtroDeCategoria(categoria.trim()));
  const de = (grupo: Grupo) => [
    ...comoLista(parametros[grupo]),
    ...deCategoria.map((filtro) => filtro[grupo]).filter((valor): valor is string => !!valor),
  ];

  const dietas = validos(de('dieta'), DIETAS);
  const mostrar = Number.parseInt(primero('mostrar'), 10);
  return {
    texto: primero('q'),
    ingredientes: sinCarneSiHayDieta(validos(de('ingrediente'), INGREDIENTES), dietas),
    tipos: validos(de('tipo'), TIPOS),
    dietas,
    mostrar: Number.isFinite(mostrar) ? Math.min(Math.max(mostrar, POR_PAGINA), 1000) : POR_PAGINA,
  };
}

// --- Aplicarlos ----------------------------------------------------------------

// Sin tildes ni mayúsculas: «creme» encuentra «Crème Brûlée».
export const normalizarTexto = (texto: string) =>
  texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function filtrarRecetas(recetas: Receta[], filtros: Filtros): Receta[] {
  const texto = normalizarTexto(filtros.texto);
  const ingredientes = INGREDIENTES.filter((opcion) => filtros.ingredientes.includes(opcion.valor));
  const tipos = TIPOS.filter((opcion) => filtros.tipos.includes(opcion.valor));

  return recetas.filter(
    (receta) =>
      (!texto || normalizarTexto(receta.nombre).includes(texto)) &&
      // Cada grupo vacío no filtra; con opciones, basta con cumplir UNA (suma).
      (ingredientes.length === 0 ||
        ingredientes.some((o) => receta.categoria === o.categoria || contiene(receta, o.patron, o.excepto))) &&
      (tipos.length === 0 || tipos.some((o) => receta.categoria === o.categoria)) &&
      (filtros.dietas.length === 0 ||
        filtros.dietas.some((dieta) => (dieta === 'vegan' ? esVegana(receta) : esVegetariana(receta)))),
  );
}

// --- Construir los enlaces de las chapas -----------------------------------

const CLAVE: Record<Grupo, 'ingredientes' | 'tipos' | 'dietas'> = {
  ingrediente: 'ingredientes',
  tipo: 'tipos',
  dieta: 'dietas',
};

export const estaElegida = (filtros: Filtros, grupo: Grupo, valor: string) => filtros[CLAVE[grupo]].includes(valor);

// Apagada: una carne cuando hay una dieta elegida. Se ve, pero no se puede pulsar.
export const estaApagada = (filtros: Filtros, grupo: Grupo, valor: string) =>
  grupo === 'ingrediente' && filtros.dietas.length > 0 && esCarne(valor);

// Los filtros tras pulsar una chapa: si estaba elegida se quita; si no, se añade.
// Elegir una dieta quita las carnes. Se vuelve a la primera página de resultados.
export function alternar(filtros: Filtros, grupo: Grupo, valor: string): Filtros {
  const clave = CLAVE[grupo];
  const actuales = filtros[clave];
  const nuevos = actuales.includes(valor) ? actuales.filter((v) => v !== valor) : [...actuales, valor];
  const siguiente = { ...filtros, [clave]: nuevos, mostrar: POR_PAGINA };
  return { ...siguiente, ingredientes: sinCarneSiHayDieta(siguiente.ingredientes, siguiente.dietas) };
}

export const hayFiltros = (filtros: Filtros) =>
  !!filtros.texto || filtros.ingredientes.length + filtros.tipos.length + filtros.dietas.length > 0;

// Los filtros como «query» de un <Link>: { q: 'pie', ingrediente: ['pasta', 'pork'] }.
// Las listas vacías no se ponen, para que la URL quede limpia.
export function aQuery(filtros: Filtros): Record<string, string | string[]> {
  const query: Record<string, string | string[]> = {};
  if (filtros.texto) query.q = filtros.texto;
  if (filtros.ingredientes.length) query.ingrediente = filtros.ingredientes;
  if (filtros.tipos.length) query.tipo = filtros.tipos;
  if (filtros.dietas.length) query.dieta = filtros.dietas;
  if (filtros.mostrar !== POR_PAGINA) query.mostrar = String(filtros.mostrar);
  return query;
}
