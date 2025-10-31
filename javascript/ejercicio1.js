
var h1 = document.createElement("h1");
h1.textContent = "HTML: Lenguaje de Contenido";
document.body.appendChild(h1);

var p = document.createElement("p");
p.innerHTML = "El <strong>HTML</strong> (HyperText Markup Language) es el lenguaje estándar para la creación de páginas web. Su función principal es <em>estructurar y dar formato al contenido</em>, permitiendo que los navegadores lo interpreten correctamente.";
document.body.append(p);

var h2 = document.createElement("h2");
h2.textContent = "No es un lenguaje de programación";
document.body.appendChild(h2);

var p2 = document.createElement("p2");
p2.innerHTML = "A menudo, los estudiantes confunden HTML con un lenguaje de programación. Sin embargo, HTML <strong>no permite ejecutar lógica</strong>, ni crear algoritmos, ni hacer operaciones matemáticas. Su objetivo es <em>describir el contenido</em> y cómo este se organiza en una página web.";
document.body.appendChild(p2);

var h3 = document.createElement("h3");
h3.textContent = "El concepto de marcado";
document.body.appendChild(h3);

var p3 = document.createElement("p3");
p3.innerHTML = "HTML funciona mediante <strong>etiquetas</strong> o tags que rodean el contenido y le otorgan significado. Por ejemplo, la etiqueta <code>&lt;p&gt;.</code> indica que el texto es un párrafo, mientras que <code>&lt;h1&gt;.</code> indica un encabezado principal.";
document.body.appendChild(p3);

var h4 = document.createElement("h4");
h4.innerHTML = "Estructura básica";
document.body.appendChild(h4)

var p4 = document.createElement("p4");
p4.innerHTML = "Una página HTML comienza con la declaración <code>&lt!DOCTYPE html&gt</code>, seguida por las secciones <strong>&lthead&gt</strong> y <strong>&ltbody&gt</strong>. En el <em>head</em> se definen los metadatos, mientras que en el <em>body</em> se coloca el contenido visible.";
document.body.appendChild(p4);

var h5 = document.createElement("h5");
h5.textContent = "El rol de HTML en la web";
document.body.appendChild(h5);

var p5 = document.createElement("p5");
p5.innerHTML = "En el ecosistema web, HTML es el esqueleto. Luego se complementa con <strong>CSS</strong> para estilos y <strong>JavaScript</strong> para la lógica y la interactividad.";
document.body.appendChild(p5);

var h6 = document.createElement("h6");
h6.textContent = "Conclusión";
document.body.append(h6);

var p6 = document.createElement("p6");
p6.innerHTML = "Aprender HTML es fundamental para cualquier estudiante de desarrollo web. Recordemos: <strong>HTML no es programación</strong>, sino un <em>lenguaje de marcado</em> que define la estructura del contenido en la web.";
document.body.appendChild(p6);

const a = document.createElement("a");
a.href = "../index.html";
a.textContent = "Volver a la página principal";
document.body.appendChild(a);

const p7 = document.createElement("p");
p7.appendChild(a);
document.body.appendChild(p7);
