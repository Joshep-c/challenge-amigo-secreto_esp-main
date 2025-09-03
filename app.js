let listaAmigos = [];

function agregarAmigo() {
    let nombre = document.getElementById("amigo").value;
    listaAmigos.push(nombre);
    actualizarLista();
    document.getElementById("amigo").value = "";
}

function actualizarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    for (const amigo of listaAmigos){
        let item = document.createElement("li");
        item.textContent = amigo;
        lista.appendChild(item);
    }

}

function sortearAmigo(){
    let amigoSeleccionado = listaAmigos[Math.floor(Math.random() * listaAmigos.length)];
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>${amigoSeleccionado}</li>`;
}

function limpiarResultado() {
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = "";
}

function limpiarListaAmigos() {
    listaAmigos = [];
    actualizarLista();
}
