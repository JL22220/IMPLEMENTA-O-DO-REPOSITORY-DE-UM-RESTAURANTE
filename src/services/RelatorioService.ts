import { EntregaRepositorio } from "../repositories/EntregaRepositorio";
import { FuncionarioRepositorio } from "../repositories/FuncionarioRepositorio";
import { PratoRepositorio } from "../repositories/PratoRepositorio";
import { FuncionarioFreelancer } from "../models/FuncionarioFreelancer";
import { TipoFuncionario } from "../models/Funcionario";

export interface RelatorioEntrega {
  dataHoraSaida: string;
  numeroPedido: number;
  enderecoEntrega: string;
}

export interface RelatorioSalario {
  funcionarioId: string;
  nome: string;
  tipo: TipoFuncionario;
  horasTrabalhadas: number;
  salario: number;
}

export interface RelatorioContrato {
  funcionarioId: string;
  nome: string;
  ativo: boolean;
  diasRestantes: number;
}

export class RelatorioService {
  constructor(
    private readonly pratos: PratoRepositorio,
    private readonly funcionarios: FuncionarioRepositorio,
    private readonly entregas: EntregaRepositorio,
  ) {}

  relatorioPratos() {
    return this.pratos.listar();
  }

  relatorioFuncionarios() {
    return this.funcionarios.listar();
  }

  relatorioFuncionariosTrabalhando(dataReferencia: Date = new Date()) {
    return this.funcionarios
      .listar()
      .filter((funcionario) => funcionario.estaTrabalhando(dataReferencia));
  }

  relatorioEntregas(): RelatorioEntrega[] {
    return this.entregas.listar().map((entrega) => ({
      dataHoraSaida: entrega.dataHoraSaida.toISOString(),
      numeroPedido: entrega.numeroPedido,
      enderecoEntrega: entrega.enderecoEntrega,
    }));
  }

  relatorioSalarios(
    horasPorFuncionario: ReadonlyMap<string, number>,
  ): RelatorioSalario[] {
    const funcionarios = this.funcionarios.listar();
    const idsConhecidos = new Set(funcionarios.map((funcionario) => funcionario.id));

    for (const id of horasPorFuncionario.keys()) {
      if (!idsConhecidos.has(id)) {
        throw new Error(`Não foi encontrado funcionário com o id "${id}".`);
      }
    }

    return funcionarios.map((funcionario) => {
      const horasTrabalhadas = horasPorFuncionario.get(funcionario.id) ?? 0;
      return {
        funcionarioId: funcionario.id,
        nome: funcionario.nome,
        tipo: funcionario.tipo,
        horasTrabalhadas,
        salario: funcionario.calcularSalario(horasTrabalhadas),
      };
    });
  }

  relatorioContratoFreelancer(
    funcionarioId: string,
    dataReferencia: Date = new Date(),
  ): RelatorioContrato {
    const funcionario = this.funcionarios.buscarPorId(funcionarioId);
    if (!funcionario) {
      throw new Error(`Não foi encontrado funcionário com o id "${funcionarioId}".`);
    }
    if (!(funcionario instanceof FuncionarioFreelancer)) {
      throw new Error(`O funcionário "${funcionario.nome}" não é freelancer.`);
    }

    return {
      funcionarioId: funcionario.id,
      nome: funcionario.nome,
      ...funcionario.obterSituacaoContrato(dataReferencia),
    };
  }
}
