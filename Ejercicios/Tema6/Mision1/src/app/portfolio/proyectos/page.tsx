import type { Metadata } from "next";
import Link from "next/link";
import { proyectos } from "@/lib/proyectos";

export const metadata: Metadata = {
  title: "Proyectos",
  description: "Listado de proyectos.",
};

export default function ProyectosPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Proyectos</h1>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {proyectos.map(({ slug, titulo, descripcion }) => (
          <Link key={slug} href={`/portfolio/proyectos/${slug}`} className="rounded border p-4">
            <h2 className="font-bold">{titulo}</h2>
            <p>{descripcion}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
