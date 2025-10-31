
const titulo = document.createElement("h1");
titulo.textContent = " Adivina el número (1 - 100)";
document.body.appendChild(titulo);

const input = document.createElement("input");
input.type = "number";
input.placeholder = "Escribe un número";
document.body.appendChild(input);

const boton = document.createElement("button");
boton.textContent = "Adivinar";
document.body.appendChild(boton);

const mensaje = document.createElement("p");
mensaje.textContent = "Intenta adivinar el número secreto.";
document.body.appendChild(mensaje);

const intentosTexto = document.createElement("p");
intentosTexto.textContent = "Intentos: 0";
document.body.appendChild(intentosTexto);

const botonReiniciar = document.createElement("button");
botonReiniciar.textContent = "Reiniciar";
//botonReiniciar.style.display = "none"; // Oculto al inicio
document.body.appendChild(botonReiniciar);

let secreto = Math.floor(Math.random() * 100) + 1;
let intentos = 0;

boton.addEventListener("click", () => {
  const valor = parseInt(input.value);

  if (isNaN(valor) || valor < 1 || valor > 100) {
    mensaje.textContent = "Ingresa un número válido entre 1 y 100.";
    return;
  }

  intentos++;
  intentosTexto.textContent = "Intentos: " + intentos;

  if (valor === secreto) {
    mensaje.textContent = `¡Correcto! El número era ${secreto}. Lo adivinaste en ${intentos} intentos.`;
    boton.disabled = true;
    input.disabled = true;
    botonReiniciar.style.display = "inline";
  } else if (valor < secreto) {
    mensaje.textContent = "Más alto...";
  } else {
    mensaje.textContent = "Más bajo...";
  }

  input.value = "";
  input.focus();
});


botonReiniciar.addEventListener("click", () => {
  secreto = Math.floor(Math.random() * 100) + 1;
  intentos = 0;
  intentosTexto.textContent = "Intentos: 0";
  mensaje.textContent = "Nuevo número generado. ¡Intenta adivinarlo!";
  boton.disabled = false;
  input.disabled = false;
  input.value = "";
  input.focus();
});

const a = document.createElement("a");
a.href = "../index.html";
a.textContent = "Volver a la página principal";
document.body.appendChild(a);

const p7 = document.createElement("p");
p7.appendChild(a);
document.body.appendChild(p7);



