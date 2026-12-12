// El slug de la ruta dinámica /recetas/[slug]: «52772-teriyaki-chicken-casserole».
// El id de TheMealDB va delante (es lo que se usa para pedir la receta) y el
// nombre detrás, solo para que la URL se lea bien.

// «Crème Brûlée & Co!» → «creme-brulee-co»
function aTextoDeUrl(texto: string): string {
  return texto
    .normalize('NFD') // separa cada letra de su tilde: «é» → «e» + «´»
    .replace(/[̀-ͯ]/g, '') // y quita las tildes sueltas
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-') // todo lo que no sea letra o número → un solo guion
    .replace(/^-+|-+$/g, ''); // sin guiones al principio ni al final
}

export function crearSlug(id: string, nombre: string): string {
  const nombreUrl = aTextoDeUrl(nombre);
  // Si el nombre se queda en nada (vacío o solo símbolos), el slug es solo el id.
  return nombreUrl ? `${id}-${nombreUrl}` : id;
}

// El id son los dígitos del principio, seguidos de un guion o del final del texto.
// «52772-teriyaki» → «52772» · «52772» → «52772»
// «abc», «», «-52772», «52772abc» → null (la página hará notFound() sin pedir nada)
const ID_AL_PRINCIPIO = /^(\d+)(?:-|$)/;

export function idDesdeSlug(slug: string): string | null {
  return ID_AL_PRINCIPIO.exec(slug)?.[1] ?? null;
}
