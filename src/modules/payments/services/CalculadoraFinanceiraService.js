export class CalculadoraFinanceiraService {
  static aplicarDescontoPromocional(valorBruto) {
    if (valorBruto > 100) return valorBruto * 0.20; // 20% desconto
    if (valorBruto > 50) return valorBruto * 0.10;  // 10% desconto
    return 0;
  }

  static calcularTaxaServico(valorBruto) {
    return valorBruto * 0.05; // 5% taxa operacional estável
  }

  static obterCheckoutFinal(valorBruto) {
    const desconto = this.aplicarDescontoPromocional(valorBruto);
    const taxa = this.calcularTaxaServico(valorBruto);
    return valorBruto - desconto + taxa;
  }
}