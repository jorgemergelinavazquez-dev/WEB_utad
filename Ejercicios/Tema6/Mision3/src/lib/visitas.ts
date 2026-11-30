export interface Visita {
  id: string;
  autor: string;
  mensaje: string;
}

// globalThis conserva las visitas cuando el servidor de desarrollo recarga los
// módulos. Al reiniciar el servidor se pierden: están en memoria.
const almacen = globalThis as typeof globalThis & { visitas?: Visita[] };
almacen.visitas ??= [];
const visitas = almacen.visitas;

export async function getVisitas(): Promise<Visita[]> {
  return visitas;
}

export async function anadirVisita(autor: string, mensaje: string): Promise<Visita> {
  await new Promise((r) => setTimeout(r, 1000)); // simula una base de datos lenta
  const visita = { id: crypto.randomUUID(), autor, mensaje };
  visitas.push(visita);
  return visita;
}
