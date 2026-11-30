import { anadirVisita, getVisitas } from '@/lib/visitas';

export async function GET() {
  return Response.json(await getVisitas());
}

export async function POST(request: Request) {
  // Si el cuerpo no es JSON válido se trata como vacío
  const datos = await request.json().catch(() => null);
  const autor = typeof datos?.autor === 'string' ? datos.autor.trim() : '';
  const mensaje = typeof datos?.mensaje === 'string' ? datos.mensaje.trim() : '';
  if (!autor || !mensaje) {
    return Response.json({ error: 'Campos obligatorios.' }, { status: 400 });
  }
  const visita = await anadirVisita(autor, mensaje);
  return Response.json(visita, { status: 201 });
}
