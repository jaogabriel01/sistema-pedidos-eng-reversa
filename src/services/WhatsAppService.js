export class WhatsAppService {
  static enviarResumo(pedidoFinalizado) {
    let texto = `*Novo Pedido - Pastelaria do Zé*\n\n`;
    pedidoFinalizado.itens.forEach(item => {
      texto += `- ${item.produto.nome} (x${item.qtd}): R$ ${item.subtotal.toFixed(2)}\n`;
    });
    texto += `\n*Total Final:* R$ ${pedidoFinalizado.totalFinal.toFixed(2)}`;

    const textoCodificado = encodeURIComponent(texto);
    // Exemplo de número do estabelecimento (substitua pelo real se necessário)
    const numeroWhatsApp = "5588999999999"; 

    // Retorna a URL da API do WhatsApp via link wa.me
    return `https://wa.me/${numeroWhatsApp}?text=${textoCodificado}`;
  }
}