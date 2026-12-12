// MI API: /api/recetas/[id] — Route Handler dinámico.
// Métodos: GET (una receta) y DELETE (borrarla). Los demás → 405 (Next.js).
// Igual que en las páginas, en Next 16 params es una Promise: hay que hacer await.
import { borrarReceta, buscarReceta, sinEmail } from '@/lib/almacen';

type Contexto = { params: Promise<{ id: string }> };

const noEncontrada = () => Response.json({ error: 'Not found' }, { status: 404 });

// GET /api/recetas/:id → 200 con la receta · 404 si no existe.
export async function GET(_request: Request, { params }: Contexto) {
  const { id } = await params;
  const receta = buscarReceta(id);
  return receta ? Response.json(sinEmail(receta)) : noEncontrada();
}

// DELETE /api/recetas/:id → 204 sin cuerpo · 404 si no existe.
// 204 No Content: «hecho, y no hay nada que devolver». Con 204 el cuerpo tiene
// que ir vacío, por eso es new Response(null) y no Response.json(...).
export async function DELETE(_request: Request, { params }: Contexto) {
  const { id } = await params;
  return borrarReceta(id) ? new Response(null, { status: 204 }) : noEncontrada();
}
