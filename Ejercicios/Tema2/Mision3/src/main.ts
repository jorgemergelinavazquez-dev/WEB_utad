import {
  cancionesIniciales,
  agregar,
  eliminar,
  alternarFavorita,
  duracionTotal,
  ordenarPor,
  porGenero,
  crearInstantanea,
  guardar,
  cargar,
  ultima,
} from "./playlist";
import type { Cancion } from "./tipos";

const nueva: Cancion = {
  id: 6, titulo: "Africa", artista: "Toto", genero: "rock", duracion: 295, favorita: false,
};
const conNueva = agregar(cancionesIniciales, nueva);
const conFavorita = alternarFavorita(conNueva, 1);
const playlist = eliminar(conFavorita, 4);

console.log("Playlist:", playlist);
console.log("Duración total inicial:", duracionTotal(cancionesIniciales));
console.log("Por duración:", ordenarPor(playlist, "duracion"));
console.log("Por género:", porGenero(cancionesIniciales));
console.log("Instantánea:", crearInstantanea(playlist));

guardar(playlist);
console.log("Cargada:", cargar());

// El genérico con dos tipos distintos
console.log("Última canción:", ultima(playlist)?.titulo);
console.log("Último género:", ultima(["rock", "clásica", "synthpop"]));

// Errores a propósito: al descomentarlos el editor los subraya antes de ejecutar.

// ordenarPor(playlist, "precio");
// Argument of type '"precio"' is not assignable to parameter of type 'CampoOrden'.

// nueva.id = 7;
// Cannot assign to 'id' because it is a read-only property.

// const incompleta: Cancion = { id: 8, titulo: "X", artista: "Y", genero: "rock", favorita: false };
// Property 'duracion' is missing in type '{ id: number; titulo: string; artista: string; genero: string; favorita: false; }' but required in type 'Cancion'.
