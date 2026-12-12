import type { CSSProperties } from 'react';

// Grupos de clases de Tailwind que se repiten en varios componentes (de la M5).
// Son texto normal: Tailwind los encuentra igual al escanear este archivo.

// Foco visible en todo lo interactivo. Es outline (no ring) porque el modo de
// alto contraste de Windows respeta los outline y borra las sombras.
export const FOCO =
  'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-tinta-suave dark:focus-visible:outline-crema-suave';

// Inputs, selects y textareas del formulario. Con error (aria-invalid) el borde
// se pone rojo y más grueso; además sale el mensaje con ⚠, no solo el color.
export const CAMPO = `min-h-11 w-full rounded-campo border border-borde-fuerte bg-campo px-3 py-2 text-base text-tinta aria-invalid:border-2 aria-invalid:border-error dark:border-borde-noche-fuerte dark:bg-cafe-campo dark:text-crema dark:aria-invalid:border-error-claro ${FOCO}`;

// Retraso de la animación de entrada según la posición en la lista: cada ficha
// empieza 80ms después de la anterior (efecto cascada). Se limita a 8 posiciones
// para que en una lista larga la última no tarde segundos en aparecer.
// Va en style porque en Tailwind las clases delay-* son para transiciones, no animaciones.
export const retrasoEntrada = (posicion: number): CSSProperties => ({
  animationDelay: `${Math.min(posicion, 8) * 80}ms`,
});

// Texto secundario (ayudas, metadatos).
export const TEXTO_SUAVE = 'text-tinta-suave dark:text-crema-suave';
