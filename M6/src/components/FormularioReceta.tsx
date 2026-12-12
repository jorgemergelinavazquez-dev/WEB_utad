'use client';
// Client Component: React Hook Form (estado del formulario y eventos) y
// useMutation de TanStack Query para el POST a mi API.

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, type FieldError, type Resolver } from 'react-hook-form';
import { Boton } from '@/components/Boton';
import { CAMPO, FOCO, TEXTO_SUAVE } from '@/lib/estilos';
import { crearReceta, ErrorApi } from '@/lib/mis-recetas-api';
import { ALERGENOS, CATEGORIAS, DIETAS, DIFICULTADES } from '@/schemas/opciones';
import { esquemaReceta, recetaVacia, type RecetaNueva } from '@/schemas/receta';

// Lo que hay en los campos mientras se escribe: todo texto (como lo dan los
// <input>) salvo los alérgenos (array de casillas). Al enviar, el esquema lo
// convierte en una RecetaNueva (números, array de ingredientes, sin espacios).
type ValoresFormulario = typeof recetaVacia;
type Campo = keyof ValoresFormulario;

// Toda la validación sale del esquema Zod: aquí no hay reglas sueltas. El tipo
// se ajusta a mano porque el esquema espera, por ejemplo, una categoría de la
// lista, mientras que el <select> empieza vacío ('').
const resolver = zodResolver(esquemaReceta) as unknown as Resolver<ValoresFormulario, unknown, RecetaNueva>;

// Ids de los elementos: "receta-nombre", "receta-nombre-error"...
const idDe = (campo: Campo) => `receta-${campo}`;
const idError = (campo: Campo) => `receta-${campo}-error`;
const idAyuda = (campo: Campo) => `receta-${campo}-ayuda`;

// aria-describedby admite varios ids separados por espacios (ayuda + error).
const describir = (...ids: (string | false | undefined)[]) => ids.filter(Boolean).join(' ') || undefined;

// Clases que se repiten en el formulario (de la M5).
const BLOQUE = 'flex min-w-0 flex-col gap-1.5'; // etiqueta + campo + ayuda/error, en columna
const ANCHO = 'md:col-span-2'; // ocupa las dos columnas desde md
const ETIQUETA = 'font-semibold text-tinta dark:text-crema';
const AYUDA = `text-sm ${TEXTO_SUAVE}`;
// Grupos de opciones con recuadro y fondo liso: tapan las rayas del cuaderno por dentro.
const GRUPO = `${BLOQUE} m-0 rounded-campo border border-borde-fuerte bg-ficha px-3.5 py-3 dark:border-borde-noche-fuerte dark:bg-cafe-ficha`;
// Cada opción mide 44px de alto: más fácil de tocar en móvil.
const OPCION = 'flex min-h-11 cursor-pointer items-center gap-2 text-tinta dark:text-crema';
const MARCA = `size-4.5 cursor-pointer accent-tomate dark:accent-tomate-claro ${FOCO}`;

// Mensaje de error de un campo. role="alert": el lector de pantalla lo lee en
// cuanto aparece. Lleva ⚠ delante: el error no se comunica solo con el color.
function MensajeError({ campo, error }: { campo: Campo; error?: FieldError }) {
  if (!error) return null;
  return (
    <p id={idError(campo)} className="text-sm text-error dark:text-error-claro" role="alert">
      <span aria-hidden="true">⚠ </span>
      {error.message}
    </p>
  );
}

// El asterisco es decorativo: la leyenda del formulario explica qué significa.
const Obligatorio = () => (
  <span className="text-error dark:text-error-claro" aria-hidden="true">
    {' '}*
  </span>
);

export function FormularioReceta() {
  const queryClient = useQueryClient();

  // Formulario NO controlado: RHF lee los inputs con register, sin un useState por campo.
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<ValoresFormulario, unknown, RecetaNueva>({
    resolver,
    defaultValues: recetaVacia,
    mode: 'onTouched', // valida al salir de cada campo y, desde ahí, mientras escribes
    // shouldFocusError (true por defecto): al enviar con errores, el foco va al primer campo mal.
  });

  const guardar = useMutation({
    mutationFn: crearReceta,
    // Tras crear, la lista deja de estar al día: se invalida su clave y TanStack la vuelve a pedir.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['misRecetas'] }),
    // Si el servidor rechaza un campo (400 de Zod), el error se pinta debajo de ese campo.
    // No debería pasar (es el mismo esquema), pero el servidor tiene la última palabra.
    onError: (error) => {
      if (error instanceof ErrorApi) {
        for (const [campo, mensajes] of Object.entries(error.campos)) {
          if (campo in recetaVacia && mensajes?.[0]) setError(campo as Campo, { message: mensajes[0] });
        }
      }
    },
  });

  // handleSubmit solo llama aquí si el esquema da el OK, y con los datos ya
  // transformados por Zod. El id y la fecha los pone el servidor.
  const enviar = (receta: RecetaNueva) => {
    guardar.mutate(receta, { onSuccess: () => reset() });
  };

  const limpiar = () => {
    reset();
    guardar.reset(); // quita también el mensaje de éxito o de error anterior
  };

  // Props de accesibilidad comunes a cada campo con error.
  const aria = (campo: Campo, conAyuda = false) => ({
    'aria-invalid': !!errors[campo],
    'aria-describedby': describir(conAyuda && idAyuda(campo), !!errors[campo] && idError(campo)),
  });

  return (
    // Una hoja de cuaderno (de la M5): borde continuo gris verdoso, esquinas
    // redondeadas y papel rayado. pl-12 deja el texto a la derecha de la línea roja del margen.
    <section
      className="mx-auto mt-4 max-w-3xl rounded-cuaderno border-2 border-borde-cuaderno py-5 pr-4 pl-12 shadow-ficha papel-rayado sm:py-6 sm:pr-6 dark:border-borde-cuaderno-noche dark:shadow-ficha-noche dark:papel-rayado-noche"
      aria-labelledby="compartir-titulo"
    >
      <h2
        id="compartir-titulo"
        className="font-display text-2xl font-semibold text-tinta underline decoration-tomate decoration-2 underline-offset-6 dark:text-crema dark:decoration-tomate-claro"
      >
        Share your recipe
      </h2>
      <p className={`mt-1 mb-5 ${AYUDA}`}>
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {/* Grid: una columna en móvil y dos desde md; los campos largos ocupan las dos (ANCHO). */}
      <form className="grid grid-cols-1 gap-x-5 gap-y-4 md:grid-cols-2" onSubmit={handleSubmit(enviar)} noValidate>
        <div className={`${BLOQUE} ${ANCHO}`}>
          <label htmlFor={idDe('nombre')} className={ETIQUETA}>
            Recipe name
            <Obligatorio />
          </label>
          <input id={idDe('nombre')} type="text" autoComplete="off" className={CAMPO} {...register('nombre')} {...aria('nombre')} />
          <MensajeError campo="nombre" error={errors.nombre} />
        </div>

        <div className={BLOQUE}>
          <label htmlFor={idDe('email')} className={ETIQUETA}>
            Your email
            <Obligatorio />
          </label>
          <p id={idAyuda('email')} className={AYUDA}>
            Never shown to anyone.
          </p>
          <input id={idDe('email')} type="email" autoComplete="email" className={CAMPO} {...register('email')} {...aria('email', true)} />
          <MensajeError campo="email" error={errors.email} />
        </div>

        <div className={BLOQUE}>
          <label htmlFor={idDe('categoria')} className={ETIQUETA}>
            Category
            <Obligatorio />
          </label>
          {/* deps: si cambia la categoría, se vuelve a comprobar la dieta (Beef no puede ser vegana). */}
          <select
            id={idDe('categoria')}
            className={`${CAMPO} cursor-pointer`}
            {...register('categoria', { deps: ['dieta'] })}
            {...aria('categoria')}
          >
            <option value="">Choose a category…</option>
            {CATEGORIAS.map((categoria) => (
              <option key={categoria} value={categoria}>
                {categoria}
              </option>
            ))}
          </select>
          <MensajeError campo="categoria" error={errors.categoria} />
        </div>

        <div className={BLOQUE}>
          <label htmlFor={idDe('tiempo')} className={ETIQUETA}>
            Prep time (minutes)
            <Obligatorio />
          </label>
          <input id={idDe('tiempo')} type="number" inputMode="numeric" autoComplete="off" className={CAMPO} {...register('tiempo')} {...aria('tiempo')} />
          <MensajeError campo="tiempo" error={errors.tiempo} />
        </div>

        <div className={BLOQUE}>
          <label htmlFor={idDe('raciones')} className={ETIQUETA}>
            Servings
            <Obligatorio />
          </label>
          <input id={idDe('raciones')} type="number" inputMode="numeric" autoComplete="off" className={CAMPO} {...register('raciones')} {...aria('raciones')} />
          <MensajeError campo="raciones" error={errors.raciones} />
        </div>

        {/* aria-invalid va en el GRUPO (role="radiogroup"), no en cada radio: en ARIA,
            un radio suelto no puede ser «inválido»; lo es el grupo entero. */}
        <fieldset
          role="radiogroup"
          className={GRUPO}
          aria-invalid={!!errors.dificultad}
          aria-describedby={describir(!!errors.dificultad && idError('dificultad'))}
        >
          <legend className={`px-1 ${ETIQUETA}`}>
            Difficulty
            <Obligatorio />
          </legend>
          {DIFICULTADES.map(({ valor, etiqueta }) => (
            <label key={valor} className={OPCION}>
              <input type="radio" value={valor} className={MARCA} {...register('dificultad')} />
              {etiqueta}
            </label>
          ))}
          <MensajeError campo="dificultad" error={errors.dificultad} />
        </fieldset>

        <fieldset
          role="radiogroup"
          className={GRUPO}
          aria-invalid={!!errors.dieta}
          aria-describedby={describir(!!errors.dieta && idError('dieta'))}
        >
          <legend className={`px-1 ${ETIQUETA}`}>Diet</legend>
          {DIETAS.map(({ valor, etiqueta }) => (
            <label key={valor} className={OPCION}>
              {/* deps: al cambiar la dieta se revisan los alérgenos y la categoría. */}
              <input type="radio" value={valor} className={MARCA} {...register('dieta', { deps: ['alergenos', 'categoria'] })} />
              {etiqueta}
            </label>
          ))}
          <MensajeError campo="dieta" error={errors.dieta} />
        </fieldset>

        <fieldset
          className={`${GRUPO} ${ANCHO}`}
          aria-describedby={describir(idAyuda('alergenos'), !!errors.alergenos && idError('alergenos'))}
        >
          <legend className={`px-1 ${ETIQUETA}`}>Allergens</legend>
          <p id={idAyuda('alergenos')} className={AYUDA}>
            Tick everything the recipe contains.
          </p>
          {/* Grid de casillas: 1 columna en móvil, 2 desde sm y 3 desde lg */}
          <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2 lg:grid-cols-3">
            {ALERGENOS.map(({ valor, etiqueta }) => (
              <label key={valor} className={OPCION}>
                <input
                  type="checkbox"
                  value={valor}
                  className={MARCA}
                  {...register('alergenos', { deps: ['dieta'] })}
                  aria-invalid={!!errors.alergenos}
                />
                {etiqueta}
              </label>
            ))}
          </div>
          <MensajeError campo="alergenos" error={errors.alergenos as FieldError | undefined} />
        </fieldset>

        <div className={`${BLOQUE} ${ANCHO}`}>
          <label htmlFor={idDe('ingredientes')} className={ETIQUETA}>
            Ingredients
            <Obligatorio />
          </label>
          <p id={idAyuda('ingredientes')} className={AYUDA}>
            One per line, e.g. “200 g red lentils”.
          </p>
          <textarea
            id={idDe('ingredientes')}
            rows={5}
            className={`${CAMPO} resize-y`}
            {...register('ingredientes')}
            {...aria('ingredientes', true)}
          />
          <MensajeError campo="ingredientes" error={errors.ingredientes} />
        </div>

        <div className={`${BLOQUE} ${ANCHO}`}>
          <label htmlFor={idDe('instrucciones')} className={ETIQUETA}>
            Instructions
            <Obligatorio />
          </label>
          <textarea
            id={idDe('instrucciones')}
            rows={6}
            className={`${CAMPO} resize-y`}
            {...register('instrucciones')}
            {...aria('instrucciones')}
          />
          <MensajeError campo="instrucciones" error={errors.instrucciones} />
        </div>

        <div className={`${BLOQUE} ${ANCHO}`}>
          <label htmlFor={idDe('imagen')} className={ETIQUETA}>
            Photo URL (optional)
          </label>
          <p id={idAyuda('imagen')} className={AYUDA}>
            A link to a photo of your dish, starting with https://
          </p>
          <input id={idDe('imagen')} type="url" autoComplete="url" className={CAMPO} {...register('imagen')} {...aria('imagen', true)} />
          <MensajeError campo="imagen" error={errors.imagen} />
        </div>

        <div className={`flex flex-wrap items-center gap-3 ${ANCHO}`}>
          {/* Deshabilitado SOLO mientras se envía, nunca «hasta que sea válido». */}
          <Boton type="submit" disabled={guardar.isPending}>
            {guardar.isPending ? 'Saving…' : 'Share recipe'}
          </Boton>
          <Boton variante="secundario" onClick={limpiar}>
            Clear form
          </Boton>
        </div>

        {/* Estados del envío: éxito con role="status", error del servidor con role="alert". */}
        <div className={ANCHO}>
          {guardar.isSuccess && (
            <p
              className="rounded-campo border border-current bg-salvia-oscura/10 px-4 py-3 text-salvia-oscura dark:bg-salvia-clara/10 dark:text-salvia-clara"
              role="status"
            >
              ✅ “{guardar.data.nombre}” is now in My recipes.
            </p>
          )}
          {guardar.isError && (
            <p className="rounded-campo border border-current px-4 py-3 text-error dark:text-error-claro" role="alert">
              <span aria-hidden="true">⚠ </span>
              {guardar.error.message}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
