import { PedidoService } from "../services/PedidoService.js";
import { ProdutoFactory } from "../services/ProdutoFactory.js";
import { WhatsAppService } from "../services/WhatsAppService.js";

export class PedidoController {
  constructor() {
    this.pedidoService = new PedidoService();
  }

  adicionarProduto(tipo, quantidade) {
    if (!quantidade || quantidade <= 0) {
      throw new Error("Quantidade inválida");
    }
    const produto = ProdutoFactory.criar(tipo);
    this.pedidoService.adicionarItem(produto, quantidade);
  }

  async finalizar() {
    try {
      const pedidoSalvo = await this.pedidoService.finalizarPedido();
      const linkWhats = WhatsAppService.enviarResumo(pedidoSalvo);

      // Abre o WhatsApp em uma nova aba para o cliente/estabelecimento
      window.open(linkWhats, "_blank");
    } catch (error) {
      alert(error.message);
    }
  }
}