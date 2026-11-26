setTimeout(() => {
    const peliculaDestacada = document.querySelector("#peliculaDestacada");
    peliculaDestacada.querySelector("h3").innerHTML = "título";
    peliculaDestacada.querySelector("p").innerHTML = "director";
    peliculaDestacada.style.maxWidth = "280px";
    //const cardBody = peliculaDestacada.querySelector("card__body").innerHTML
    peliculaDestacada.querySelector(".card__body").innerHTML += "<p>Nuevo Parrafo</p>"
    peliculaDestacada.querySelector(".card__body").className = "card__meta"
},3000)

//boton = getComputedStyle

//boton.onclick = () => function()
//boton.setAttribute("onclick", fu())