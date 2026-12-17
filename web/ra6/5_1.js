/*
=== ESTADO DEL CATALOGO

En 01_estado.html en #estado, mostrar:
10 películas disponibles
Después de 3 segundos sustituir el mensaje por:
Catálogo actualizado
sin modificar el HTML.
*/

document.getElementById("estado").innerHTML = "10 películas disponibles"

setTimeout(() => {
    document.getElementById("estado").innerHTML = "Catálogo actualizado"
}, 3000)