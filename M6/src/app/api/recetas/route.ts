// MI API: /api/recetas — Route Handler (sustituye a json-server de la M4).
// Lo consume la propia app desde el cliente («My recipes», con TanStack Query).
// Métodos: GET (lista) y POST (crear). Cualquier otro (PUT, PATCH...) lo
// responde Next.js con 405 Method Not Allowed sin escribir nada.
// En Next 16 los Route Handlers no se guardan en caché: cada GET lee el almacén.
import { z } from 'zod';
import { crearReceta, listarRecetas, sinEmail } from '@/lib/almacen';
import { esquemaReceta } from '@/schemas/receta';

// GET /api/recetas → 200 con el array (sin emails).
export function GET() {
  return Response.json(listarRecetas().map(sinEmail));
}

// POST /api/recetas → 201 con la receta creada · 400 si el cuerpo no vale.
export async function POST(request: Request) {
  // 1) ¿Es JSON? request.json() lanza si el cuerpo no se puede leer como JSON
  //    (vacío, texto suelto, JSON mal cerrado...). Eso es culpa del cliente: 400.
  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // 2) ¿Es una receta válida? El MISMO esquema que usa el formulario: el
  //    servidor nunca se fía del cliente (se puede llamar al API con curl
  //    saltándose el formulario). 400 con el error de cada campo.
  const resultado = esquemaReceta.safeParse(cuerpo);
  if (!resultado.success) {
    // flattenError: { formErrors: [...], fieldErrors: { nombre: ['...'], ... } }
    return Response.json({ error: 'Invalid recipe', ...z.flattenError(resultado.error) }, { status: 400 });
  }

  // 3) Se guarda con los datos YA limpios de Zod (recortados, números, arrays),
  //    no con lo que mandó el cliente. 201 Created + Location: dónde está la nueva.
  const nueva = crearReceta(resultado.data);
  return Response.json(sinEmail(nueva), {
    status: 201,
    headers: { Location: `/api/recetas/${nueva.id}` },
  });
}
