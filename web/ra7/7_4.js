/*
=== CANCELACIÓN Y DEPURACIÓN ASÍNCRONA
Realizar una petición mediante fetch() utilizando AbortController.

Utiliza los dos botones de aurora_async.html:

#btnCargar inicia la petición.
#btnCancelar la cancela.

Mostrar:

Carga cancelada.

cuando la petición haya sido abortada.

Utilizar las herramientas de desarrollo para localizar un error provocado deliberadamente en una promesa.
*/

async function cargarPeliculas(signal) {
    const respuesta = await fetch('../../data/peliculas.json', {
        signal: signal
    });


    /*await new Promise((resolve, reject) => {
        reject(new Error("Error provocado deliberadamente"));
    });*/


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
let controlador;
async function mostrarPeliculas() {
    controlador = new AbortController();

    const mensaje = document.querySelector(".hero__content p");

    mensaje.textContent = "Cargando catálogo...";

    try {
        const data = await cargarPeliculas(controlador.signal);

        data.forEach(p => crearPeli(p));

        mensaje.textContent = "Catálogo cargado";

    } catch (err) {
        if (err.name === "AbortError") {
            mensaje.textContent = "Carga cancelada.";
        } else {
            mensaje.textContent = "Error al cargar el catálogo";
            console.log(err);
        }
    }
}

document.getElementById("btnCargar").addEventListener("click", () => {
    mostrarPeliculas();
});

document.getElementById("btnCancelar").addEventListener("click", () => {
    if (controlador) {
        controlador.abort();
    }
});

/*Para probar la cancelación de una petición real, puedes utilizar las herramientas de desarrollo de Chrome:
1. Pulsa F12.
2. Entra en la pestaña Network (Red).
3. Activa Disable cache.
4. Cambia No throttling por Slow 3G o una opción equivalente de conexión lenta.
5. Pulsa Cargar y, antes de que termine, pulsa Cancelar.*/