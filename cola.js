let cola = [];

function encolar() {
    let num = document.getElementById("numero").value;

    if (num === "") {
        alert("Ingrese un número");
        return;
    }

    cola.push(Number(num));

    document.getElementById("mensaje").textContent =
        "Se agregó: " + num;

    mostrar();
    limpiar();
}

function desencolar() {
    if (cola.length === 0) {
        alert("Cola vacía");
        return;
    }

    let eliminado = cola.shift();

    document.getElementById("mensaje").textContent =
        "Se eliminó: " + eliminado;

    mostrar();
}

function mostrar() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    for (let i = 0; i < cola.length; i++) {
        let li = document.createElement("li");
        li.textContent = cola[i];
        lista.appendChild(li);
    }
}

function limpiar() {
    document.getElementById("numero").value = "";
}