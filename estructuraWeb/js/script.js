/* Imprimir lista de nombres 
Crea un programa en javascript que cumpla  con lo siguiente:

1. Define una lista de objetos llamado grupo.
    Este objeto debe tener una lista de 10 nombres por nombre y apellido.

2. Crea una funcion llamada imprimirNombres.
    Esta funcion  debe recorrer la lista de nombres y mostrarlos en la consola uno a uno.

3. llama a la funcion imprimirNombres para mostrar todos los nombres.*/

var grupo = {
    nombres: [
    "pedro osuna",
    "eduardo carillo",
    "joaquin tiznado",
    "carlos barbosa",
    "cosme fulanito"
    "jose manuel",
    "radames hernandez",
    "jesus rojas",
    "leslye guadalupe",
    "carlos hernandez",
    ]

};

function imprimirNombres() {
    for(var i = 0; i < grupo.nombres.length; i++) {
        console.log(grupo.nombres[i]);
    } 
}

imprimirNombres();


