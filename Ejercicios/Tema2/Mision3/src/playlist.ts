import type { Cancion, CampoOrden } from "./tipos";

export const cancionesIniciales: Cancion[] = [
  { id: 1, titulo: "Midnight City", artista: "M83", genero: "synthpop", duracion: 243, favorita: false },
  { id: 2, titulo: "Bohemian Rhapsody", artista: "Queen", genero: "rock", duracion: 354, favorita: true },
  { id: 3, titulo: "Clair de Lune", artista: "Debussy", genero: "clásica", duracion: 300, favorita: false },
  { id: 4, titulo: "Blinding Lights", artista: "The Weeknd", genero: "synthpop", duracion: 200, favorita: false },
  { id: 5, titulo: "Para Elisa", artista: "Beethoven", genero: "clásica", duracion: 188, favorita: false },
];

const CLAVE = "aurora-fm";

// Operaciones: devuelven siempre un array nuevo
export const agregar = (lista: Cancion[], cancion: Cancion): Cancion[] => [...lista, cancion];

export const eliminar = (lista: Cancion[], id: number): Cancion[] =>
  lista.filter((c) => c.id !== id);

export const alternarFavorita = (lista: Cancion[], id: number): Cancion[] =>
  lista.map((c) => (c.id === id ? { ...c, favorita: !c.favorita } : c));

// Consultas
export const duracionTotal = (lista: Cancion[]): string => {
  const total = lista.reduce((suma, c) => suma + c.duracion, 0);
  const minutos = String(Math.floor(total / 60)).padStart(2, "0");
  const segundos = String(total % 60).padStart(2, "0");
  return `${minutos}:${segundos}`;
};

export const ordenarPor = (lista: Cancion[], campo: CampoOrden): Cancion[] =>
  lista.toSorted((a, b) =>
    campo === "duracion" ? a.duracion - b.duracion : a[campo].localeCompare(b[campo])
  );

// Partial: puede que un género no tenga canciones
export const porGenero = (lista: Cancion[]): Partial<Record<string, Cancion[]>> =>
  Object.groupBy(lista, (c) => c.genero);

// Copia profunda
export const crearInstantanea = (lista: Cancion[]): Cancion[] => structuredClone(lista);

// Persistencia
export const guardar = (lista: Cancion[]): void =>
  localStorage.setItem(CLAVE, JSON.stringify(lista));

export const cargar = (): Cancion[] => {
  try {
    // unknown en vez del any que devuelve JSON.parse
    const datos: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? "null");
    return Array.isArray(datos) ? (datos as Cancion[]) : cancionesIniciales;
  } catch {
    return cancionesIniciales;
  }
};

// Genérico: T es el tipo de los elementos de la lista
export const ultima = <T>(lista: T[]): T | undefined => lista[lista.length - 1];
