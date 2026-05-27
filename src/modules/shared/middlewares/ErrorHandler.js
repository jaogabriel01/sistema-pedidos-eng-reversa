export class ErrorHandler {
  static executar(fn) {
    return (...args) => {
      try {
        return fn(...args);
      } catch (error) {
        console.error(`[ERRO DETECTADO]: ${error.message}`);
        alert(`Operação Inválida: ${error.message}`);
      }
    };
  }
}