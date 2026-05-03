// ==========================================
// 1. MODELO DE DADOS E PADRÕES DE PROJETO
// ==========================================

class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }
}

class ItemPedido {
  constructor(produto, qtd) {
    this.produto = produto;
    this.qtd = qtd;
    this.subtotal = produto.preco * qtd;
  }
}

// PADRÃO FACTORY
// Isola a criação dos produtos e suas regras de preço.
class ProdutoFactory {
  static criar(tipo) {
    switch (tipo) {
      case "pastel": return new Produto("Pastel", 5);
      case "caldo": return new Produto("Caldo", 7);
      case "refrigerante": return new Produto("Refrigerante", 4);
      case "suco": return new Produto("Suco", 6);
      default: throw new Error("Produto inválido");
    }
  }
}

// PADRÃO SINGLETON
// Gerencia o estado global do carrinho, garantindo uma única instância.
class PedidoManager {
  constructor() {
    if (PedidoManager.instancia) {
      return PedidoManager.instancia;
    }
    this.itens = [];
    this.total = 0;
    PedidoManager.instancia = this; 
  }

  adicionarItem(produto, qtd) {
    const item = new ItemPedido(produto, qtd);
    this.itens.push(item);
    this.calcularTotal(); 
  }

  removerUltimo() {
    this.itens.pop();
    this.calcularTotal();
  }

  calcularTotal() {
    this.total = this.itens.reduce((soma, item) => soma + item.subtotal, 0);
    return this.total;
  }

  calcularTotalFinal() {
    let desconto = 0;
    if (this.total > 100) {
      desconto = this.total * 0.2;
    } else if (this.total > 50) {
      desconto = this.total * 0.1;
    }
    let taxa = this.total * 0.05;
    return this.total - desconto + taxa;
  }

  limpar() {
    this.itens = [];
    this.total = 0;
  }
}

// Instância única que será utilizada pela Interface
const pedidoAtual = new PedidoManager();


// ==========================================
// 2. INTERFACE E EVENTOS (Controller / DOM)
// ==========================================

function adicionar() {
  let tipoProduto = document.getElementById("produto").value;
  let qtd = parseInt(document.getElementById("qtd").value);

  if (isNaN(qtd) || qtd <= 0) {
    alert("Quantidade inválida");
    return;
  }

  // A Interface solicita o produto à Factory, sem saber o preço
  let produto = ProdutoFactory.criar(tipoProduto);
  
  // A Interface delega a adição ao Singleton
  pedidoAtual.adicionarItem(produto, qtd);
  
  atualizarLista();
}

function atualizarLista() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  // A Interface apenas consome os dados para renderizar
  pedidoAtual.itens.forEach(item => {
    let li = document.createElement("li");
    li.innerHTML = `${item.produto.nome} | Qtd: ${item.qtd} | R$ ${item.subtotal.toFixed(2)}`;
    lista.appendChild(li);
  });

  document.getElementById("total").innerText = pedidoAtual.total.toFixed(2);
  salvarTotal();
}

function salvarTotal() {
  localStorage.setItem("total", pedidoAtual.total);
}

function finalizar() {
  if (pedidoAtual.itens.length === 0) {
    alert("Adicione itens antes de finalizar.");
    return;
  }

  // Delega o cálculo de impostos e descontos ao gerenciador
  let totalFinal = pedidoAtual.calcularTotalFinal();

  alert("Total final com descontos/taxas: R$ " + totalFinal.toFixed(2));
  localStorage.setItem("ultimoPedido", totalFinal.toFixed(2));

  limparTudo();
}

function limparTudo() {
  pedidoAtual.limpar();
  atualizarLista();
}

function removerUltimo() {
  pedidoAtual.removerUltimo();
  atualizarLista();
}