import {
  DadosFuncionario,
  Funcionario,
  TipoFuncionario,
} from "./Funcionario";
import {
  exigirDataValida,
  exigirNumeroNaoNegativo,
} from "./Validacao";

const MILISSEGUNDOS_POR_DIA = 24 * 60 * 60 * 1000;

export interface DadosFuncionarioFreelancer extends DadosFuncionario {
  salarioHora: number;
  dataLimiteContrato: Date;
}

export interface SituacaoContrato {
  ativo: boolean;
  diasRestantes: number;
}

export class FuncionarioFreelancer extends Funcionario {
  readonly tipo: TipoFuncionario = "Freelancer";
  readonly salarioHora: number;
  readonly dataLimiteContrato: Date;

  constructor(dados: DadosFuncionarioFreelancer) {
    super(dados);
    this.salarioHora = exigirNumeroNaoNegativo(dados.salarioHora, "salarioHora");
    this.dataLimiteContrato = exigirDataValida(
      dados.dataLimiteContrato,
      "dataLimiteContrato",
    );
  }

  calcularSalario(horasTrabalhadas: number): number {
    return this.salarioHora * this.validarHorasTrabalhadas(horasTrabalhadas);
  }

  estaTrabalhando(dataReferencia: Date = new Date()): boolean {
    const referencia = exigirDataValida(dataReferencia, "dataReferencia");
    return (
      super.estaTrabalhando(referencia) &&
      this.dataLimiteContrato.getTime() >= referencia.getTime()
    );
  }

  obterSituacaoContrato(dataReferencia: Date = new Date()): SituacaoContrato {
    const referencia = exigirDataValida(dataReferencia, "dataReferencia");
    const diferenca = this.dataLimiteContrato.getTime() - referencia.getTime();
    return {
      ativo: diferenca >= 0,
      diasRestantes: Math.max(0, Math.ceil(diferenca / MILISSEGUNDOS_POR_DIA)),
    };
  }
}
