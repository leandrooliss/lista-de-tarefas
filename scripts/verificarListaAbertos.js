const mensagemListaVazia = document.querySelector(".lista__aviso");

function verificarListaAbertos(listaAbertos){
    const itensDaLista = listaAbertos.querySelectorAll("li");

    if( itensDaLista.length === 0) {
        mensagemListaVazia.style.display = "block";
    } else {
        mensagemListaVazia.style.display = "none";
    }

}

export default verificarListaAbertos;
