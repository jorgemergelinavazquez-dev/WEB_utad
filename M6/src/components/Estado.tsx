import type { ComponentProps } from 'react';

// Mensaje grande y centrado para listas vacías y errores (de la M5).
// Server Component: no tiene estado ni eventos.
type Props = ComponentProps<'p'> & { error?: boolean };

export function Estado({ error = false, className = '', children, ...props }: Props) {
  return (
    <p
      className={`my-12 text-center text-lg ${error ? 'text-error dark:text-error-claro' : 'text-tinta-suave dark:text-crema-suave'} ${className}`}
      {...props}
    >
      {children}
    </p>
  );
}
