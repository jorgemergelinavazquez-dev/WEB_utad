// Llamadas a MI API (/api/recetas) desde el NAVEGADOR. Las usan los Client
// Components de «My recipes» a través de TanStack Query. Así se cumple que el
// Route Handler lo «consume la propia app».
// (Los Server Components no llaman a su propio API: si necesitaran las recetas,
// leerían directamente src/lib/almacen.ts.)
import { z } from 'zod';
import { esquemaRecetaGuardada, type RecetaGuardada, type RecetaNueva } from '@/schemas/receta';

const URL_RECETAS = '/api/recetas';

// Error con lo que dice el API. Si fue un 400 de Zod, trae el error de cada
// campo para que el formulario lo pinte debajo del campo que toca.
export class ErrorApi extends Error {
  constructor(
    message: string,
    readonly status?: number,
    readonly campos: Record<string, string[] | undefined> = {},
  ) {
    super(message);
    this.name = 'ErrorApi';
  }
}

// fetch solo falla si no hay red: un 400 o un 500 llegan como respuestas
// «normales», así que hay que mirar respuesta.ok a mano.
async function pedir(url: string, opciones: RequestInit = {}): Promise<Response> {
  let respuesta: Response;
  try {
    respuesta = await fetch(url, opciones);
  } catch (error) {
    // Si TanStack Query cancela la petición (signal), el AbortError pasa tal cual.
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new Error("Couldn't reach the recipes API. Check your connection and try again.", { cause: error });
  }
  if (!respuesta.ok) {
    const cuerpo = await respuesta.json().catch(() => ({}));
    throw new ErrorApi(
      cuerpo.error === 'Invalid recipe'
        ? 'The server rejected the recipe. Check the highlighted fields.'
        : `Something went wrong on the recipes API (HTTP ${respuesta.status}).`,
      respuesta.status,
      cuerpo.fieldErrors ?? {},
    );
  }
  return respuesta;
}

// queryFn de ['misRecetas']. Valida con Zod CADA receta que llega (bonus de la
// M4: tampoco nos fiamos del servidor). Las que no cumplen el esquema no se
// pintan; se cuentan para avisar al usuario y se detallan en la consola.
export async function obtenerMisRecetas(signal?: AbortSignal) {
  const datos: unknown = await (await pedir(URL_RECETAS, { signal })).json();
  if (!Array.isArray(datos)) {
    throw new Error('The recipes API sent something unexpected. Please try again later.');
  }

  const recetas: RecetaGuardada[] = [];
  let descartadas = 0;
  for (const dato of datos) {
    const resultado = esquemaRecetaGuardada.safeParse(dato);
    if (resultado.success) {
      recetas.push(resultado.data);
    } else {
      descartadas++;
      console.warn(`Receta descartada. Zod dice:\n${z.prettifyError(resultado.error)}`);
    }
  }
  return { recetas, descartadas };
}

// Manda la receta YA validada por el formulario. El servidor la vuelve a validar
// con el mismo esquema y pone el id y la fecha.
export async function crearReceta(receta: RecetaNueva): Promise<RecetaGuardada> {
  const respuesta = await pedir(URL_RECETAS, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(receta),
  });
  const resultado = esquemaRecetaGuardada.safeParse(await respuesta.json());
  if (!resultado.success) {
    throw new Error('Your recipe was saved, but the server’s reply looks wrong. Check My recipes.');
  }
  return resultado.data;
}

// 204 sin cuerpo si va bien: no hay nada que leer.
export async function borrarReceta(id: string): Promise<void> {
  await pedir(`${URL_RECETAS}/${encodeURIComponent(id)}`, { method: 'DELETE' });
}
