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
} from "./playlist.js";

// Se imprime como texto para ver el valor de ese momento (la consola
// muestra los objetos en vivo)
const texto = (valor) => JSON.stringify(valor, null, 2);

const antes = texto(cancionesIniciales);
console.log("Original antes:", antes);

// Operaciones encadenadas
const nueva = { id: 6, titulo: "Africa", artista: "Toto", genero: "rock", duracion: 295, favorita: false };
const conNueva = agregar(cancionesIniciales, nueva);
const conFavorita = alternarFavorita(conNueva, 1);
const playlist = eliminar(conFavorita, 4);
console.log("Playlist:", texto(playlist));

// Consultas
console.log("Duración total inicial:", duracionTotal(cancionesIniciales));
console.log("Por duración:", ordenarPor(playlist, "duracion").map((c) => c.titulo));
console.log("Por título:", ordenarPor(playlist, "titulo").map((c) => c.titulo));
console.log("Por género:", porGenero(cancionesIniciales));

// Instantánea: al cambiar la copia no cambia la lista, ni sus objetos
const instantanea = crearInstantanea(playlist);
instantanea[0].titulo = "CAMBIADO";
console.log("Instantánea:", instantanea[0].titulo, "| Lista:", playlist[0].titulo);

// Persistencia
guardar(playlist);
console.log("Cargada:", texto(cargar()));

const despues = texto(cancionesIniciales);
console.log("Original después:", despues);
console.log("¿Sigue intacto?", antes === despues);
