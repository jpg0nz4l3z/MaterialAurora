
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

article.appendChild(div)



//parrafo.appendChild(document.createTextNode("Probar"))
//parrafo.innerHTML = "Probar"
document.getElementById("catalogo").appendChild(article)


/*
<article id="peliculaDestacada" class="card" style="max-width: 320px;">
            <img class="card__poster" src="../../img/interstellar.jpg" alt="Cartel de Interstellar">
            <div class="card__body">
                <h3>Interstellar</h3>
                <p class="card__meta">Christopher Nolan</p>
            </div>
        </article>
        */