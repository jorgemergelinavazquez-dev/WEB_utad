import { FOCO } from '../estilos';

// Botón reutilizable: en React los estilos se reutilizan con componentes (no con @apply).
const BASE = `inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-campo font-bold disabled:cursor-progress disabled:opacity-60 ${FOCO}`;

const VARIANTES = {
  // Acción principal. Si el botón abre algo (aria-expanded), al estar abierto se ve hueco.
  principal:
    'border border-transparent bg-tomate px-5 text-white hover:bg-tomate-oscuro aria-expanded:border-tomate aria-expanded:bg-transparent aria-expanded:text-tomate dark:bg-tomate-claro dark:text-cafe dark:hover:bg-tomate-claro-hover dark:aria-expanded:border-tomate-claro dark:aria-expanded:bg-transparent dark:aria-expanded:text-tomate-claro',
  secundario:
    'border border-tomate px-4 text-tomate hover:bg-tomate/10 dark:border-tomate-claro dark:text-tomate-claro dark:hover:bg-tomate-claro/10',
  // Con aspecto de enlace: subrayado para que no dependa solo del color.
  enlace: 'px-2 font-medium text-tinta-suave underline underline-offset-4 hover:text-tinta dark:text-crema-suave dark:hover:text-crema',
};

// En React 19 "ref" llega como una prop más, así que MisRecetas puede seguir usándolo.
export function Boton({ variante = 'principal', type = 'button', className = '', ...props }) {
  return <button type={type} className={`${BASE} ${VARIANTES[variante]} ${className}`} {...props} />;
}
