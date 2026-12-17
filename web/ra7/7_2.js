/*
=== PROMESAS Y ASINCRONÍA
Reescribir el ejercicio anterior utilizando:
async
await
try
catch
En el p de la clase hero__content, mostrar mientras se carga:

Cargando catálogo...

y al terminar:

Catálogo cargado
*/

async function cargarPeliculas() {
    await new Promise(resolve => setTimeout(resolve, 3000));
    const respuesta = await fetch('../../data/peliculas.json');
    return await respuesta.json();
}

function crearPeli(peli) {
    const article = document.createElement("article");
    article.id = "peliculaDestacada";
    article.className = "card";
    article.style.maxWidth = "320px;";

    const img = document.createElement("img");
    img.className = "card__poster";
    img.src = "../../" + peli.imagen;
    img.alt = "Cartel de Interstellar";

    article.appendChild(img)

    const div = document.createElement("div");
    div.className = "card__body";

    div.appendChild(crearChild("h3", null, peli.titulo))

    div.appendChild(crearChild("p", "card__meta", peli.director))

    div.appendChild(crearChild("p", "card__meta", peli.anio))

    div.appendChild(crearChild("p", "card__meta", peli.genero))

    div.appendChild(crearChild("p", "card__meta", peli.precio + " €"))

    div.appendChild(crearChild("p", "card__meta", (peli.disponible ? "Disponible" : "Agotada")))

    div.appendChild(crearChild("p", "card__meta", peli.valoracion + " ★"))

    div.appendChild(crearChild("p", "card__meta", peli.sinopsis))

    article.appendChild(div);

    if (peli.disponible) {
        article.className += " disponible";
    } else {
        article.className += " agotada"
    }

    document.getElementById("catalogo").appendChild(article);
}

function crearChild(elemen, classname, contenido) {
    const elemento = document.createElement(elemen);
    elemento.className = classname;
    const elementoTextNode = document.createTextNode(contenido);
    elemento.appendChild(elementoTextNode);

    return elemento;
}

async function mostrarPeliculas() {
    const mensaje = document.querySelector(".hero__content p");

    mensaje.textContent = "Cargando catálogo...";

    try {
        const data = await cargarPeliculas();
        data.forEach(p => crearPeli(p));

        mensaje.textContent = "Catálogo cargado";
    } catch (err) {
        console.log(err);
        mensaje.textContent = "Error al cargar el catálogo";
    }
}

mostrarPeliculas();