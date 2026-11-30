// Estaba mal: "https://api.pokeapi.co". El dominio correcto es pokeapi.co (sin
// "api." delante) y faltaba la ruta /api/v2/pokemon/.
const BASE = "https://pokeapi.co/api/v2/pokemon/";
const LIMITE_MS = 4000;

export class ErrorPokedex extends Error {
  constructor(mensaje, codigo) {
    super(mensaje);
    this.name = "ErrorPokedex";
    this.codigo = codigo;
  }
}

// Sirve para cualquier promesa: gana la que antes termine
export const conTimeout = (promesa, ms) => {
  let temporizador;
  const limite = new Promise((_, rechazar) => {
    temporizador = setTimeout(() => rechazar(new Error(`Tiempo agotado (${ms} ms)`)), ms);
  });
  return Promise.race([promesa, limite]).finally(() => clearTimeout(temporizador));
};

const consultar = async (nombre) => {
  const respuesta = await fetch(BASE + nombre);
  if (!respuesta.ok) {
    throw new ErrorPokedex(`No se pudo obtener "${nombre}"`, respuesta.status);
  }
  const datos = await respuesta.json();
  return {
    nombre: datos.name,
    id: datos.id,
    tipos: datos.types.map((t) => t.type.name),
    peso: datos.weight,
  };
};

// Ninguna consulta tarda más de 4 s
export const obtenerPokemon = (nombre) => conTimeout(consultar(nombre), LIMITE_MS);

export const obtenerEquipo = (nombres) => Promise.all(nombres.map((n) => obtenerPokemon(n)));

// Solo para comparar tiempos
export const obtenerEquipoSecuencial = async (nombres) => {
  const equipo = [];
  for (const nombre of nombres) {
    equipo.push(await obtenerPokemon(nombre));
  }
  return equipo;
};

export const obtenerEquipoSeguro = async (nombres) => {
  const resultados = await Promise.allSettled(nombres.map((n) => obtenerPokemon(n)));
  return {
    capturados: resultados.filter((r) => r.status === "fulfilled").map((r) => r.value),
    escapados: nombres.filter((_, i) => resultados[i].status === "rejected"),
  };
};
