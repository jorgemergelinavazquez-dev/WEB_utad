export interface Proyecto {
  slug: string;
  titulo: string;
  descripcion: string;
}

export const proyectos: Proyecto[] = [
  { slug: "recetario", titulo: "Recetario", descripcion: "Buscador de recetas con favoritas." },
  { slug: "trivial", titulo: "Trivial", descripcion: "Juego de preguntas hecho con React." },
  { slug: "tiempo", titulo: "El tiempo", descripcion: "Previsión del tiempo por ciudades." },
];

export function getProyecto(slug: string): Proyecto | undefined {
  return proyectos.find((p) => p.slug === slug);
}
