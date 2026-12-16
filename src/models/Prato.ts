import { randomUUID } from "node:crypto";
import { exigirDataValida, exigirTexto } from "./Validacao";

export interface DadosPrato {
  nome: string;
  dataValidade: Date;
  nacionalidade: string;
  id?: string;
}

export class Prato {
  readonly id: string;
  readonly nome: string;
  readonly dataValidade: Date;
  readonly nacionalidade: string;

  constructor(dados: DadosPrato) {
    this.id = exigirTexto(dados.id ?? randomUUID(), "id");
    this.nome = exigirTexto(dados.nome, "nome");
    this.dataValidade = exigirDataValida(dados.dataValidade, "dataValidade");
    this.nacionalidade = exigirTexto(dados.nacionalidade, "nacionalidade");
  }
}