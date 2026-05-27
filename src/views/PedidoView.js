import { PedidoController } from "../modules/orders/controllers/PedidoController.js";
import { PedidoService } from "../modules/orders/services/PedidoService.js";
import { ErrorHandler } from "../modules/shared/middlewares/ErrorHandler.js";

const controller = new PedidoController();
const service = new PedidoService();

const selectProduto = document.getElementById("produto");
const inputQtd = document.getElementById("qtd");
const btnAdicionar = document.getElementById("btn-adicionar");
const btnFinalizar = document.getElementById("btn-finalizar");
const ulLista = document.getElementById("lista");
const spanTotal = document.getElementById("total");

// Injeção de Proteção via Middleware de Erro
btnAdicionar.addEventListener("click", ErrorHandler.executar(() => {
  controller.executarAdicao(selectProduto.value, parseInt(inputQtd.value));
  inputQtd.value = "1";
}));

btnFinalizar.addEventListener("click", ErrorHandler.executar(async () => {
  const registroSalvo = await controller.executarEncerramento();
  
  let layoutTexto = `*Pedido Nº: ${registroSalvo.id} - Pastelaria do Zé*\n\n`;
  registroSalvo.itens.forEach(i => {
    layoutTexto += `• ${i.produto.nome} (x${i.qtd}): R$ ${i.subtotal.toFixed(2)}\n`;
  });
  layoutTexto += `\n*Valor Total a Pagar:* R$ ${registroSalvo.totalFinal.toFixed(2)}`;

  window.open(`https://wa.me/5588999999999?text=${encodeURIComponent(layoutTexto)}`, "_blank");
}));

// Reatividade via Observer Pattern
service.subscribe((pedidoDefinido) => {
  ulLista.innerHTML = "";
  pedidoDefinido.itens.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.produto.nome} | Qtd: ${item.qtd} | R$ ${item.subtotal.toFixed(2)}`;
    ulLista.appendChild(li);
  });
  spanTotal.textContent = pedidoDefinido.totalBruto.toFixed(2);
});