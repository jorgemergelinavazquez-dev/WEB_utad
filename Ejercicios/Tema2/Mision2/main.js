import {
  ErrorPokedex,
  conTimeout,
  obtenerPokemon,
  obtenerEquipo,
  obtenerEquipoSecuencial,
  obtenerEquipoSeguro,
} from "./pokedex.js";

const EQUIPO = ["bulbasaur", "charmander", "squirtle", "pikachu", "eevee", "snorlax"];

const mostrarError = (error) => {
  if (error instanceof ErrorPokedex) {
    console.log(`${error.name} (código ${error.codigo}): ${error.message}`);
  } else {
    console.log(`Fallo de red o de tiempo: ${error.message}`);
  }
};

try {
  console.log(await obtenerPokemon("pikachu"));

  try {
    await obtenerPokemon("misingno");
  } catch (error) {
    mostrarError(error);
  }

  console.time("secuencial");
  await obtenerEquipoSecuencial(EQUIPO);
  console.timeEnd("secuencial");

  console.time("paralelo");
  await obtenerEquipo(EQUIPO);
  console.timeEnd("paralelo");

  console.log(await obtenerEquipoSeguro(["pikachu", "misingno", "eevee"]));

  // conTimeout con una promesa que no es de la Pokédex
  try {
    await conTimeout(new Promise((r) => setTimeout(r, 1000)), 200);
  } catch (error) {
    mostrarError(error);
  }
} catch (error) {
  mostrarError(error);
}

// Mediciones con console.time (equipo de 6, dos ejecuciones):
// secuencial: 162 ms y 174 ms
// paralelo:    47 ms y  30 ms
