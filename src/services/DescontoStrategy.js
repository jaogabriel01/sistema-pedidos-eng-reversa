export class SemDesconto {
  calcular(total) { return 0; }
}

export class DescontoProgresso {
  calcular(total) {
    if (total > 100) return total * 0.2;
    if (total > 50) return total * 0.1;
    return 0;
  }
}