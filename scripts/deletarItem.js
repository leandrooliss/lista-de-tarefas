import verificarListaAbertos from "./verificarListaAbertos.js";
import verificarListaFechados from "./verificarListaFechados.js";

const listaAbertos = document.getElementById("lista-abertos");
const listaFechados = document.getElementById("lista-fechados");

function deletarItem (itemDaLista) {
    let confirmacao = confirm("Tem certeza que você deseja excluir esse item?");

    if(confirmacao){
        itemDaLista.remove()

        verificarListaAbertos(listaAbertos);
        verificarListaFechados(listaFechados);
    }    
    
}

export default deletarItem;