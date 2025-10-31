var h1 = document.createElement("h1");
h1.textContent = "Guia Definitiva: HTML"
document.body.append(h1)

var p = document.createElement("p");
p.textContent = "Seleccione un ejercicio para practicar las etiquetas solicitadas en calse"
document.body.append(p)

var h1 = document.createElement("h1");
h1.textContent = "Ejercicios"
document.body.append(h1);

var a = document.createElement("a");
a.href = "./html/ejercicio1.html";
a.textContent = "Ejercicio #1";
document.body.appendChild(a);

const saltodeLinea = document.createElement("p");
document.body.appendChild(saltodeLinea);

var p = document.createElement("p");
p.innerHTML = "H1-H6 varios <code>&ltp&gt</code>, <code><strong>&ltstrong&gt</strong></code>, <code>&lt<em>em</em>&gt</code>. Tema: HTML como lenguaje decarcado no (programacion)";
document.body.append(p);

var a = document.createElement("a");
a.href = "./html/ejercicio3.html";
a.textContent = "Ejercicio #3";
document.body.appendChild(a);

var p = document.createElement("p");
p.textContent = "Estamos generando un numero aleatorio para que usted lo adivine";
document.body.append(p);

var a = document.createElement("a");
a.href = "./html/ejercicio4.html"
a.textContent = "Ejercicio #4"
document.body.appendChild(a);

var p = document.createElement("p");
p.textContent = "Esto es para un registro de estudiantes.";
document.body.append(p)

