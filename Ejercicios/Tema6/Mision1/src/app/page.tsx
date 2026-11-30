import Link from "next/link";

export default function InicioPage() {
  return (
    <main className="p-8">
      <h1>Inicio</h1>
      <Link href="/portfolio">Ver portfolio</Link>
    </main>
  );
}
