/*
=== FILTROS Y ORDENCIÓN
La interfaz debe actualizar el catálogo inmediatamente cuando:

cambie el género
cambie la casilla de disponibles
cambie el orden
Opciones de #orden:

Precio menor
Precio mayor
Valoración mayor
Título A-Z
NOTA: Si has utilizado la propiedad disponible para ocultar las películas que ya están en el alquiler, no utilices la casilla de "Solo disponibles" porque ya estarás mostrando solo las disponibles, déjala sin interacción.

IMPORTANTE: En un entorno real cada película debe ir identificada con un id único. Si has utilizado el índice del array para identificar las películas no puedes reordenar el array o perderás las referencias. La solución para esto es crear un array nuevo para la ordenación, que contenga únicamente los índices de peliculas y ese es el que recorremos. Puedes crear a mano ese array o utilizar el método map: const indices = peliculas.map((pelicula, indice) => indice);, que mapea los índices de peliculas en un nuevo array indices. Después lo que tienes que hacer es recorrer ese nuevo array obteniendo sus valores.
*/