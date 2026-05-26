import { PedidoController } from "../controllers/PedidoController.js";
import { PedidoService } from "../services/PedidoService.js";

const controller = new PedidoController();
const service = new PedidoService();

// Mapeamento de Elementos do DOM
const selectProduto = document.getElementById("produto");
const inputQtd = document.getElementById("qtd");
const btnAdicionar = document.getElementById("btn-adicionar");
const btnFinalizar = document.getElementById("btn-finalizar");
const listaHtml = document.getElementById("lista");
const displayTotal = document.getElementById("total");

// Evento: Adicionar Item (View repassa para o Controller)
btnAdicionar.addEventListener("click", () => {
  try {
    controller.processarAdicao(selectProduto.value, parseInt(inputQtd.value));
    inputQtd.value = "1"; // Reseta campo
  } catch (error) {
    alert(error.message);
  }
});

// Evento: Finalizar Pedido (Dispara fluxo MVC e redireciona para WhatsApp)
btnFinalizar.addEventListener("click", async () => {
  try {
    const pedidoSalvo = await controller.processarFechamento();

    // Montagem do texto da API do WhatsApp (wa.me)
    let texto = `*Resumo do Pedido - Pastelaria do Zé*\n\n`;
    pedidoSalvo.itens.forEach(i => {
      texto += `- ${i.produto.nome} x${i.qtd}: R$ ${i.subtotal.toFixed(2)}\n`;
    });
    texto += `\n*Total Geral (com taxas/descontos):* R$ ${pedidoSalvo.totalFinal.toFixed(2)}`;

    const linkWhats = `https://wa.me/5588999999999?text=${encodeURIComponent(texto)}`;
    window.open(linkWhats, "_blank");
  } catch (error) {
    alert(error.message);
  }
});

// Função Observadora: Injetada via padrão Observer para reatividade imediata
function atualizarInterface(pedido) {
  listaHtml.innerHTML = "";
  pedido.itens.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.produto.nome} | Qtd: ${item.qtd} | R$ ${item.subtotal.toFixed(2)}`;
    listaHtml.appendChild(li);
  });
  displayTotal.textContent = pedido.total.toFixed(2);
}

// Registra a View no Service (Observer Pattern)
service.subscribe(atualizarInterface);