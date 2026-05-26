import { PedidoController } from "../controllers/PedidoController.js";
import { PedidoService } from "../services/PedidoService.js";

const controller = new PedidoController();
const service = new PedidoService();

// Elementos do DOM
const selectProduto = document.getElementById("produto");
const inputQtd = document.getElementById("qtd");
const btnAdicionar = document.getElementById("btn-adicionar");
const btnFinalizar = document.getElementById("btn-finalizar");
const listaItens = document.getElementById("lista");
const txtTotal = document.getElementById("total");

// Vincula os eventos do HTML aos métodos do controller
btnAdicionar.addEventListener("click", () => {
  try {
    const tipo = selectProduto.value;
    const qtd = parseInt(inputQtd.value);
    controller.adicionarProduto(tipo, qtd);
    inputQtd.value = ""; // Limpa o input
  } catch (err) {
    alert(err.message);
  }
});

btnFinalizar.addEventListener("click", () => {
  controller.finalizar();
});

// Função de renderização que reage ao Observer (Parte 5)
function renderizar(pedido) {
  listaItens.innerHTML = "";
  pedido.itens.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.produto.nome} | Qtd: ${item.qtd} | R$ ${item.subtotal.toFixed(2)}`;
    listaItens.appendChild(li);
  });
  txtTotal.textContent = pedido.total.toFixed(2);
}

// Se inscreve para receber atualizações automáticas do serviço
service.subscribe(renderizar);