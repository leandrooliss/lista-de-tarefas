import gerarData from "./gerarData.js";
import verificarListaAbertos from "./verificarListaAbertos.js";
import verificarListaFechados from "./verificarListaFechados.js";
import editarItem from "./editarItem.js";
import deletarItem from "./deletarItem.js";


const inputItem = document.getElementById("input-adicionar");
const listaAbertos = document.getElementById("lista-abertos");
const listaFechados = document.getElementById("lista-fechados");
let contador = 0;

function criarItemDaLista(evento) {
    evento.preventDefault();

    if (inputItem.value === "") { 
        // alert("Por favor, insira um item!");
        inputItem.focus();
        return
    } 

    contador++ 

    const itemDaLista = document.createElement("li");
    itemDaLista.classList.add("lista__item");

    const containerItem = document.createElement("div");
    containerItem.classList.add("item__container");

    const rotuloItem = document.createElement("div");
    rotuloItem.classList.add("item__rotulo");

    const labelCheckbox = document.createElement("label");
    labelCheckbox.htmlFor = "checkbox-" + contador;
    labelCheckbox.classList.add("item__label");

    const inputCheckbox = document.createElement("input");
    inputCheckbox.type = "checkbox";
    inputCheckbox.classList.add("item__checkbox");
    inputCheckbox.id = "checkbox-" + contador;

    const nomeItem = document.createElement("p");
    nomeItem.classList.add("item__nome");
    nomeItem.innerText = inputItem.value;

    const containerBotoes = document.createElement("div");
    containerBotoes.classList.add("item__botoes");

    const botaoEditar = document.createElement("button");
    botaoEditar.classList.add("item__botao");

    const imagemEditar = document.createElement("img");
    imagemEditar.src = "img/edit.svg";
    imagemEditar.alt = "Editar item";

    const botaoDeletar = document.createElement("button");
    botaoDeletar.classList.add("item__botao");

    const imagemDeletar = document.createElement("img");
    imagemDeletar.src = "img/delete.svg";
    imagemDeletar.alt = "Deletar item";

    const dataCompleta = gerarData();
    const dataItem = document.createElement("p");
    dataItem.classList.add("item__data");
    dataItem.innerText = dataCompleta;

    labelCheckbox.addEventListener("click", function(evento){
        
        if (inputCheckbox.checked) {
            labelCheckbox.classList.add("checked");
            nomeItem.style.textDecoration = "line-through";
            listaFechados.appendChild(itemDaLista);
        } else {
            labelCheckbox.classList.remove("checked");
            nomeItem.style.textDecoration = "none";
            listaAbertos.appendChild(itemDaLista);
        }

        const novaData = gerarData();
        dataItem.innerText = novaData;

        verificarListaAbertos(listaAbertos);
        verificarListaFechados(listaFechados);

    })

    botaoEditar.addEventListener("click", function(){
        editarItem(itemDaLista);
    })

    botaoDeletar.addEventListener("click", function(){
        deletarItem(itemDaLista);
    })
    
    botaoEditar.appendChild(imagemEditar);
    botaoDeletar.appendChild(imagemDeletar);
    containerBotoes.appendChild(botaoEditar);
    containerBotoes.appendChild(botaoDeletar);

    labelCheckbox.appendChild(inputCheckbox);
    rotuloItem.appendChild(labelCheckbox);
    rotuloItem.appendChild(nomeItem);

    containerItem.appendChild(rotuloItem);
    containerItem.appendChild(containerBotoes);

    itemDaLista.appendChild(containerItem);
    itemDaLista.appendChild(dataItem);

    listaAbertos.appendChild(itemDaLista);

    verificarListaAbertos(listaAbertos);

    inputItem.value = "";
}

export default criarItemDaLista;