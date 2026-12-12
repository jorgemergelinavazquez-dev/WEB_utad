import type { Metadata } from 'next';
import { ListaFavoritas } from '@/components/ListaFavoritas';
import { TEXTO_SUAVE } from '@/lib/estilos';

export const metadata: Metadata = { title: 'Favorites' };

// /favoritas (Server Component estático). El título y la explicación salen del
// servidor; la lista es Client porque las favoritas viven en localStorage.
export default function PaginaFavoritas() {
  return (
    <>
      <header className="mb-6">
        <h1 className="font-display text-3xl font-semibold text-tinta dark:text-crema">Favorites</h1>
        <p className={`mt-2 max-w-prose ${TEXTO_SUAVE}`}>
          Recipes you’ve starred. They’re saved in this browser only, so they won’t follow you to another device.
        </p>
      </header>
      <ListaFavoritas />
    </>
  );
}
