
const peliculas = [
    {
        id: 1,
        titulo: "Interstellar",
        director: "Christopher Nolan",
        anio: 2014,
        genero: "Ciencia ficción",
        precio: 3.99,
        disponible: true,
        valoracion: 4.8,
        sinopsis: "Un grupo de exploradores viaja más allá de nuestra galaxia en busca de un nuevo hogar para la humanidad.",
        imagen: "img/interstellar.jpg"
    },
    {
        id: 2,
        titulo: "Mad Max: Fury Road",
        director: "George Miller",
        anio: 2015,
        genero: "Acción",
        precio: 3.49,
        disponible: true,
        valoracion: 4.7,
        sinopsis: "Max se une a Furiosa en una huida desesperada a través de un desierto devastado.",
        imagen: "img/mad-max-fury-road.jpg"
    },
    {
        id: 3,
        titulo: "The Grand Budapest Hotel",
        director: "Wes Anderson",
        anio: 2014,
        genero: "Comedia",
        precio: 2.49,
        disponible: true,
        valoracion: 4.6,
        sinopsis: "Las aventuras de un conserje y su joven ayudante en un famoso hotel europeo.",
        imagen: "img/the-grand-budapest-hotel.jpg"
    },
    {
        id: 4,
        titulo: "Whiplash",
        director: "Damien Chazelle",
        anio: 2014,
        genero: "Drama",
        precio: 2.99,
        disponible: true,
        valoracion: 4.8,
        sinopsis: "Un joven batería busca alcanzar la excelencia bajo la exigente dirección de un profesor.",
        imagen: "img/whiplash.jpg"
    },
    {
        id: 5,
        titulo: "Spirited Away",
        director: "Hayao Miyazaki",
        anio: 2001,
        genero: "Animación",
        precio: 2.49,
        disponible: true,
        valoracion: 4.9,
        sinopsis: "Una niña llega a un mundo fantástico poblado por espíritus y criaturas extraordinarias.",
        imagen: "img/spirited-away.jpg"
    },
    {
        id: 6,
        titulo: "Arrival",
        director: "Denis Villeneuve",
        anio: 2016,
        genero: "Ciencia ficción",
        precio: 2.99,
        disponible: true,
        valoracion: 4.6,
        sinopsis: "Una lingüista intenta comunicarse con unas misteriosas criaturas llegadas del espacio.",
        imagen: "img/arrival.jpg"
    },
    {
        id: 7,
        titulo: "Parasite",
        director: "Bong Joon-ho",
        anio: 2019,
        genero: "Drama",
        precio: 3.49,
        disponible: true,
        valoracion: 4.9,
        sinopsis: "Una familia consigue introducirse progresivamente en la vida de otra familia de una clase social privilegiada.",
        imagen: "img/parasite.jpg"
    },
    {
        id: 8,
        titulo: "The Matrix",
        director: "The Wachowskis",
        anio: 1999,
        genero: "Ciencia ficción",
        precio: 2.99,
        disponible: true,
        valoracion: 4.7,
        sinopsis: "Un programador descubre que la realidad que conoce oculta una verdad mucho más compleja.",
        imagen: "img/the-matrix.jpg"
    },
    {
        id: 9,
        titulo: "Her",
        director: "Spike Jonze",
        anio: 2013,
        genero: "Romance",
        precio: 2.49,
        disponible: true,
        valoracion: 4.4,
        sinopsis: "Un hombre desarrolla una relación inesperada con un avanzado sistema operativo.",
        imagen: "img/her.jpg"
    },
    {
        id: 10,
        titulo: "Get Out",
        director: "Jordan Peele",
        anio: 2017,
        genero: "Terror",
        precio: 3.49,
        disponible: true,
        valoracion: 4.5,
        sinopsis: "Una visita aparentemente normal a la familia de su pareja se transforma en una experiencia inquietante.",
        imagen: "img/get-out.jpg"
    }
];


// ==========================================
// VARIABLES Y ELEMENTOS DEL DOM
// ==========================================

let peliculasFiltradas = [...peliculas];

const alquiladas = new Set();

// Catálogo
const catalogo = document.querySelector("#catalogo");
const estado = document.querySelector("#estado");

// Alquiler
const listaAlquiler = document.querySelector("#listaAlquiler");
const numeroAlquiler = document.querySelector("#numeroAlquiler");
const totalAlquiler = document.querySelector("#totalAlquiler");
const vaciarAlquiler = document.querySelector("#vaciarAlquiler");

// Filtros
const busqueda = document.querySelector("#busqueda");
const genero = document.querySelector("#genero");
const soloDisponibles = document.querySelector("#soloDisponibles");
const orden = document.querySelector("#orden");

// Formulario
const formRegistro = document.querySelector("#formRegistro");
const nombre = document.querySelector("#nombre");
const email = document.querySelector("#email");
const edad = document.querySelector("#edad");
const mensajeRegistro = document.querySelector("#mensajeRegistro");


// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

function crearChild(etiqueta, classname, contenido) {

    const elemento = document.createElement(etiqueta);

    if (classname) {
        elemento.className = classname;
    }

    elemento.textContent = contenido;

    return elemento;
}


function crearImagen(peli) {

    const img = document.createElement("img");

    img.className = "card__poster";
    img.src = "../../" + peli.imagen;
    img.alt = `Cartel de ${peli.titulo}`;

    return img;
}


function formatearPrecio(precio) {

    return precio.toLocaleString("es-ES", {
        style: "currency",
        currency: "EUR"
    });
}


function actualizarEstado() {

    estado.textContent =
        `Mostrando ${peliculasFiltradas.length} de ${peliculas.length} películas.`;
}


// ==========================================
// PRÁCTICA 1: CATÁLOGO Y EVENTOS DEL RATÓN
// ==========================================

function crearPeli(peli) {

    const article = document.createElement("article");

    article.id = `pelicula-${peli.id}`;
    article.className = "card";

    article.style.position = "relative";
    article.style.maxWidth = "320px";

    article.classList.add(
        peli.disponible ? "disponible" : "agotada"
    );

    article.appendChild(crearImagen(peli));


    // Información de la película

    const div = document.createElement("div");

    div.className = "card__body";

    div.append(
        crearChild("h3", null, peli.titulo),
        crearChild("p", "card__meta", peli.director),
        crearChild("p", "card__meta", peli.anio),
        crearChild("p", "card__meta", peli.genero),
        crearChild("p", "card__meta", formatearPrecio(peli.precio)),
        crearChild("p", "card__meta", peli.disponible ? "Disponible" : "Agotada"),
        crearChild("p", "card__meta", peli.valoracion + " ★"),
        crearChild("p", "card__meta", peli.sinopsis)
    );

    div.style.display = "none";
    div.style.background = "rgba(0, 0, 0, 0.8)";
    div.style.position = "absolute";
    div.style.inset = "0";
    div.style.overflowY = "auto";


    // ======================================
    // PRÁCTICA 2: BOTÓN ALQUILAR
    // ======================================

    const btnAlquilar = crearChild(
        "button",
        "btn",
        peli.disponible ? "Alquilar" : "Agotada"
    );

    btnAlquilar.type = "button";
    btnAlquilar.disabled = !peli.disponible;

    btnAlquilar.style.marginTop = "auto";
    btnAlquilar.style.width = "100%";


    // Evento alquilar

    btnAlquilar.addEventListener("click", () => {

        alquilarPeli(peli);
    });


    div.appendChild(btnAlquilar);
    article.appendChild(div);


    // Evento al entrar el ratón

    article.addEventListener("mouseenter", () => {

        div.style.display = "flex";
        div.style.flexDirection = "column";

        article.style.borderColor = "rgba(124, 92, 255, .8)";
        article.style.boxShadow = "0 0 0 3px rgba(124, 92, 255, .15)";
        article.style.borderWidth = "3px";

        estado.textContent = peli.titulo;
    });


    // Evento al salir el ratón

    article.addEventListener("mouseleave", () => {

        div.style.display = "none";

        article.style.borderColor = "";
        article.style.boxShadow = "";
        article.style.borderWidth = "";

        actualizarEstado();
    });


    return article;
}


// Mostrar catálogo

function mostrarPelis() {

    catalogo.replaceChildren();

    for (const peli of peliculasFiltradas) {

        catalogo.appendChild(crearPeli(peli));
    }

    if (peliculasFiltradas.length === 0) {

        catalogo.appendChild(
            crearChild(
                "p",
                "notice",
                "No se han encontrado películas."
            )
        );
    }

    actualizarEstado();
}


// ==========================================
// PRÁCTICA 2: GESTIÓN DEL ALQUILER
// ==========================================

function alquilarPeli(peli) {

    // Evitar alquilar una película no disponible

    if (!peli.disponible) {
        return;
    }

    peli.disponible = false;

    alquiladas.add(peli);

    actualizarAlquiler();

    aplicarFiltros();
}


// Crear tarjeta del alquiler

function crearPeliAlquilada(peli) {

    const article = document.createElement("article");

    article.id = `alquiler-${peli.id}`;
    article.className = "card";

    article.style.position = "relative";
    article.style.maxWidth = "140px";

    article.appendChild(crearImagen(peli));


    // EXTRA: Botón devolver

    const btnDevolver = crearChild(
        "button",
        "btn",
        "Devolver"
    );

    btnDevolver.type = "button";

    btnDevolver.style.position = "absolute";
    btnDevolver.style.bottom = "5%";
    btnDevolver.style.left = "50%";
    btnDevolver.style.transform = "translateX(-50%)";


    // Evento devolver

    btnDevolver.addEventListener("click", () => {

        devolverPeli(peli);
    });


    article.appendChild(btnDevolver);

    return article;
}


// Devolver una película

function devolverPeli(peli) {

    if (!alquiladas.has(peli)) {
        return;
    }

    peli.disponible = true;

    alquiladas.delete(peli);

    actualizarAlquiler();

    aplicarFiltros();
}


// Actualizar tarjetas y contadores del alquiler

function actualizarAlquiler() {

    listaAlquiler.replaceChildren();

    if (alquiladas.size === 0) {

        listaAlquiler.classList.remove("catalog");
        listaAlquiler.classList.add("notice");

        listaAlquiler.textContent =
            "Todavía no has seleccionado ninguna película.";

    } else {

        listaAlquiler.classList.remove("notice");
        listaAlquiler.classList.add("catalog");

        for (const peli of alquiladas) {

            listaAlquiler.appendChild(
                crearPeliAlquilada(peli)
            );
        }
    }


    // Número de películas alquiladas

    numeroAlquiler.textContent = alquiladas.size;


    // Precio total del alquiler

    const total = [...alquiladas].reduce(
        (acumulador, peli) => acumulador + peli.precio,
        0
    );

    totalAlquiler.textContent = formatearPrecio(total);


    // Deshabilitar el botón si no hay alquileres

    vaciarAlquiler.disabled = alquiladas.size === 0;
}


// Evento vaciar alquiler

vaciarAlquiler.addEventListener("click", () => {

    // Recuperar la disponibilidad

    for (const peli of alquiladas) {

        peli.disponible = true;
    }

    alquiladas.clear();

    actualizarAlquiler();

    aplicarFiltros();
});


// ==========================================
// PRÁCTICAS 3 Y 4: BÚSQUEDA Y FILTROS
// ==========================================

function aplicarFiltros() {

    // Crear una copia del array original

    peliculasFiltradas = [...peliculas];


    // PRÁCTICA 3: Búsqueda por título

    const textoBusqueda = busqueda.value.trim().toLowerCase();

    if (textoBusqueda !== "") {

        peliculasFiltradas = peliculasFiltradas.filter(peli =>
            peli.titulo.toLowerCase().includes(textoBusqueda)
        );
    }


    // PRÁCTICA 4: Filtro por género

    if (genero.value !== "") {

        peliculasFiltradas = peliculasFiltradas.filter(peli =>
            peli.genero === genero.value
        );
    }


    // Filtro por disponibilidad

    if (soloDisponibles.checked) {

        peliculasFiltradas = peliculasFiltradas.filter(peli =>
            peli.disponible
        );
    }


    // Ordenación

    switch (orden.value) {

        case "titulo":

            peliculasFiltradas.sort((a, b) =>
                a.titulo.localeCompare(b.titulo, "es")
            );

            break;


        case "precioAsc":
        
            peliculasFiltradas.sort((a, b) =>
                a.precio - b.precio
            );

            break;


        case "precioDesc":

            peliculasFiltradas.sort((a, b) =>
                b.precio - a.precio
            );

            break;


        case "valoracionDesc":

            peliculasFiltradas.sort((a, b) =>
                b.valoracion - a.valoracion
            );

            break;
    }


    mostrarPelis();
}


// ==========================================
// EVENTOS DE BÚSQUEDA Y FILTROS
// ==========================================

// Búsqueda interactiva

busqueda.addEventListener("input", () => {

    aplicarFiltros();
});


// Cambio de género

genero.addEventListener("change", () => {

    aplicarFiltros();
});


// Cambio de disponibilidad

soloDisponibles.addEventListener("change", () => {

    aplicarFiltros();
});


// Cambio de orden

orden.addEventListener("change", () => {

    aplicarFiltros();
});


// ==========================================
// PRÁCTICA 5: FORMULARIO DE REGISTRO
// ==========================================

// Desactivar la validación automática del navegador
// para mostrar nuestros propios mensajes.

formRegistro.noValidate = true;

// Función para mostrar mensajes del formulario

function mostrarMensajeRegistro(mensaje, correcto) {

    mensajeRegistro.textContent = mensaje;

    mensajeRegistro.style.color = correcto
        ? "#22c55e"
        : "#ef4444";
}


// Evento enviar formulario

formRegistro.addEventListener("submit", (event) => {
    // Evitar el envío y la recarga de la página

    event.preventDefault();

    // Obtener los valores del formulario

    const nombreUsuario = nombre.value.trim();
    const correoUsuario = email.value.trim();
    const edadUsuario = Number(edad.value);


    // Validar nombre

    if (nombreUsuario.length < 3) {

        mostrarMensajeRegistro(
            "El nombre debe tener al menos 3 caracteres.",
            false
        );

        nombre.focus();

        return;
    }


    // Validar correo electrónico

    const expresionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expresionEmail.test(correoUsuario)) {

        mostrarMensajeRegistro(
            "El correo introducido no tiene formato de email.",
            false
        );

        email.focus();

        return;
    }


    // Validar edad mínima

    if (edadUsuario < 16) {

        mostrarMensajeRegistro(
            "Debes tener al menos 16 años.",
            false
        );

        edad.focus();

        return;
    }


    // Validar edad máxima y valores incorrectos

    if (!Number.isInteger(edadUsuario) || edadUsuario > 120) {

        mostrarMensajeRegistro(
            "Introduce una edad válida entre 16 y 120 años.",
            false
        );

        edad.focus();

        return;
    }


    // Formulario correcto

    mostrarMensajeRegistro(
        "Cuenta creada correctamente.",
        true
    );


    // Limpiar formulario

    formRegistro.reset()
});


// ==========================================
// INICIALIZACIÓN
// ==========================================

aplicarFiltros();

actualizarAlquiler();
