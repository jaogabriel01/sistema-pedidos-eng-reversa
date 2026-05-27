import { PedidoService } from "../services/PedidoService.js";
import { ProductService } from "../../products/services/ProductService.js";
import { CalculadoraFinanceiraService } from "../../payments/services/CalculadoraFinanceiraService.js";

export class PedidoController {
  constructor() {
    this.pedidoService = new PedidoService();
  }

  executarAdicao(tipo, quantidade) {
    if (!quantidade || quantidade <= 0) throw new Error("A quantidade informada necessita ser maior que zero.");

    const produtoInstanciado = ProductService.criarProdutoPorTipo(tipo);
    this.pedidoService.adicionarItem(produtoInstanciado, quantidade);
  }

  async executarEncerramento() {
    const totalBruto = this.pedidoService.pedidoAtual.totalBruto;
    if (totalBruto === 0) throw new Error("Impossível encerrar um pedido sem itens.");

    const totalLiquido = CalculadoraFinanceiraService.obterCheckoutFinal(totalBruto);
    return await this.pedidoService.persistirCarrinho(totalLiquido);
  }
}