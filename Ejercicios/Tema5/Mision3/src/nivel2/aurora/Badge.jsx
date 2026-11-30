import { cn } from './cn'

const COLORES = {
  aurora: 'bg-aurora-100 text-aurora-700 dark:bg-aurora-700 dark:text-aurora-50',
  verde: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-800 dark:text-emerald-50',
  rojo: 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-50',
}

export default function Badge({ color = 'aurora', className, ...props }) {
  return (
    <span
      className={cn('rounded-full px-3 py-1 text-xs font-semibold', COLORES[color], className)}
      {...props}
    />
  )
}
