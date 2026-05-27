export class PedidoRepository {
  constructor() {
    this.apiUrl = "http://localhost:3000/pedidos";
  }

  async salvarPedido(dadosPedido) {
    const response = await fetch(this.apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dadosPedido)
    });
    if (!response.ok) throw new Error("Falha crítica ao gravar no JSON Server.");
    return await response.json();
  }
}