'use client';
// Client Component: lee y escribe localStorage, cambia <html> y responde a onClick.

import { useLayoutEffect } from 'react';
import { CLAVE_TEMA, leerTemaPreferido, type Tema } from '@/lib/tema';
import { FOCO } from '@/lib/estilos';

// Muestra el tema que tienes puesto: en oscuro dice «🌙 Dark» y en claro «☀️ Light».
//
// El texto NO sale de un estado de React. El servidor no puede leer localStorage,
// así que si el texto dependiera del estado, el HTML llegaría siempre con el del
// tema claro y cambiaría al hidratar (se notaba en oscuro al recargar o al
// cambiar de página). En su lugar se pintan las dos etiquetas y el CSS enseña
// solo la que corresponde con dark:, que depende del data-tema que el script
// del <head> pone ANTES de pintar. Así el botón sale bien desde el primer
// momento, con o sin JavaScript cargado.
//
// La etiqueta oculta tiene display: none, así que tampoco cuenta para el nombre
// accesible: el lector de pantalla oye solo la visible («Dark theme, switch to light»).
export function BotonTema() {
  // En desarrollo, el modo estricto de React vuelve a montar <html> y le borra el
  // data-tema que puso el script. Se vuelve a aplicar antes de pintar. En
  // producción no cambia nada (pone el mismo valor que ya había).
  useLayoutEffect(() => {
    document.documentElement.dataset.tema = leerTemaPreferido();
  }, []);

  // El tema actual se lee de <html> en el momento del clic: es la única fuente de verdad.
  const alternar = () => {
    const siguiente: Tema = document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    document.documentElement.dataset.tema = siguiente;
    try {
      localStorage.setItem(CLAVE_TEMA, JSON.stringify(siguiente));
    } catch {
      // Modo incógnito o almacenamiento lleno: el tema cambia pero no se recuerda.
    }
  };

  return (
    <button
      type="button"
      // h-11 = 44px: tamaño mínimo cómodo para tocar con el dedo.
      className={`inline-flex h-11 shrink-0 cursor-pointer items-center rounded-full border border-borde-fuerte bg-ficha px-4 text-sm font-medium text-tinta hover:border-tomate hover:text-tomate dark:border-borde-noche-fuerte dark:bg-cafe-ficha dark:text-crema dark:hover:border-tomate-claro dark:hover:text-tomate-claro ${FOCO}`}
      onClick={alternar}
      title="Change theme"
    >
      <span className="inline-flex items-center gap-2 dark:hidden">
        <span aria-hidden="true">☀️</span> Light
        <span className="sr-only"> theme, switch to dark</span>
      </span>
      <span className="hidden items-center gap-2 dark:inline-flex">
        <span aria-hidden="true">🌙</span> Dark
        <span className="sr-only"> theme, switch to light</span>
      </span>
    </button>
  );
}
