export class ItemPedido {
  constructor(produto, qtd) {
    this.produto = produto;
    this.qtd = qtd;
    this.subtotal = produto.preco * qtd;
  }
}