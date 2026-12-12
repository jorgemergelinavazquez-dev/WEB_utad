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

// Chapas de los filtros: etiquetas redondas como la categoría de las fichas.
export const CHAPA = `inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm font-medium ${FOCO}`;
// La elegida no depende solo del color: rellena, en negrita y con ✓ en vez del icono.
export const CHAPA_ACTIVA =
  'border-salvia-oscura bg-salvia-oscura font-bold text-white dark:border-salvia-clara dark:bg-salvia-clara dark:text-cafe';
export const CHAPA_INACTIVA =
  'border-borde-fuerte bg-ficha text-tinta hover:border-salvia-oscura hover:text-salvia-oscura dark:border-borde-noche-fuerte dark:bg-cafe-ficha dark:text-crema dark:hover:border-salvia-clara dark:hover:text-salvia-clara';
// Apagada (carne con una dieta elegida): borde discontinuo, tachada y cursor de
// prohibido. No depende solo del gris. El texto sigue en tinta-suave (legible).
export const CHAPA_APAGADA =
  'cursor-not-allowed border-dashed border-borde bg-transparent text-tinta-suave line-through opacity-70 dark:border-borde-noche dark:text-crema-suave';
