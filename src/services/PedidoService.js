import { Pedido } from "../models/Pedido.js";
import { ItemPedido } from "../models/ItemPedido.js";
import { DescontoProgresso } from "./DescontoService.js";
import { PedidoRepository } from "../repositories/PedidoRepository.js";

export class PedidoService {
  constructor() {
    if (PedidoService.instancia) return PedidoService.instancia; // Singleton

    this.pedido = new Pedido();
    this.observers = []; // Para o Padrão Observer
    this.repository = new PedidoRepository();
    this.descontoStrategy = new DescontoProgresso();

    PedidoService.instancia = this;
  }

  // Métodos do Padrão Observer para controle da View
  subscribe(observer) { this.observers.push(observer); }
  notify() { this.observers.forEach(obs => obs(this.pedido)); }

  adicionarItem(produto, qtd) {
    const item = new ItemPedido(produto, qtd);
    this.pedido.itens.push(item);
    this.calcularTotal();
    this.notify(); // Aciona automaticamente a atualização visual
  }

  calcularTotal() {
    this.pedido.total = this.pedido.itens.reduce((soma, item) => soma + item.subtotal, 0);
    return this.pedido.total;
  }

  calcularTotalFinal() {
    const desconto = this.descontoStrategy.calcular(this.pedido.total);
    const taxa = this.pedido.total * 0.05; // 5% de taxa
    return this.pedido.total - desconto + taxa;
  }

  async persistirEFinalizar() {
    if (this.pedido.itens.length === 0) throw new Error("O carrinho está vazio.");

    const totalFinal = this.calcularTotalFinal();
    const pedidoEncerrado = { ...this.pedido, totalFinal, data: new Date() };

    await this.repository.salvar(pedidoEncerrado);
    this.limpar();
    return pedidoEncerrado;
  }

  limpar() {
    this.pedido = new Pedido();
    this.notify();
  }
}