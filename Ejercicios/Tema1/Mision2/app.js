// No toca el DOM: solo depende de sus parámetros (y del azar)
const forjarClave = (longitud, usarNumeros, usarSimbolos) => {
  let alfabeto = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (usarNumeros) alfabeto += "0123456789";
  if (usarSimbolos) alfabeto += "!@#$%&*?";

  let clave = "";
  for (let i = 0; i < longitud; i++) {
    clave += alfabeto[Math.floor(Math.random() * alfabeto.length)];
  }
  return clave;
};

const longitudInput = document.querySelector("#longitud");
const numeros = document.querySelector("#numeros");
const simbolos = document.querySelector("#simbolos");
const boton = document.querySelector("#boton");
const clave = document.querySelector("#clave");
const aviso = document.querySelector("#aviso");

boton.addEventListener("click", () => {
  const longitud = Number(longitudInput.value);
  const valida = Number.isInteger(longitud) && longitud >= 4 && longitud <= 32;
  aviso.classList.toggle("error", !valida);

  if (!valida) {
    aviso.textContent = "La longitud debe ser un número entero entre 4 y 32.";
    clave.textContent = "";
    return;
  }

  // Si por azar saliera la misma clave que la anterior, se repite
  let nueva;
  do {
    nueva = forjarClave(longitud, numeros.checked, simbolos.checked);
  } while (nueva === clave.textContent);

  aviso.textContent = "";
  clave.textContent = nueva;
});
