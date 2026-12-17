/*
=== CARGA SIMULTANEA

Crear dos archivos:

data/peliculas.json
data/configuracion.json
Cargar ambos archivos mediante Promise.all().

Mostrar en la consola:

10 películas cargadas
Videoclub Aurora
 
Obteniendo el combre del videoclub de nombre de configuracion.json)
*/

async function cargarPelis() {
    const [resPeliculas, resConfiguracion] = await Promise.all([
        fetch('../../data/peliculas.json'),
        fetch('../../data/configuracion.json')
    ]);

    const [peliculas, configuracion] = await Promise.all([
        resPeliculas.json(),
        resConfiguracion.json()
    ]);

    console.log(peliculas.length + " películas cargadas");
    console.log(configuracion.nombre);
}

cargarPelis();