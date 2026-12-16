import { randomUUID } from "node:crypto";
import {
  exigirDataValida,
  exigirNumeroNaoNegativo,
  exigirTexto,
} from "./Validacao";

export type Sexo = "Feminino" | "Masculino" | "Outro";
export type TipoFuncionario = "Contratado" | "Freelancer";

export interface DadosFuncionario {
  id?: string;
  nome: string;
  sexo: Sexo;
  dataContratacao: Date;
  cpf: string;
  rg: string;
  dataDesligamento?: Date;
}

export abstract class Funcionario {
  readonly id: string;
  readonly nome: string;
  readonly sexo: Sexo;
  readonly dataContratacao: Date;
  readonly cpf: string;
  readonly rg: string;
  readonly dataDesligamento: Date | null;

  protected constructor(dados: DadosFuncionario) {
    this.id = exigirTexto(dados.id ?? randomUUID(), "id");
    this.nome = exigirTexto(dados.nome, "nome");
    this.sexo = dados.sexo;
    if (!["Feminino", "Masculino", "Outro"].includes(this.sexo)) {
      throw new Error("sexo deve ser Feminino, Masculino ou Outro.");
    }
    this.dataContratacao = exigirDataValida(
      dados.dataContratacao,
      "dataContratacao",
    );
    this.cpf = exigirTexto(dados.cpf, "cpf");
    this.rg = exigirTexto(dados.rg, "rg");
    this.dataDesligamento =
      dados.dataDesligamento === undefined
        ? null
        : exigirDataValida(dados.dataDesligamento, "dataDesligamento");
  }

  abstract readonly tipo: TipoFuncionario;

  abstract calcularSalario(horasTrabalhadas: number): number;

  estaTrabalhando(dataReferencia: Date = new Date()): boolean {
    const referencia = exigirDataValida(dataReferencia, "dataReferencia");
    return (
      this.dataContratacao.getTime() <= referencia.getTime() &&
      (this.dataDesligamento === null ||
        this.dataDesligamento.getTime() > referencia.getTime())
    );
  }

  protected validarHorasTrabalhadas(horasTrabalhadas: number): number {
    return exigirNumeroNaoNegativo(horasTrabalhadas, "horasTrabalhadas");
  }
}
