import { Produto } from "../entities/Produto.js";

export class ProductService {
  // Padrão Factory encapsulado para fabricação baseada em ID
  static criarProdutoPorTipo(tipo) {
    const tabelaPrecos = {
      pastel: { nome: "Pastel", preco: 5 },
      caldo: { nome: "Caldo", preco: 7 },
      refrigerante: { nome: "Refrigerante", preco: 4 },
      suco: { nome: "Suco", preco: 6 }
    };

    if (!tabelaPrecos[tipo]) throw new Error("Produto não comercializado nesta pastelaria.");
    return new Produto(tipo, tabelaPrecos[tipo].nome, tabelaPrecos[tipo].preco);
  }
}