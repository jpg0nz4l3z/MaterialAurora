/*
Utiliza aurora_interactivo.html, y añade a #catalogo el catálogo generado en la Ut. 5.

Utiliza eventListener en lugar de los atributos HTML.

Las tarjetas deben responder a:

mouseenter
mouseleave
Al pasar el ratón por una tarjeta se debe mostrar su título en #estado y se tiene que resaltar su borde.

NOTA: Esto es solo un ejemplo de eventos del ratón. La mejor solución para esto es gestionarlo en CSS:

.card:hover,
.card:focus-visible {
    border-color: rgba(124, 92, 255, .8);
    box-shadow: 0 0 0 3px rgba(124, 92, 255, .15);
    border-width = "3px";
}

NOTA 2: Mejor que los eventos del ratón son los eventos del puntero, que engloban más dispositivos: Utiliza en su lugar onpointerenter...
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
        "disponible": true,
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
let peliculasFiltradas = peliculas;
const alquiladas = new Set();
const numeroAlquiler = document.querySelector("#numeroAlquiler");
const totalAlquiler = document.querySelector("#totalAlquiler");
const listarAlquiler = document.querySelector("#listaAlquiler");
const catalogo = document.getElementById("catalogo");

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

    div.appendChild(crearChild("h3", null, peli.titulo));

    div.appendChild(crearChild("p", "card__meta", peli.director));

    div.appendChild(crearChild("p", "card__meta", peli.anio));

    div.appendChild(crearChild("p", "card__meta", peli.genero));

    div.appendChild(crearChild("p", "card__meta", peli.precio + " €"));

    div.appendChild(crearChild("p", "card__meta", (peli.disponible ? "Disponible" : "Agotada")));

    div.appendChild(crearChild("p", "card__meta", peli.valoracion + " ★"));

    div.appendChild(crearChild("p", "card__meta", peli.sinopsis));


    div.style.display = "none";
    div.style.background = "rgba(0, 0, 0, 0.8)";
    div.style.position = "absolute";
    div.style.top = "0";
    div.style.bottom = "0";

    //BOTÓN ALQUILAR
    const btnAlquilar = document.createElement("button");
    btnAlquilar.classList.add("btn");
    btnAlquilar.textContent = "Alquilar";


    btnAlquilar.addEventListener("click", () => {
        peli.disponible = false;
        listarAlquiler.textContent = "";
        alquiladas.add(peli);

        alquiladas.forEach((peli) => {
            const article = document.createElement("article");
            article.id = "peliculaDestacada";
            article.className = "card";
            article.style.maxWidth = "320px;";

            const img = document.createElement("img");
            img.className = "card__poster";
            img.src = "../../" + peli.imagen;
            article.style.position = "relative";
            article.appendChild(img);


            listarAlquiler.classList.add("catalog");

            //BOTÓN DEVOLVER
            const btnDevolver = document.createElement("button");
            btnDevolver.classList.add("btn");
            btnDevolver.textContent = "Devolver";
            btnDevolver.style.position = "absolute";
            btnDevolver.style.zIndex = "9999";
            btnDevolver.style.bottom = "5%";
            btnDevolver.style.right = "35%";
            btnDevolver.style.left = "35%";

            btnDevolver.addEventListener("click", () => {
                alquiladas.delete(peli);
                article.remove();
                numeroAlquiler.textContent = alquiladas.size;
                totalAlquiler.textContent = [...alquiladas].reduce((acumulador, peli) => acumulador + peli.precio, 0).toFixed(2);
                if (alquiladas.size === 0) {
                    listarAlquiler.textContent = "Todavía no has seleccionado ninguna película.";
                }
            });

            article.appendChild(btnDevolver);

            listarAlquiler.appendChild(article);
        });



        numeroAlquiler.textContent = alquiladas.size;
        totalAlquiler.textContent = [...alquiladas].reduce((acumulador, peli) => acumulador + peli.precio, 0).toFixed(2);
    });

    div.append(btnAlquilar);

    article.style.position = "relative";
    article.appendChild(div);

    article.addEventListener("mouseenter", () => {
        div.style.display = "block";
        article.style.borderColor = "rgba(124, 92, 255, .8)";
        article.style.boxShadown = "0 0 0 3px rgba(124, 92, 255, .15)";
        article.style.borderWidth = "3px";
    });

    article.addEventListener("mouseleave", () => {
        div.style.display = "none";
        article.style.borderColor = "";
        article.style.boxShadown = "";
        article.style.borderWidth = "";
    });



    if (peli.disponible) {
        article.className += " disponible";
    } else {
        article.className += " agotada"
    }

    catalogo.appendChild(article);
}

document.querySelector("#vaciarAlquiler").addEventListener("click", () => {
    alquiladas.clear();
    listarAlquiler.textContent = "Todavía no has seleccionado ninguna película.";
    numeroAlquiler.textContent = 0;
    totalAlquiler.textContent = 0;
});

function crearChild(elemen, classname, contenido) {
    const elemento = document.createElement(elemen);
    elemento.className = classname;
    const elementoTextNode = document.createTextNode(contenido);
    elemento.appendChild(elementoTextNode);

    return elemento;
}

document.querySelector("#soloDisponibles").addEventListener("change", (event) => {
    if (event.target.checked) {
        peliculasFiltradas = peliculas.filter(p => p.disponible);
        mostrarPelis();
    }else{
        peliculasFiltradas = peliculas;
        mostrarPelis();
    }
})

document.querySelector("#busqueda").addEventListener("input", (event) => {

    peliculasFiltradas = peliculas.filter(p => p.titulo.toLowerCase().includes(event.target.value.toLowerCase()));
    mostrarPelis();
     
})

function mostrarPelis() {
    catalogo.textContent = "";
    for (const peli of peliculasFiltradas) {
        crearPeli(peli);
    }
}

mostrarPelis();

