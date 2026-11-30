export const cancionesIniciales = [
  { id: 1, titulo: "Midnight City", artista: "M83", genero: "synthpop", duracion: 243, favorita: false },
  { id: 2, titulo: "Bohemian Rhapsody", artista: "Queen", genero: "rock", duracion: 354, favorita: true },
  { id: 3, titulo: "Clair de Lune", artista: "Debussy", genero: "clásica", duracion: 300, favorita: false },
  { id: 4, titulo: "Blinding Lights", artista: "The Weeknd", genero: "synthpop", duracion: 200, favorita: false },
  { id: 5, titulo: "Para Elisa", artista: "Beethoven", genero: "clásica", duracion: 188, favorita: false },
];

const CLAVE = "aurora-fm";

// Operaciones: devuelven siempre un array nuevo
export const agregar = (lista, cancion) => [...lista, cancion];

export const eliminar = (lista, id) => lista.filter((c) => c.id !== id);

export const alternarFavorita = (lista, id) =>
  lista.map((c) => (c.id === id ? { ...c, favorita: !c.favorita } : c));

// Consultas
export const duracionTotal = (lista) => {
  const total = lista.reduce((suma, c) => suma + c.duracion, 0);
  const minutos = String(Math.floor(total / 60)).padStart(2, "0");
  const segundos = String(total % 60).padStart(2, "0");
  return `${minutos}:${segundos}`;
};

export const ordenarPor = (lista, campo) =>
  lista.toSorted((a, b) =>
    typeof a[campo] === "string" ? a[campo].localeCompare(b[campo]) : a[campo] - b[campo]
  );

export const porGenero = (lista) => Object.groupBy(lista, (c) => c.genero);

// Copia profunda
export const crearInstantanea = (lista) => structuredClone(lista);

// Persistencia
export const guardar = (lista) => localStorage.setItem(CLAVE, JSON.stringify(lista));

export const cargar = () => {
  try {
    const datos = JSON.parse(localStorage.getItem(CLAVE));
    // Puede ser JSON válido pero no una lista (o null si no hay nada guardado)
    return Array.isArray(datos) ? datos : cancionesIniciales;
  } catch {
    return cancionesIniciales;
  }
};
