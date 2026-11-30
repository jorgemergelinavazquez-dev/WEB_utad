import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProducto } from "@/lib/bazar";

type Props = { params: Promise<{ id: string }> };

// Next reutiliza la petición: aunque se llame dos veces, solo se hace un fetch
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const producto = await getProducto(id);
  if (!producto) return { title: "Producto no encontrado" };
  return { title: producto.title, description: producto.description };
}

export default async function ProductoPage({ params }: Props) {
  const { id } = await params;
  const producto = await getProducto(id);
  if (!producto) notFound();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{producto.title}</h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={producto.thumbnail} alt={producto.title} />
      <p>{producto.description}</p>
      <p>{producto.price} $</p>
      <Link href="/bazar">Volver al bazar</Link>
    </main>
  );
}
