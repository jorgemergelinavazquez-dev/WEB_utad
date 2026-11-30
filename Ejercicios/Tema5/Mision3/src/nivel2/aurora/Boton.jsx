import { cn } from './cn'

const VARIANTES = {
  solido: 'bg-aurora-600 text-white enabled:hover:bg-aurora-700',
  contorno:
    'border-aurora-600 text-aurora-700 enabled:hover:bg-aurora-50 dark:border-aurora-300 dark:text-aurora-200 dark:enabled:hover:bg-gray-800',
  fantasma:
    'text-aurora-700 enabled:hover:bg-aurora-100 dark:text-aurora-200 dark:enabled:hover:bg-gray-800',
}

const TAMANOS = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2',
  lg: 'px-6 py-3 text-lg',
}

export default function Boton({
  variante = 'solido',
  tamano = 'md',
  type = 'button',
  className,
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'cursor-pointer rounded-lg border border-transparent font-semibold transition focus-visible:ring-2 focus-visible:ring-aurora-400 focus-visible:ring-offset-2 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50',
        VARIANTES[variante],
        TAMANOS[tamano],
        className,
      )}
      {...props}
    />
  )
}
