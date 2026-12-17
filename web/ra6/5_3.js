/*
=== CREAR UNA TARJETA

En 03_catalogo_vacio.html, crear mediante JavaScript un article con los párrafos:

Interstellar
Ciencia ficción
2014
3,99 €
4,8 ★

Insertarlo dentro de:

<section id="catalogo"></section>
*/
const article = document.createElement("article");
article.id = "peliculaDestacada";
article.className = "card";
article.style.maxWidth = "320px;";

const img = document.createElement("img");
img.className = "card__poster";
img.src = "../../img/interstellar.jpg";
img.alt = "Cartel de Interstellar";

article.appendChild(img)

const div = document.createElement("div");
div.className = "card__body";

const h3 = document.createElement("h3");
const h3TexNode = document.createTextNode("Interstellar");
h3.appendChild(h3TexNode);

div.appendChild(h3)

const p = document.createElement("p");
p.className = "card__meta";
const pTextNode = document.createTextNode("Christopher Nolan");
p.appendChild(pTextNode);

div.appendChild(p)

const genero = document.createElement("p");
genero.className = "card__meta";
genero.textContent = "Ciencia ficción";

const anio = document.createElement("p");
anio.classList.add("card__meta");
anio.textContent = "2014";

const precio = document.createElement("p");
precio.classList.add("card__meta");
precio.textContent = "3.99 €";

const calificacion = document.createElement("p");
calificacion.classList.add("card__meta");
calificacion.textContent = "4,8 ★"

div.append(genero, anio, precio, calificacion)

article.appendChild(div)

document.getElementById("catalogo").appendChild(article)
