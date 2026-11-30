import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProyecto } from "@/lib/proyectos";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const proyecto = getProyecto(slug);
  if (!proyecto) return { title: "Proyecto no encontrado" };
  return { title: proyecto.titulo, description: proyecto.descripcion };
}

export default async function ProyectoPage({ params }: Props) {
  const { slug } = await params;
  const proyecto = getProyecto(slug);
  if (!proyecto) notFound();

  return (
    <>
      <h1 className="text-2xl font-bold">{proyecto.titulo}</h1>
      <p>{proyecto.descripcion}</p>
    </>
  );
}
