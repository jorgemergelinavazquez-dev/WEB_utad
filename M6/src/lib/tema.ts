// Tema claro/oscuro: lo comparten el script del <head> (layout raíz, servidor)
// y BotonTema (cliente). Por eso aquí no hay nada exclusivo de ningún lado.

export type Tema = 'claro' | 'oscuro';

// Misma clave y mismo formato que en la M4 y la M5: el valor se guarda en JSON
// ("oscuro" con comillas), así que quien ya usaba la Recipe Box conserva su tema.
export const CLAVE_TEMA = 'recetario:tema';

// Tema guardado o, si no hay (o es un valor raro), el del sistema operativo.
// Solo se puede llamar en el navegador.
export function leerTemaPreferido(): Tema {
  try {
    const guardado: unknown = JSON.parse(localStorage.getItem(CLAVE_TEMA) ?? 'null');
    if (guardado === 'claro' || guardado === 'oscuro') return guardado;
  } catch {
    // Sin acceso a localStorage o JSON roto: se usa el del sistema.
  }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro';
}

// El mismo cálculo, escrito como texto para el <script> del <head>. Se ejecuta
// mientras el navegador lee el HTML, antes de pintar y antes de que cargue React:
// así no se ve un destello del tema claro. Es una cadena (y no la función de
// arriba convertida a texto) para no depender de cómo la compile el empaquetador.
export const SCRIPT_TEMA = `(function(){try{var g=JSON.parse(localStorage.getItem(${JSON.stringify(CLAVE_TEMA)})||"null");var t=g==="claro"||g==="oscuro"?g:(matchMedia("(prefers-color-scheme: dark)").matches?"oscuro":"claro");document.documentElement.dataset.tema=t}catch(e){}})()`;
