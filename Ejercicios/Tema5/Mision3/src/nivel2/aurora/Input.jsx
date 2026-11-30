import { useId } from 'react'
import { cn } from './cn'

export default function Input({ etiqueta, error, className, ...props }) {
  const id = useId()
  const idError = `${id}-error`

  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="font-semibold">
        {etiqueta}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? idError : undefined}
        className={cn(
          'rounded-lg border border-gray-400 bg-white px-3 py-2 text-gray-900 focus-visible:ring-2 focus-visible:ring-aurora-400 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 dark:bg-gray-800 dark:text-gray-100',
          error && 'border-red-600 focus-visible:ring-red-400',
          className,
        )}
        {...props}
      />
      {error && (
        <p id={idError} className="text-sm text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
    </div>
  )
}
