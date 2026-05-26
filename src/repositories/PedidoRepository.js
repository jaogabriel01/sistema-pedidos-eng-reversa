export class PedidoRepository {
  constructor() {
    this.apiUrl = "http://localhost:3000/pedidos"; // URL do seu JSON Server
  }

  async salvar(pedido) {
    try {
      const response = await fetch(this.apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pedido)
      });
      return await response.json();
    } catch (error) {
      console.error("Erro ao salvar no JSON Server, usando localStorage como fallback", error);
      localStorage.setItem("ultimoPedido", JSON.stringify(pedido));
    }
  }
}