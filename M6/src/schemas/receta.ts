// Esquema Zod de "Share your recipe" (de la M4/M5, pasado a TypeScript).
// Es la ÚNICA fuente de verdad de la validación y en la M6 se usa en DOS sitios:
//   1. En el formulario (cliente), con zodResolver: avisa al usuario al momento.
//   2. En el POST de /api/recetas (servidor): el servidor nunca se fía del cliente,
//      porque cualquiera puede llamar al API saltándose el formulario (curl, Postman...).
// Mensajes en inglés porque los ve el usuario.
import { z } from 'zod';
import {
  ALERGENOS,
  ALERGENOS_PROHIBIDOS,
  CATEGORIAS,
  CATEGORIAS_CON_CARNE,
  DIETAS,
  DIFICULTADES,
  etiquetaDe,
  valores,
  type Alergeno,
  type Dieta,
} from './opciones';

const URL_WEB = /^https?:\/\/\S+$/;
const esImagenValida = (url: string) => url === '' || (URL_WEB.test(url) && URL.canParse(url));

// Un ingrediente por línea, sin espacios sobrantes ni líneas vacías.
const limpiarLineas = (lineas: string[]) => lineas.map((linea) => linea.trim()).filter(Boolean);

// --- Campos sueltos ---------------------------------------------------------

const campos = z.object({
  nombre: z
    .string()
    .trim()
    .min(3, { error: 'Give your recipe a name (at least 3 characters).' })
    .max(60, { error: 'Keep the name under 60 characters.' }),

  // El mensaje cambia según si está vacío o mal escrito.
  email: z.email({
    error: (issue) =>
      issue.input === '' ? 'Tell us your email.' : 'That email doesn’t look right (e.g. chef@example.com).',
  }),

  categoria: z.enum(CATEGORIAS, { error: 'Pick a category.' }),

  dificultad: z.enum(valores(DIFICULTADES), { error: 'Choose how hard it is.' }),

  dieta: z.enum(valores(DIETAS), { error: 'Choose a diet option.' }),

  // Los <input type="number"> devuelven texto: z.coerce lo pasa a número.
  // Ojo: un campo vacío ('') se convierte en 0, así que el mensaje del .min
  // también es el que se ve si se deja vacío.
  tiempo: z.coerce
    .number({ error: 'Enter the prep time in minutes.' })
    .int({ error: 'Use whole minutes.' })
    .min(1, { error: 'Enter a prep time of at least 1 minute.' })
    .max(600, { error: 'Keep it under 600 minutes (10 hours).' }),

  raciones: z.coerce
    .number({ error: 'Enter how many servings it makes.' })
    .int({ error: 'Use a whole number of servings.' })
    .min(1, { error: 'Enter how many people it serves (at least 1).' })
    .max(20, { error: 'Up to 20 servings.' }),

  // Novedad de la M6: acepta el texto del <textarea> (un ingrediente por línea)
  // Y TAMBIÉN un array ya hecho. Así el esquema se puede aplicar dos veces: el
  // formulario convierte el texto en array y manda ese resultado al API, y el
  // servidor vuelve a validarlo con este mismo esquema sin que falle.
  ingredientes: z
    .union(
      [
        z.string().transform((texto) => limpiarLineas(texto.split('\n'))),
        z.array(z.string()).transform(limpiarLineas),
      ],
      { error: 'Add the ingredients, one per line.' },
    )
    .pipe(
      z
        .array(z.string().max(80, { error: 'Each ingredient line must be under 80 characters.' }))
        .min(2, { error: 'Add at least 2 ingredients, one per line.' })
        .max(30, { error: 'Up to 30 ingredients.' }),
    ),

  instrucciones: z
    .string()
    .trim()
    .min(20, { error: 'Explain the steps a bit more (at least 20 characters).' })
    .max(3000, { error: 'Keep the instructions under 3000 characters.' }),

  // Opcional. Si se rellena, solo http(s): así nunca acaba en un src/href un "javascript:".
  imagen: z
    .string()
    .trim()
    .refine(esImagenValida, {
      error: 'Use a full link starting with http:// or https://',
    }),

  // Checkboxes: RHF devuelve un array con los valores marcados. Puede ir vacío.
  // El mensaje va en el enum (cada elemento) y en el array: si solo estuviera en
  // el array, un valor desconocido («gluten») daría el mensaje técnico de Zod.
  alergenos: z.array(z.enum(valores(ALERGENOS), { error: 'Pick allergens from the list.' }), {
    error: 'Pick allergens from the list.',
  }),
});

type CamposReceta = z.output<typeof campos>;
type Campo = keyof typeof campos.shape;

// --- Reglas entre campos ----------------------------------------------------

// Por defecto Zod no ejecuta un .refine del objeto si algún campo ya tiene error.
// Con "when" decimos: ejecútalo en cuanto los campos que usa sean válidos,
// aunque el resto del formulario todavía esté a medias.
const sonValidos =
  (...nombres: Campo[]) =>
  (payload: { value: unknown }) => {
    const mascara = Object.fromEntries(nombres.map((nombre) => [nombre, true])) as { [K in Campo]?: true };
    return campos.pick(mascara).safeParse(payload.value).success;
  };

const prohibidosEn = ({ dieta, alergenos }: { dieta: Dieta; alergenos: Alergeno[] }) =>
  alergenos.filter((alergeno) => ALERGENOS_PROHIBIDOS[dieta].includes(alergeno));

export const esquemaReceta = campos
  // 1) La dieta tiene que cuadrar con los alérgenos marcados.
  .refine((receta) => prohibidosEn(receta).length === 0, {
    path: ['alergenos'],
    when: sonValidos('dieta', 'alergenos'),
    error: (issue) => {
      const receta = issue.input as CamposReceta;
      const lista = prohibidosEn(receta)
        .map((alergeno) => etiquetaDe(ALERGENOS, alergeno))
        .join(', ');
      return `A ${etiquetaDe(DIETAS, receta.dieta).toLowerCase()} recipe can’t contain: ${lista}.`;
    },
  })
  // 2) Y también con la categoría: un "Beef" no puede ser vegetariano.
  .refine((receta) => receta.dieta === 'none' || !CATEGORIAS_CON_CARNE.includes(receta.categoria), {
    path: ['dieta'],
    when: sonValidos('dieta', 'categoria'),
    error: (issue) => `A ${(issue.input as CamposReceta).categoria} recipe can’t be vegetarian or vegan.`,
  });

// Lo que escribe el usuario (textos) y lo que sale tras validar (números, arrays).
export type RecetaFormulario = z.input<typeof esquemaReceta>;
export type RecetaNueva = z.output<typeof esquemaReceta>;

// --- Lo que guarda y devuelve mi API ------------------------------------------
// Una receta ya creada: los datos validados + id y fecha que pone el servidor.
// El cliente también la usa para comprobar lo que le llega del API antes de
// pintarlo (bonus de la M4): tampoco se fía del servidor.
export const esquemaRecetaGuardada = z.object({
  id: z.string().min(1),
  nombre: z.string().min(1).max(60),
  email: z.email().optional(), // se guarda, pero nunca se muestra
  categoria: z.enum(CATEGORIAS),
  dificultad: z.enum(valores(DIFICULTADES)),
  dieta: z.enum(valores(DIETAS)),
  tiempo: z.number().int().positive(),
  raciones: z.number().int().positive(),
  ingredientes: z.array(z.string()),
  instrucciones: z.string(),
  imagen: z.string().refine(esImagenValida, { error: 'Image must be empty or an http(s) link.' }),
  alergenos: z.array(z.enum(valores(ALERGENOS))),
  creadaEn: z.iso.datetime(),
});

export type RecetaGuardada = z.output<typeof esquemaRecetaGuardada>;

// Valores iniciales del formulario (RHF defaultValues). Todo vacío salvo la dieta.
// Son textos porque así llegan de los <input>; el esquema los convierte al validar.
export const recetaVacia = {
  nombre: '',
  email: '',
  categoria: '',
  dificultad: '',
  dieta: 'none',
  tiempo: '',
  raciones: '',
  ingredientes: '',
  instrucciones: '',
  imagen: '',
  alergenos: [] as string[],
} satisfies Record<Campo, unknown>;
