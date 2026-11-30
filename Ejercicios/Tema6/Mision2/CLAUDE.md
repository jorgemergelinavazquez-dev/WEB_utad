# Tema 6 · Misión 2 · El bazar galáctico 🛒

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

🟡 IA como pair · ⏱ 2–2,5 h · cuaderno 6, nivel 2

🎯 **Objetivo:** catálogo con datos reales de dummyjson.com, caché con revalidación, streaming, búsqueda por `searchParams` y ficha con `generateMetadata` y `notFound`.
🧰 **Practica:** `fetch` en Server Components, `revalidate` vs `no-store`, `Suspense`, `searchParams`.

### Fases
1. **Capa de datos:** `src/lib/bazar.ts` tipado.
2. **Escaparate:** `/bazar`, rejilla de 12 tarjetas → `/bazar/[id]`.
3. **Búsqueda:** formulario GET clásico (input con `name="q"`) + `await searchParams`.
4. **Ficha:** `await params`, `generateMetadata`, `notFound()`; `loading.tsx` del escaparate en `bazar/(escaparate)/`.
5. **Streaming:** `<OfertaDelDia />` lento en `<Suspense>`.

```ts
// src/lib/bazar.ts
export async function getProductos(q = ''): Promise<Producto[]> {
  const url = q
    ? `https://dummyjson.com/products/search?q=${encodeURIComponent(q)}`
    : 'https://dummyjson.com/products?limit=12';
  const res = await fetch(url, { next: { revalidate: 3600 } }); // ISR: 1 h
  if (!res.ok) throw new Error('El bazar no responde');
  return (await res.json()).products;
}
```

`getProducto(id)` es igual, pero devuelve `null` si la API responde 404 (la página decide `notFound()`) y lanza con cualquier otro fallo. Imagen con `<img src={producto.thumbnail} alt={producto.title} />` (sin `next/image`).

### ✅ Criterios
- `/bazar` muestra 12 productos obtenidos en el servidor (sin `useEffect`, sin `'use client'`).
- `/bazar?q=laptop` filtra usando `await searchParams`.
- `/bazar/1` muestra la ficha y su `<title>` es el nombre del producto.
- `/bazar/99999` responde con tu página not-found y estado 404.
- La oferta del día llega en streaming: primero rejilla, luego oferta.
- Todos los `fetch` llevan opciones de caché explícitas, con un comentario que justifique cada una.

## Al terminar

Indica cómo arrancarlo o ejecutarlo y repasa uno a uno los criterios ✅ diciendo cómo comprobar cada uno.
