/*
Utiliza ra6/03_catalogo_vacío.html y duplica el .js en el que construiste el catálogo.
Hasta ahora hemos estado obteniendo los datos de las películas desde un array que copiamos en el propio archivo .js.
Ahora debes eliminar el contenido de ese array y obtener los datos desde el archivo peliculas.json.
Hazlo mediante fetch().
El catálogo debe funcionar igual que lo hacía antes.
*/
async function cargarPeliculas() {
    const respuesta = await fetch('../../data/peliculas.json');

    return await respuesta.json();
}

async function obtenerPelis(){
    const resultado = await fetch("../../tal");

    return await resultado.json()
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

cargarPeliculas()
    .then((data) => {
        data.forEach(p => crearPeli(p));
    })
    .catch((err) => console.log(err));
