import Link from "next/link";

export default function ProductoNoEncontrado() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Ese producto no está en el bazar</h1>
      <Link href="/bazar">Volver al bazar</Link>
    </main>
  );
}
