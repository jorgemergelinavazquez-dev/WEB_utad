import { cn } from './cn'

export default function Card({ titulo, className, children, ...props }) {
  return (
    <article
      className={cn(
        'rounded-card bg-white p-6 text-gray-900 shadow-lg dark:bg-gray-800 dark:text-gray-100',
        className,
      )}
      {...props}
    >
      <h3 className="font-display text-xl font-bold">{titulo}</h3>
      {children}
    </article>
  )
}
