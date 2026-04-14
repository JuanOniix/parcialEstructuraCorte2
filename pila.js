// Creamos la pila (arreglo)
let pila = [];

// AGREGAR (PUSH)
function pushPersona() {
    let nombre = document.getElementById("nombre").value;
    let edad = document.getElementById("edad").value;

    if (nombre === "" || edad === "") {
        alert("Ingrese datos");
        return;
    }

    let persona = {
        nombre: nombre,
        edad: edad
    };

    pila.push(persona); // agrega al final

    mostrar();
}

// ELIMINAR (POP)
function popPersona() {
    if (pila.length === 0) {
        alert("Pila vacía");
        return;
    }

    pila.pop(); // elimina el último

    mostrar();
}

// MOSTRAR PILA
function mostrar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    // mostramos desde el último al primero
    for (let i = pila.length - 1; i >= 0; i--) {
        let li = document.createElement("li");
        li.textContent = pila[i].nombre + " - " + pila[i].edad;
        lista.appendChild(li);
    }
}