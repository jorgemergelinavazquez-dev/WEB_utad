'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { firmar } from './actions';
import type { Estado } from './estado';

const INICIAL: Estado = { ok: false, mensaje: '' };

// useFormStatus solo funciona en un hijo del <form>
function BotonFirmar() {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="border p-2 disabled:opacity-50">
      {pending ? 'Firmando…' : 'Firmar'}
    </button>
  );
}

export default function FormularioVisita() {
  const [estado, accion] = useActionState(firmar, INICIAL);

  return (
    <form action={accion} className="my-4 flex flex-col items-start gap-2">
      {/* React 19 vacía el formulario tras la acción: defaultValue repone lo escrito */}
      <label>
        Autor:{' '}
        <input name="autor" defaultValue={estado.campos?.autor} className="border p-2" />
      </label>
      <label>
        Mensaje:{' '}
        <input name="mensaje" defaultValue={estado.campos?.mensaje} className="border p-2" />
      </label>
      <BotonFirmar />
      {estado.mensaje && (
        <p role="status" className={estado.ok ? 'text-green-700' : 'text-red-700'}>
          {estado.mensaje}
        </p>
      )}
    </form>
  );
}
