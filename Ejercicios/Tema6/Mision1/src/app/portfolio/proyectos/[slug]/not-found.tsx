import Link from "next/link";

export default function ProyectoNoEncontrado() {
  return (
    <>
      <h1 className="text-2xl font-bold">Ese proyecto no existe</h1>
      <Link href="/portfolio/proyectos">Volver a los proyectos</Link>
    </>
  );
}
