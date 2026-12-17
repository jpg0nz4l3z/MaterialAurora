/*
=== SISTEMA INTERACTIVO DE CATÁLOGO
Objetivo:
Implementar un sistema de filtrado, búsqueda y ordenamiento del catálogo que has construido en el ejercicio anterior, sin modificar el HTML. Tienes un ejemplo con estilos en aurora_catalogo.html.

Requisitos:
Crear controles interactivos en el DOM:
Input de búsqueda (por título)
Select de ordenamiento (por título, año, calificación)
Checkboxes de géneros (filtros múltiples)
Botón de "Buscar"
Botón "Limpiar"
Actualizar el catálogo al cambiar los filtros y pulsar el botón "Buscar".
Limpiar todos los selectores y devolver el catálogo completo al orden por defecto, al pulsar "Limpiar".
Utilizar la propiedad onclick para la interacción de los botones.
*/
const peliculas = [
    {
        "titulo": "Interstellar",
        "director": "Christopher Nolan",
        "anio": 2014,
        "genero": "Ciencia ficción",
        "precio": 3.99,
        "disponible": true,
        "valoracion": 4.8,
        "sinopsis": "Un grupo de exploradores viaja más allá de nuestra galaxia en busca de un nuevo hogar para la humanidad.",
        "imagen": "img/interstellar.jpg"
    },
    {
        "titulo": "Mad Max: Fury Road",
        "director": "George Miller",
        "anio": 2015,
        "genero": "Acción",
        "precio": 3.49,
        "disponible": false,
        "valoracion": 4.7,
        "sinopsis": "Max se une a Furiosa en una huida desesperada a través de un desierto devastado.",
        "imagen": "img/mad-max-fury-road.jpg"
    },
    {
        "titulo": "The Grand Budapest Hotel",
        "director": "Wes Anderson",
        "anio": 2014,
        "genero": "Comedia",
        "precio": 2.49,
        "disponible": true,
        "valoracion": 4.6,
        "sinopsis": "Las aventuras de un conserje y su joven ayudante en un famoso hotel europeo.",
        "imagen": "img/the-grand-budapest-hotel.jpg"
    },
    {
        "titulo": "Whiplash",
        "director": "Damien Chazelle",
        "anio": 2014,
        "genero": "Drama",
        "precio": 2.99,
        "disponible": true,
        "valoracion": 4.8,
        "sinopsis": "Un joven batería busca alcanzar la excelencia bajo la exigente dirección de un profesor.",
        "imagen": "img/whiplash.jpg"
    },
    {
        "titulo": "Spirited Away",
        "director": "Hayao Miyazaki",
        "anio": 2001,
        "genero": "Animación",
        "precio": 2.49,
        "disponible": true,
        "valoracion": 4.9,
        "sinopsis": "Una niña llega a un mundo fantástico poblado por espíritus y criaturas extraordinarias.",
        "imagen": "img/spirited-away.jpg"
    },
    {
        "titulo": "Arrival",
        "director": "Denis Villeneuve",
        "anio": 2016,
        "genero": "Ciencia ficción",
        "precio": 2.99,
        "disponible": true,
        "valoracion": 4.6,
        "sinopsis": "Una lingüista intenta comunicarse con unas misteriosas criaturas llegadas del espacio.",
        "imagen": "img/arrival.jpg"
    },
    {
        "titulo": "Parasite",
        "director": "Bong Joon-ho",
        "anio": 2019,
        "genero": "Drama",
        "precio": 3.49,
        "disponible": true,
        "valoracion": 4.9,
        "sinopsis": "Una familia consigue introducirse progresivamente en la vida de otra familia de una clase social privilegiada.",
        "imagen": "img/parasite.jpg"
    },
    {
        "titulo": "The Matrix",
        "director": "The Wachowskis",
        "anio": 1999,
        "genero": "Ciencia ficción",
        "precio": 2.99,
        "disponible": true,
        "valoracion": 4.7,
        "sinopsis": "Un programador descubre que la realidad que conoce oculta una verdad mucho más compleja.",
        "imagen": "img/the-matrix.jpg"
    },
    {
        "titulo": "Her",
        "director": "Spike Jonze",
        "anio": 2013,
        "genero": "Romance",
        "precio": 2.49,
        "disponible": true,
        "valoracion": 4.4,
        "sinopsis": "Un hombre desarrolla una relación inesperada con un avanzado sistema operativo.",
        "imagen": "img/her.jpg"
    },
    {
        "titulo": "Get Out",
        "director": "Jordan Peele",
        "anio": 2017,
        "genero": "Terror",
        "precio": 3.49,
        "disponible": true,
        "valoracion": 4.5,
        "sinopsis": "Una visita aparentemente normal a la familia de su pareja se transforma en una experiencia inquietante.",
        "imagen": "img/get-out.jpg"
    }
]

let peliculasFiltradas = [];

const contenedorFiltros = document.querySelector(".filters");

//botón buscar
const botonBuscar = document.createElement("button");
botonBuscar.textContent = "buscar";
contenedorFiltros.appendChild(botonBuscar);
botonBuscar.setAttribute("onclick", "buscarPelicula()");

//botón limpiar
const botonLimpiar = document.createElement("button");
botonLimpiar.textContent = "limpiar";
contenedorFiltros.appendChild(botonLimpiar);
botonLimpiar.setAttribute("onclick", "limpiarPeliculas()");

//checks en generos
const selectGenero = document.querySelector("#genero");
selectGenero.multiple = true;

//añadir opción de año al select
const selectOrden = document.querySelector("#orden");
const optionAnio = document.createElement("option");
optionAnio.value = "año";
optionAnio.textContent = "Año";

selectOrden.appendChild(optionAnio);


const estado = document.getElementById("estado");
estado.classList.add("catalog");

function buscarPelicula() {
    buscarPorTitulo();
    filtroGenero();
    ordenarPelicula();
    //estado.textContent = JSON.stringify(peliculasFiltradas);
    estado.innerHTML = "";

    peliculasFiltradas.forEach(p => {
        estado.appendChild(crearPeli(p));
    })
}

function buscarPorTitulo() {
    const tituloIntroducido = document.getElementById("busqueda").value.toLowerCase();
    peliculasFiltradas = peliculas.filter(p => p.titulo.toLowerCase().includes(tituloIntroducido));
}

function ordenarPelicula() {

    const selectOrdenar = document.getElementById("orden").value;

    switch (selectOrdenar) {
        case "titulo":
            peliculasFiltradas = peliculasFiltradas.sort((a, b) => a.titulo.localeCompare(b.titulo));
            break;
        case "precioAsc":
            peliculasFiltradas = peliculasFiltradas.sort((a, b) => a.precio - b.precio);
            break;
        case "precioDesc":
            peliculasFiltradas = peliculasFiltradas.sort((a, b) => b.precio - a.precio);
            break;
        case "valoracionDesc":
            peliculasFiltradas = peliculasFiltradas.sort((a, b) => b.valoracion - a.valoracion);
            break;
        case "año":
            peliculasFiltradas = peliculasFiltradas.sort((a, b) => a.anio - b.anio);
            break;
    }

}

function limpiarPeliculas() {
    document.getElementById("busqueda").value = "";
    document.getElementById("orden").value = "titulo";
    selectGenero.selectedIndex = 0;

    peliculasFiltradas = [...peliculas];

    //estado.textContent = JSON.stringify(peliculasFiltradas);
    estado.innerHTML = "";

    peliculasFiltradas.forEach(p => {
        estado.appendChild(crearPeli(p));
    })
}

function filtroGenero() {
    const generos = Array.from(selectGenero.selectedOptions).map(o => o.value);

    if (generos.length > 0) {
        peliculasFiltradas = peliculasFiltradas.filter(p => p != "" && generos.includes(p.genero));
    }
}


//de ejercicio anterior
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

    return article;
}

function crearChild(elemen, classname, contenido) {
    const elemento = document.createElement(elemen);
    elemento.className = classname;
    const elementoTextNode = document.createTextNode(contenido);
    elemento.appendChild(elementoTextNode);

    return elemento;
}