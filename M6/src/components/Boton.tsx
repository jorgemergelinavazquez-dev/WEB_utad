import type { ComponentProps } from 'react';
import { FOCO } from '@/lib/estilos';

// Botón reutilizable (de la M5): en React los estilos se reutilizan con
// componentes, no con @apply. No lleva 'use client': no tiene estado ni efectos;
// si recibe un onClick, es porque lo usa un Client Component.
const BASE = `inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-campo font-bold disabled:cursor-progress disabled:opacity-60 ${FOCO}`;

const VARIANTES = {
  principal:
    'border border-transparent bg-tomate px-5 text-white hover:bg-tomate-oscuro dark:bg-tomate-claro dark:text-cafe dark:hover:bg-tomate-claro-hover',
  secundario:
    'border border-tomate px-4 text-tomate hover:bg-tomate/10 dark:border-tomate-claro dark:text-tomate-claro dark:hover:bg-tomate-claro/10',
  // Con aspecto de enlace: subrayado para que no dependa solo del color.
  enlace: 'px-2 font-medium text-tinta-suave underline underline-offset-4 hover:text-tinta dark:text-crema-suave dark:hover:text-crema',
};

type Props = ComponentProps<'button'> & { variante?: keyof typeof VARIANTES };

export function Boton({ variante = 'principal', type = 'button', className = '', ...props }: Props) {
  return <button type={type} className={`${BASE} ${VARIANTES[variante]} ${className}`} {...props} />;
}
