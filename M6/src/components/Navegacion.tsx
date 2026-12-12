import { EnlaceNav } from '@/components/EnlaceNav';

// Server Component. Sustituye a las Pestanas de la M5: antes cambiaban un estado
// (vista), ahora cada pestaña es una ruta de verdad con <Link>. A EnlaceNav solo
// le pasan textos (datos serializables), nunca funciones.
const ENLACES = [
  { href: '/recetas', texto: 'Recipes' },
  { href: '/favoritas', texto: '★ Favorites' },
  { href: '/mis-recetas', texto: '✍️ My recipes' },
];

export function Navegacion() {
  return (
    // Grid de 3 columnas iguales en móvil (no caben en una fila a 360px);
    // desde sm: pasan a flex, cada una con su ancho.
    <nav aria-label="Main">
      <ul className="grid grid-cols-3 items-end gap-1 border-b-2 border-borde-fuerte sm:flex dark:border-borde-noche-fuerte">
        {ENLACES.map((enlace) => (
          <li key={enlace.href} className="grid">
            <EnlaceNav href={enlace.href}>{enlace.texto}</EnlaceNav>
          </li>
        ))}
      </ul>
    </nav>
  );
}
