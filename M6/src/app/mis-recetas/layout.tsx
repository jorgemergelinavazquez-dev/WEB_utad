import { Providers } from '@/components/Providers';

// Layout de /mis-recetas (Server Component). Su único trabajo es montar el
// QueryClientProvider (Providers, Client) SOLO aquí: es la única parte de la app
// que usa TanStack Query, así que las demás no cargan esa librería.
// La página va como children: sigue siendo Server Component aunque Providers sea Client.
export default function LayoutMisRecetas({ children }: LayoutProps<'/mis-recetas'>) {
  return <Providers>{children}</Providers>;
}
