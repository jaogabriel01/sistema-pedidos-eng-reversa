import { PedidoService } from "../services/PedidoService.js";

// Factory Simples local para criação de produtos isolada da View
class ProdutoFactory {
  static criar(tipo) {
    const catalogo = {
      pastel: { nome: "Pastel", preco: 5 },
      caldo: { nome: "Caldo", preco: 7 },
      refrigerante: { nome: "Refrigerante", preco: 4 },
      suco: { nome: "Suco", preco: 6 }
    };
    if (!catalogo[tipo]) throw new Error("Produto não cadastrado.");
    return catalogo[tipo];
  }
}

export class PedidoController {
  constructor() {
    this.pedidoService = new PedidoService();
  }

  processarAdicao(tipoProduto, quantidade) {
    if (isNaN(quantidade) || quantidade <= 0) {
      throw new Error("Selecione uma quantidade válida.");
    }

    const dadosProduto = ProdutoFactory.criar(tipoProduto);
    this.pedidoService.adicionarItem(dadosProduto, quantidade);
  }

  async processarFechamento() {
    try {
      const pedidoFinalizado = await this.pedidoService.persistirEFinalizar();
      return pedidoFinalizado;
    } catch (error) {
      throw error;
    }
  }
}