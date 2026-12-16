import {
  DadosFuncionario,
  Funcionario,
  TipoFuncionario,
} from "./Funcionario";
import { exigirNumeroNaoNegativo } from "./Validacao";

export interface DadosFuncionarioContratado extends DadosFuncionario {
  salarioFixo: number;
}

export class FuncionarioContratado extends Funcionario {
  readonly tipo: TipoFuncionario = "Contratado";
  readonly salarioFixo: number;

  constructor(dados: DadosFuncionarioContratado) {
    super(dados);
    this.salarioFixo = exigirNumeroNaoNegativo(dados.salarioFixo, "salarioFixo");
  }

  calcularSalario(horasTrabalhadas: number): number {
    this.validarHorasTrabalhadas(horasTrabalhadas);
    return this.salarioFixo;
  }
}
