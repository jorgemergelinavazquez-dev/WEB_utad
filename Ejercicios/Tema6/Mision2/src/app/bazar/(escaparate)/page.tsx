import { Suspense } from "react";
import Link from "next/link";
import OfertaDelDia from "@/components/OfertaDelDia";
import { getProductos } from "@/lib/bazar";

export default async function BazarPage({ searchParams }: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const productos = await getProductos(q);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">El bazar galáctico</h1>

      <form action="/bazar" className="my-4 flex gap-2">
        <input name="q" defaultValue={q} aria-label="Buscar" className="border p-2" />
        <button className="border p-2">Buscar</button>
      </form>

      {productos.length === 0 && <p>No hay productos con esa búsqueda.</p>}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {productos.map((producto) => (
          <Link key={producto.id} href={`/bazar/${producto.id}`} className="rounded border p-4">
            {/* El enunciado pide <img> en vez de next/image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={producto.thumbnail} alt={producto.title} />
            <h2 className="font-bold">{producto.title}</h2>
            <p>{producto.price} $</p>
          </Link>
        ))}
      </div>

      {/* La rejilla no espera a la oferta: llega después, en streaming */}
      <Suspense fallback={<p className="my-4 p-4">Buscando la oferta del día…</p>}>
        <OfertaDelDia />
      </Suspense>
    </main>
  );
}
