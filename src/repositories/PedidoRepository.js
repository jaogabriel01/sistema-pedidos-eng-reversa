export class PedidoRepository {
  constructor() {
    this.apiUrl = "http://localhost:3000/pedidos";
  }

  async salvar(pedidoFinalizado) {
    try {
      const response = await fetch(this.apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pedidoFinalizado)
      });
      return await response.json();
    } catch (error) {
      console.error("Erro ao conectar com o JSON Server:", error);
      throw new Error("Falha na persistência dos dados.");
    }
  }
}