export class LoggerMiddleware {
  static registrar(acao, dados) {
    const timestamp = new Date().toISOString();
    console.log(`[LOG - ${timestamp}] Ação: ${acao} | Dados:`, JSON.stringify(dados));
  }
}