# Tema 6 · Misión 3 · El libro de visitas 📖

🟡 Misión de clase del tema 6 (Framework Next.js) de Programación Web 1.

## Reglas

- Es una **misión de clase** (diapositiva amarilla), no la entrega de la Arena.
- Cumple las fases y **todos** los criterios de aceptación, pero de forma básica: nada de extras. Los retos 🚀 **no** se hacen salvo que te lo pida.
- CSS/estilos: solo lo mínimo que pida la misión (p. ej. una clase para marcar algo); nada de diseño.
- Si al enunciado le faltan datos (vienen «en el cuaderno»), invéntalos tú, sencillos y coherentes con los criterios.
- Comentarios breves en español solo donde ayuden; lo que el enunciado pida anotar o explicar va como comentario.

## Dónde va

Proyecto Next.js en esta misma carpeta: `npx create-next-app@latest . --ts --tailwind --app --src-dir --turbopack --eslint --import-alias "@/*"`. Borra el contenido de ejemplo de la plantilla.

## Enunciado

🟡 IA como pair · ⏱ 2 h · cuaderno 6, nivel 2

🎯 **Objetivo:** libro de visitas con dos puertas: Server Action (`useActionState` + `useFormStatus` + `revalidatePath`) y un Route Handler GET/POST equivalente.
🧰 **Practica:** `'use server'`, validación en servidor, estados del formulario, invalidación de caché, Route Handlers.

### Fases
1. **Almacén:** `src/lib/visitas.ts` en memoria, en `globalThis`.
2. **Server Action:** `firmar(prev, formData)` valida y devuelve `{ ok, mensaje }`.
3. **Formulario:** `FormularioVisita.tsx` (cliente) en `/visitas` (servidor, `force-dynamic`).
4. **Puerta clásica:** `app/api/visitas/route.ts` + un `NOTAS.md` con los comandos `curl` para probarlo.

```ts
// src/app/visitas/actions.ts
'use server';
import { revalidatePath } from 'next/cache';
import { anadirVisita } from '@/lib/visitas';

export async function firmar(prev: Estado, formData: FormData): Promise<Estado> {
  const autor = (formData.get('autor') as string)?.trim();
  const mensaje = (formData.get('mensaje') as string)?.trim();
  if (!autor || !mensaje) return { ok: false, mensaje: 'Campos obligatorios.' };
  await anadirVisita(autor, mensaje);
  revalidatePath('/visitas');
  return { ok: true, mensaje: '¡Firma registrada! 🖊️' };
}
```

`Estado` es `{ ok: boolean; mensaje: string }`: la acción devuelve el resultado, no lanza.

💡 `useActionState` viene de `react`; `useFormStatus` de `react-dom` y en un hijo del `<form>`. React 19 vacía el formulario tras la acción: devuelve los campos y repónlos con `defaultValue`.

### ✅ Criterios
- Campos vacíos → error sin recargar y sin perder lo escrito en el otro campo.
- Mientras se envía, el botón está deshabilitado y muestra «Firmando…».
- Tras firmar, la visita aparece en la lista gracias a `revalidatePath`.
- `GET /api/visitas` devuelve JSON; `POST` valida con 400 si faltan campos.
- Una firma creada por curl aparece en `/visitas` al recargar.
- Comentario de dos frases: cuándo Server Action y cuándo Route Handler.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
