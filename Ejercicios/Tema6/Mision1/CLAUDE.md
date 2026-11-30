# Tema 6 · Misión 1 · Operación Portfolio 🧑‍🚀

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

🟡 IA como pair · ⏱ 1,5–2 h · cuaderno 6, nivel 2

🎯 **Objetivo:** portfolio renderizado en servidor: inicio, listado y detalle de proyectos, SEO real y la frontera servidor/cliente bien trazada.
🧰 **Practica:** rutas anidadas, layouts, Metadata API, Server Components por defecto, Client Components solo en las hojas.

### Fases
1. **Cimientos:** `/portfolio` con su `layout.tsx` y las subrutas `proyectos` y `contacto`.
2. **Datos:** `src/lib/proyectos.ts` tipado (3–4 proyectos con `slug`, título, descripción) y tarjetas Tailwind sencillas desde un Server Component.
3. **Detalle y SEO:** `[slug]` con `await params`, `generateMetadata` y `notFound()` + `not-found.tsx`.
4. **La única hoja cliente:** `EnlaceActivo.tsx` (en la navegación del layout de `/portfolio`).

```tsx
// src/components/EnlaceActivo.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function EnlaceActivo({ href, children }: {
  href: string; children: React.ReactNode;
}) {
  const activo = usePathname() === href;
  return (
    <Link href={href} className={activo ? 'font-bold underline' : ''}>
      {children}
    </Link>
  );
}
```

### ✅ Criterios
- `/portfolio`, `/portfolio/proyectos`, `/portfolio/proyectos/[slug]` y `/portfolio/contacto` funcionan.
- El layout de `/portfolio` envuelve toda la sección y no afecta al resto.
- «View Source» muestra el HTML ya renderizado con títulos y descripciones.
- `generateMetadata` produce un `<title>` distinto por proyecto.
- Un slug inventado muestra tu `not-found.tsx`.
- El único fichero con `'use client'` es `EnlaceActivo.tsx`.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
