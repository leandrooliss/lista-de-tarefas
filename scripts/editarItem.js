

function editarItem (itemDaLista) {
    let novoNomeItem = prompt("Digite o novo nome do item");

    if(novoNomeItem !== null && novoNomeItem.trim() !== ""){
        const nomeItemAtualizado = itemDaLista.querySelector(".item__nome");
        nomeItemAtualizado.innerText = novoNomeItem;
    } 
}

export default editarItem;