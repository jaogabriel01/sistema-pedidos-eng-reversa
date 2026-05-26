import { Pedido } from "../models/Pedido.js";
import { ItemPedido } from "../models/ItemPedido.js";
import { DescontoProgresso } from "./DescontoStrategy.js";
import { PedidoRepository } from "../repositories/PedidoRepository.js";

export class PedidoService {
  constructor() {
    if (PedidoService.instancia) return PedidoService.instancia; // Singleton

    this.pedido = new Pedido();
    this.observers = []; // Observer
    this.repository = new PedidoRepository();
    this.descontoStrategy = new DescontoProgresso(); // Strategy

    PedidoService.instancia = this;
  }

  // Métodos do Observer
  subscribe(observer) { this.observers.push(observer); }
  notify() { this.observers.forEach(obs => obs(this.pedido)); }

  adicionarItem(produto, qtd) {
    const item = new ItemPedido(produto, qtd);
    this.pedido.itens.push(item);
    this.calcularTotal();
    this.notify(); // Notifica a view automaticamente
  }

  calcularTotal() {
    this.pedido.total = this.pedido.itens.reduce((soma, item) => soma + item.subtotal, 0);
    return this.pedido.total;
  }

  calcularTotalFinal() {
    const desconto = this.descontoStrategy.calcular(this.pedido.total);
    const taxa = this.pedido.total * 0.05;
    return this.pedido.total - desconto + taxa;
  }

  async finalizarPedido() {
    if (this.pedido.itens.length === 0) throw new Error("Pedido vazio");

    const totalFinal = this.calcularTotalFinal();
    const dadosFinais = { ...this.pedido, totalFinal, data: new Date() };

    await this.repository.salvar(dadosFinais);

    // Retorna os dados para gerar o link do WhatsApp
    const resultado = { ...dadosFinais };
    this.limpar();
    return resultado;
  }

  limpar() {
    this.pedido = new Pedido();
    this.notify();
  }
}