'use server';
import { revalidatePath } from 'next/cache';
import { anadirVisita } from '@/lib/visitas';
import type { Estado } from './estado';

// Server Action para los formularios de la propia app: se llama directamente y
// puede revalidar la página. Route Handler cuando hace falta una URL pública que
// usen otros clientes (curl, una app móvil, otro servicio).
export async function firmar(prev: Estado, formData: FormData): Promise<Estado> {
  const autor = String(formData.get('autor') ?? '').trim();
  const mensaje = String(formData.get('mensaje') ?? '').trim();
  if (!autor || !mensaje) {
    return { ok: false, mensaje: 'Campos obligatorios.', campos: { autor, mensaje } };
  }
  await anadirVisita(autor, mensaje);
  revalidatePath('/visitas');
  return { ok: true, mensaje: '¡Firma registrada! 🖊️' };
}
