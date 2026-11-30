const secreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;

const input = document.querySelector("#numero");
const boton = document.querySelector("#boton");
const consulta = document.querySelector("#consulta");
const mensaje = document.querySelector("#mensaje");
const marcador = document.querySelector("#marcador");

boton.addEventListener("click", () => {
  const numero = Number(input.value);

  // Vacío se convierte en 0, así que también queda fuera de rango
  if (!Number.isInteger(numero) || numero < 1 || numero > 100) {
    consulta.textContent = "";
    mensaje.textContent = "Escribe un número entero entre 1 y 100.";
    return;
  }

  intentos++;
  marcador.textContent = `Intentos: ${intentos}`;
  consulta.textContent = `Has dicho ${numero}.`;

  if (numero === secreto) {
    mensaje.textContent = `¡Correcto! Intentos: ${intentos}.`;
    boton.disabled = true;
  } else if (numero < secreto) {
    mensaje.textContent = "El número secreto es mayor.";
  } else {
    mensaje.textContent = "El número secreto es menor.";
  }
});
