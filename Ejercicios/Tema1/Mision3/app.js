const tarjeta = document.querySelector("#tarjeta");
const nombre = document.querySelector("#nombre");
const lema = document.querySelector("#lema");
const campo = document.querySelector("#campo");
const boton = document.querySelector("#boton");

// Fase 1: holografía
tarjeta.addEventListener("mouseover", () => tarjeta.classList.add("brillo"));
tarjeta.addEventListener("mouseout", () => tarjeta.classList.remove("brillo"));

// Fase 2: edición en vivo
campo.addEventListener("input", () => {
  nombre.textContent = campo.value.trim() || "Tu nombre";
});

// Fase 3: alternador. El índice solo existe dentro del closure
const crearAlternador = (temas) => {
  let indice = 0;
  return () => {
    indice = (indice + 1) % temas.length;
    return temas[indice];
  };
};

// Fase 4: conectar el botón (la tarjeta empieza con el primer tema)
const temas = ["claro", "oscuro", "neon"];
const siguienteTema = crearAlternador(temas);
let temaActual = temas[0];

boton.addEventListener("click", () => {
  tarjeta.classList.remove(temaActual);
  temaActual = siguienteTema();
  tarjeta.classList.add(temaActual);
});

// Fase 5: el secreto (no salta al escribir una h en el nombre)
document.addEventListener("keydown", (evento) => {
  if (evento.key === "h" && evento.target !== campo) {
    lema.textContent = "✨ Modo holograma desbloqueado";
  }
});

// Demostración: dos alternadores independientes
const letras = crearAlternador(["a", "b"]);
const numeros = crearAlternador([1, 2, 3]);
console.log(letras(), letras(), letras()); // b a b
console.log(numeros()); // 2: no le afectan las llamadas a letras
