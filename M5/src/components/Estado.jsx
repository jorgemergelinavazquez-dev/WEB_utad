// Mensaje grande y centrado para cargas, listas vacías y errores (antes, la clase .estado).
// Los errores, además del color, llevan el texto del error y un botón para reintentar.
export function Estado({ error = false, children, ...props }) {
  return (
    <p
      className={`my-12 text-center text-lg ${error ? 'text-error dark:text-error-claro' : 'text-tinta-suave dark:text-crema-suave'}`}
      {...props}
    >
      {children}
    </p>
  );
}
