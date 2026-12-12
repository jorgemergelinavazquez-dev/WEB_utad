'use client';
// Client Component: QueryClientProvider usa contexto de React, que solo existe
// en el cliente. Se monta SOLO en /mis-recetas (su layout), que es lo único que
// usa TanStack Query; el resto de la app no carga esa librería.
//
// Envuelve las páginas como children SIN convertirlas en cliente: un Client
// Component puede recibir Server Components ya pintados como children.

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  // useState con función: el QueryClient se crea una vez por visitante y se
  // mantiene entre renders. Si fuera un «const queryClient = new QueryClient()»
  // fuera del componente, en el servidor lo compartirían todas las peticiones
  // (la caché de un usuario podría acabar en la página de otro).
  const [queryClient] = useState(() => new QueryClient());

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
