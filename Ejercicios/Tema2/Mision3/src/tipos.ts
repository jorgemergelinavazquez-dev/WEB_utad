export interface Cancion {
  readonly id: number;
  titulo: string;
  artista: string;
  genero: string;
  duracion: number;
  favorita: boolean;
}

export type CampoOrden = "titulo" | "artista" | "duracion";
