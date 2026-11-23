const peliculas = [
    {
        titulo: "Interstellar",
        genero: "Ciencia ficción",
        precio: 3.99,
        disponible: true,
        valoracion: 4.8
    },
    {
        titulo: "Arrival",
        genero: "Ciencia ficción",
        precio: 2.99,
        disponible: true,
        valoracion: 4.6
    },
    {
        titulo: "The Matrix",
        genero: "Ciencia ficción",
        precio: 2.99,
        disponible: true,
        valoracion: 4.7
    },
    {
        titulo: "Spirited Away",
        genero: "Animación",
        precio: 2.49,
        disponible: true,
        valoracion: 4.9
    },
    {
        titulo: "Whiplash",
        genero: "Drama",
        precio: 2.99,
        disponible: true,
        valoracion: 4.8
    },
    {
        titulo: "Mad Max: Fury Road",
        genero: "Acción",
        precio: 3.49,
        disponible: false,
        valoracion: 4.7
    }
];

/* EJERCICIO 1 ================================================================= */
const botonBuscar = document.querySelector("#buscador button");
botonBuscar.onclick = () => buscarPeliculas();

const estadoBusqueda = document.querySelector("#estadoBusqueda");
const resultadosBusqueda = document.querySelector("#resultadosBusqueda");
const anchoVentanaBusqueda = document.querySelector("#anchoVentanaBusqueda");

function buscarPeliculas() {
    anchoVentanaBusqueda.textContent = `${window.innerWidth} px`
    const entradaTitulo = window.prompt("Escribe el título", "");

    if (entradaTitulo == null) {
        estadoBusqueda.textContent = "Busqueda cancelada"
        return;
    }

    const entradaGenero = window.prompt("Escribe el genero", "");

    if (entradaGenero == null) {
        estadoBusqueda.textContent = "Busqueda cancelada"
        return;
    }

    const tituloIngresado = entradaTitulo.trim().toLowerCase();
    const generoIngresado = entradaGenero.trim().toLocaleLowerCase();

    const pelisCumplenCriterios = peliculas
        .filter(p => p.disponible)
        .filter(p => p.titulo.toLocaleLowerCase().includes(tituloIngresado) && (generoIngresado === "" || p.genero.toLowerCase() === generoIngresado));

    const pelisOrdenadas = pelisCumplenCriterios.sort((a, b) =>
        b.valoracion - a.valoracion ||
        a.precio - b.precio ||
        a.titulo.localeCompare(b.titulo))
        .slice(0, 3);

    estadoBusqueda.textContent = `${pelisCumplenCriterios.length} peliculas cumplen con los criterios`

    resultadosBusqueda.textContent = `${JSON.stringify(pelisOrdenadas)}`
}

let peliculasAlquiladas = [];
let dinero = 7;
const sectionAlquiler = document.querySelectorAll("#alquiler button");
const buttonAnadir = sectionAlquiler[0];
const buttonVaciar = sectionAlquiler[1];

const listaAlquiler = document.querySelector("#listaAlquiler");
const restanteAlquiler = document.querySelector("#restanteAlquiler");
const numeroAlquiler = document.querySelector("#numeroAlquiler");
const totalAlquiler = document.querySelector("#totalAlquiler");

buttonAnadir.onclick = () => anadirPelicula();
buttonVaciar.onclick = () => vaciarAlquiler();

const ventanaAlquiler = document.querySelector("#alquiler")
let anchoVentanaAlquiler = ventanaAlquiler.clientWidth;
const ventanaAlquilerShow = document.querySelector("#anchoVentanaAlquiler");

/* EJERCICIO 2 ================================================================= */
function anadirPelicula() {
    anchoVentanaAlquiler = ventanaAlquiler.clientWidth;
    ventanaAlquilerShow.textContent = `Ancho de la ventana: ${anchoVentanaAlquiler}`
    const mensajeAlquiler = document.querySelector("#mensajeAlquiler");

    alert(JSON.stringify(peliculas));

    const tituloEntrada = window.prompt("Escribe el título", "");


    const tituloIngresado = tituloEntrada.trim().toLowerCase();

    const indicePeliculaEcontrada = peliculas.findIndex(
        p => p.titulo.trim().toLowerCase() === tituloIngresado);

    let validaciones = ""

    if (tituloIngresado == "") {
        validaciones += "El título no debe estar vacío\n";
    }

    if (indicePeliculaEcontrada === -1) {
        validaciones += "No existe una película con ese título\n";
    } else {
        if (!peliculas[indicePeliculaEcontrada].disponible) {
            validaciones += "La película debe estar disponible para alquilarla\n"
        }

        if (peliculas[indicePeliculaEcontrada].precio * 100 > dinero * 100) {
            validaciones += ", No tienes suficiente dinero "
        }
    }

    if (validaciones !== "") {
        mensajeAlquiler.textContent = validaciones;
        return;
    } else {
        mensajeAlquiler.textContent = "Alquiler confirmado";
    }

    peliculasAlquiladas.push(peliculas[indicePeliculaEcontrada]);
    peliculas[indicePeliculaEcontrada].disponible = false;
    dinero = ((dinero * 100) - (peliculas[indicePeliculaEcontrada].precio*100))/100;

    listaAlquiler.textContent = JSON.stringify(peliculasAlquiladas);

    numeroAlquiler.textContent = peliculasAlquiladas.length;

    totalAlquiler.textContent = peliculasAlquiladas.reduce((acc, pelicula) => acc + pelicula.precio, 0);

    restanteAlquiler.textContent = `${dinero} €`;
}

function vaciarAlquiler() {
    anchoVentanaAlquiler = ventanaAlquiler.clientWidth;
    ventanaAlquilerShow.textContent = `Ancho de la ventana: ${anchoVentanaAlquiler}`
    peliculasAlquiladas.forEach(p => p.disponible = true);
    peliculasAlquiladas = [];
    numeroAlquiler.textContent = "0";
    totalAlquiler.textContent = "0 €"
    listaAlquiler.textContent = "Todavia no has seleccionado ninguna película"
    dinero = 7;
    restanteAlquiler.textContent = `${dinero} €`

}

/* EJERCICIO 3 ================================================================= */

const divPromocion = document.querySelector("#promocion")
const botonCalcularPromo = document.querySelector("#promocion button");
const divResultadoPromocion = document.querySelector("#resultadoPromocion");
const showResultAnchoVentana = document.querySelector("#anchoVentanaPromocion");

botonCalcularPromo.onclick = () => calcularPromocion();

function calcularPromocion() {
    showResultAnchoVentana.textContent = divPromocion.clientWidth;

    let mejorPareja = null;
    let mejorValoracion = -1;
    let mejorPrecio = Infinity;

    // Recorrer todas las parejas sin repetirlas
    for (let i = 0; i < peliculas.length; i++) {
        for (let j = i + 1; j < peliculas.length; j++) {

            const pelicula1 = peliculas[i];
            const pelicula2 = peliculas[j];

            // Comprobar que ambas están disponibles
            if (!pelicula1.disponible || !pelicula2.disponible) {
                continue;
            }

            // Convertir precios a céntimos
            const precio1 = Math.round(pelicula1.precio * 100);
            const precio2 = Math.round(pelicula2.precio * 100);
            const precioTotal = precio1 + precio2;

            // Comprobar que no supera los 6 €
            if (precioTotal > 600) {
                continue;
            }

            // Sumar valoraciones evitando errores decimales
            const valoracionTotal = Math.round(
                (pelicula1.valoracion + pelicula2.valoracion) * 100
            );

            // Elegir la mejor pareja
            if (
                valoracionTotal > mejorValoracion ||
                (valoracionTotal === mejorValoracion &&
                    precioTotal < mejorPrecio)
            ) {
                mejorValoracion = valoracionTotal;
                mejorPrecio = precioTotal;
                mejorPareja = [pelicula1, pelicula2];
            }
        }
    }

    // Mostrar el resultado
    if (mejorPareja !== null) {
        divResultadoPromocion.innerHTML = `
            <h3>Mejor promoción</h3>
            <p>${mejorPareja[0].titulo}:
                ${mejorPareja[0].precio.toFixed(2)} €</p>
            <p>${mejorPareja[1].titulo}:
                ${mejorPareja[1].precio.toFixed(2)} €</p>
            <p>Precio total:
                ${(mejorPrecio / 100).toFixed(2)} €</p>
            <p>Suma de valoraciones:
                ${mejorValoracion / 100}</p>
        `;
    } else {
        divResultadoPromocion.textContent = "No existe ninguna pareja válida.";
    }
}


/*VERSION 2 ---------------------------------------*/


function calcularPromocion2() {
    const resultado = document.querySelector("#resultadoPromocion");
    const ancho = document.querySelector("#anchoVentanaPromocion");

    // Actualizar el ancho de la ventana
    ancho.textContent = window.innerWidth + " px";

    // Set para guardar las películas disponibles sin repetir objetos
    const disponibles = [...new Set(
        peliculas.filter(pelicula => pelicula.disponible)
    )];

    // Map para guardar los datos de cada película
    const catalogo = new Map();

    for (const pelicula of disponibles) {
        catalogo.set(pelicula, {
            precio: Math.round(pelicula.precio * 100),
            valoracion: Math.round(pelicula.valoracion * 100)
        });
    }

    let mejorPareja = null;
    let mejorPrecio = Infinity;
    let mejorValoracion = -Infinity;

    // Recorrer las películas con iteradores
    for (const [i, pelicula1] of disponibles.entries()) {
        for (const [j, pelicula2] of disponibles.entries()) {

            // Evitar películas iguales y parejas repetidas
            if (j <= i) continue;

            const datos1 = catalogo.get(pelicula1);
            const datos2 = catalogo.get(pelicula2);

            const precioTotal = datos1.precio + datos2.precio;
            const valoracionTotal =
                datos1.valoracion + datos2.valoracion;

            // No superar los 600 céntimos
            if (precioTotal > 600) continue;

            // Comparar valoración y después precio
            if (
                valoracionTotal > mejorValoracion ||
                (valoracionTotal === mejorValoracion &&
                    precioTotal < mejorPrecio)
            ) {
                mejorPareja = [pelicula1, pelicula2];
                mejorPrecio = precioTotal;
                mejorValoracion = valoracionTotal;
            }
        }
    }

    // Mostrar resultado
    if (mejorPareja === null) {
        resultado.textContent = "No existe ninguna pareja válida.";
        return;
    }

    resultado.innerHTML = `
        <h3>Mejor promoción</h3>

        ${mejorPareja.map(pelicula => `
            <p>
                ${pelicula.titulo}:
                ${pelicula.precio.toFixed(2)} €
            </p>
        `).join("")}

        <p>Precio total:
            ${(mejorPrecio / 100).toFixed(2)} €
        </p>

        <p>Suma de valoraciones:
            ${mejorValoracion / 100}
        </p>
    `;
}
