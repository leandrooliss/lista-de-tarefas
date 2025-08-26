import criarItemDaLista from "./scripts/criarItemDaLista.js";
import verificarListaAbertos from "./scripts/verificarListaAbertos.js";
import verificarListaFechados from "./scripts/verificarListaFechados.js";

const botaoAdicionar = document.getElementById("botao-adicionar");
const listaAbertos = document.getElementById("lista-abertos");
const listaFechados = document.getElementById("lista-fechados");

botaoAdicionar.addEventListener("click", criarItemDaLista);

verificarListaAbertos(listaAbertos);
verificarListaFechados(listaFechados);