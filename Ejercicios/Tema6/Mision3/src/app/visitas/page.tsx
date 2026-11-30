import { getVisitas } from '@/lib/visitas';
import FormularioVisita from './FormularioVisita';

// Se genera en cada petición, para ver siempre las últimas firmas
export const dynamic = 'force-dynamic';

export default async function VisitasPage() {
  const visitas = await getVisitas();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Libro de visitas</h1>
      <FormularioVisita />
      {visitas.length === 0 && <p>Todavía no hay firmas.</p>}
      <ul>
        {visitas.map(({ id, autor, mensaje }) => (
          <li key={id}>
            {autor}: {mensaje}
          </li>
        ))}
      </ul>
    </main>
  );
}
