/*
=== MODIFICAR UNA TARJETA EXISTENTE

En 02_tarjeta_existente.html, 3 segundos después de la carga, modificar en #peliculaDestacada:
título;
director;
cambiar el estilo CSS max-width a 280px;
un nuevo párrafo añadido desde JavaScript.
*/

setTimeout(() => {
    const peliculaDestacada = document.querySelector("#peliculaDestacada");
    peliculaDestacada.querySelector("h3").innerHTML = "título";
    peliculaDestacada.querySelector("p").innerHTML = "director";
    peliculaDestacada.style.maxWidth = "280px";
    peliculaDestacada.querySelector(".card__body").innerHTML += "<p>Nuevo Parrafo</p>"
    peliculaDestacada.querySelector(".card__body").className = "card__meta"
}, 3000)
