import { Pedido } from "../entities/Pedido.js";
import { ItemPedido } from "../entities/ItemPedido.js";
import { PedidoRepository } from "../repositories/PedidoRepository.js";
import { LoggerMiddleware } from "../../shared/middlewares/LoggerMiddleware.js";

export class PedidoService {
  constructor() {
    if (PedidoService.instancia) return PedidoService.instancia; // Padrão Singleton

    this.pedidoAtual = new Pedido();
    this.observers = []; // Padrão Observer
    this.repository = new PedidoRepository();

    PedidoService.instancia = this;
  }

  subscribe(fn) { this.observers.push(fn); }
  notify() { this.observers.forEach(fn => fn(this.pedidoAtual)); }

  adicionarItem(produto, qtd) {
    const novoItem = new ItemPedido(produto, qtd);
    this.pedidoAtual.itens.push(novoItem);
    this.pedidoAtual.totalBruto = this.pedidoAtual.itens.reduce((acc, curr) => acc + curr.subtotal, 0);

    LoggerMiddleware.registrar("ADICIONAR_ITEM", novoItem);
    this.notify();
  }

  async persistirCarrinho(totalFinal) {
    const payload = {
      ...this.pedidoAtual,
      totalFinal,
      timestamp: new Date().toISOString()
    };

    const resposta = await this.repository.salvarPedido(payload);
    LoggerMiddleware.registrar("FINALIZAR_PEDIDO_PERSISTENCIA", resposta);
    this.resetar();
    return resposta;
  }

  resetar() {
    this.pedidoAtual = new Pedido();
    this.notify();
  }
}