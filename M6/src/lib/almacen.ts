// «Base de datos» en memoria de mi API (/api/recetas). Sustituye a json-server.
//
// Se guarda en globalThis y NO en un «const recetas = []» del módulo: Next.js
// empaqueta por separado las páginas y los Route Handlers, y cada paquete
// tendría su propia copia del array (una receta creada con POST no saldría en
// otra parte). globalThis es uno solo por proceso del servidor.
//
// Limitación (en el README): vive en la memoria del proceso. En local dura hasta
// que paras el servidor; en Vercel cada instancia serverless tiene la suya y
// todo vuelve a la semilla cuando la instancia se apaga o en cada despliegue.
import type { RecetaGuardada, RecetaNueva } from '@/schemas/receta';

// La receta válida del db.json de la M4/M5. La receta corrupta de la demo de Zod no se copia.
const SEMILLA: RecetaGuardada = {
  id: 'tortilla-de-patatas',
  nombre: 'Tortilla de patatas',
  email: 'chef@example.com',
  categoria: 'Side',
  dificultad: 'medium',
  dieta: 'vegetarian',
  tiempo: 120,
  raciones: 4,
  ingredientes: ['Potatoes', 'Eggs', 'Olive oil'],
  instrucciones:
    'Fry the potatoes slowly in plenty of olive oil, mix them with the beaten eggs and cook it on both sides. And no onion!',
  imagen: '',
  alergenos: ['eggs'],
  creadaEn: '2026-11-17T17:08:52.776Z',
};

const almacen = globalThis as typeof globalThis & { __recetas?: RecetaGuardada[] };

// La primera vez que se usa, el almacén empieza con la semilla (??= solo asigna si no hay nada).
// structuredClone: una copia, para que nadie pueda cambiar la semilla original.
const recetas = () => (almacen.__recetas ??= [structuredClone(SEMILLA)]);

export function listarRecetas(): RecetaGuardada[] {
  return [...recetas()];
}

export function buscarReceta(id: string): RecetaGuardada | undefined {
  return recetas().find((receta) => receta.id === id);
}

// Recibe datos YA validados con esquemaReceta. El id y la fecha los pone el
// servidor: el cliente no puede elegirlos.
export function crearReceta(datos: RecetaNueva): RecetaGuardada {
  const nueva: RecetaGuardada = { ...datos, id: crypto.randomUUID(), creadaEn: new Date().toISOString() };
  recetas().unshift(nueva); // las más nuevas primero
  return nueva;
}

// true si existía y se ha borrado; false si no había ninguna con ese id.
export function borrarReceta(id: string): boolean {
  const lista = recetas();
  const posicion = lista.findIndex((receta) => receta.id === id);
  if (posicion === -1) return false;
  lista.splice(posicion, 1);
  return true;
}

// Para los tests: cada uno empieza con solo la semilla.
export function reiniciarAlmacen(): void {
  almacen.__recetas = [structuredClone(SEMILLA)];
}

// Lo que devuelve el API: todo menos el email. Se guarda (para contactar al
// autor), pero nunca sale: si no, cualquiera podría leerlos con un GET.
export function sinEmail(receta: RecetaGuardada): Omit<RecetaGuardada, 'email'> {
  const { email, ...publica } = receta;
  return publica;
}
