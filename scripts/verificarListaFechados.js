const containerFechados = document.getElementById("container-fechados");

function verificarListaFechados(listaFechados){
    const itensDaListaFechados = listaFechados.querySelectorAll("li");

    if (itensDaListaFechados.length === 0) {
        containerFechados.style.display = "none";
    } else {
        containerFechados.style.display = "block";
    }
}

export default verificarListaFechados;