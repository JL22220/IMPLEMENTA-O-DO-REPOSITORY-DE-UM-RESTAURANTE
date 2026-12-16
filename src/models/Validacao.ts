export function exigirTexto(valor: string, campo: string): string {
  if (typeof valor !== "string" || valor.trim().length === 0) {
    throw new Error(`${campo} deve ser informado.`);
  }
  return valor.trim();
}

export function exigirDataValida(valor: Date, campo: string): Date {
  if (!(valor instanceof Date) || Number.isNaN(valor.getTime())) {
    throw new Error(`${campo} deve ser uma data válida.`);
  }
  return new Date(valor.getTime());
}

export function exigirNumeroNaoNegativo(valor: number, campo: string): number {
  if (!Number.isFinite(valor) || valor < 0) {
    throw new Error(`${campo} deve ser um número não negativo.`);
  }
  return valor;
}
