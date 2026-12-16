import { randomUUID } from "node:crypto";
import { exigirDataValida, exigirTexto } from "./Validacao";

export interface DadosEntrega {
  numeroPedido: number;
  enderecoEntrega: string;
  dataHoraSaida: Date;
  id?: string;
}

export class Entrega {
  readonly id: string;
  readonly numeroPedido: number;
  readonly enderecoEntrega: string;
  readonly dataHoraSaida: Date;

  constructor(dados: DadosEntrega) {
    this.id = exigirTexto(dados.id ?? randomUUID(), "id");
    if (!Number.isInteger(dados.numeroPedido) || dados.numeroPedido <= 0) {
      throw new Error("numeroPedido deve ser um inteiro positivo.");
    }
    this.numeroPedido = dados.numeroPedido;
    this.enderecoEntrega = exigirTexto(dados.enderecoEntrega, "enderecoEntrega");
    this.dataHoraSaida = exigirDataValida(dados.dataHoraSaida, "dataHoraSaida");
  }
}
