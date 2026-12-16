import assert from "node:assert/strict";
import test from "node:test";
import { FuncionarioContratado } from "../models/FuncionarioContratado";
import { FuncionarioFreelancer } from "../models/FuncionarioFreelancer";
import { FuncionarioRepositorio } from "../repositories/FuncionarioRepositorio";
import { EntregaRepositorio } from "../repositories/EntregaRepositorio";
import { PratoRepositorio } from "../repositories/PratoRepositorio";
import { RelatorioService } from "./RelatorioService";

function criarRelatorios() {
  const funcionarios = new FuncionarioRepositorio();
  const contratado = funcionarios.adicionar(
    new FuncionarioContratado({
      id: "contratado-1",
      nome: "Ana",
      sexo: "Feminino",
      dataContratacao: new Date("2025-01-01T00:00:00.000Z"),
      cpf: "123",
      rg: "456",
      salarioFixo: 3000,
    }),
  );
  const freelancer = funcionarios.adicionar(
    new FuncionarioFreelancer({
      id: "freelancer-1",
      nome: "Bia",
      sexo: "Feminino",
      dataContratacao: new Date("2025-01-01T00:00:00.000Z"),
      cpf: "789",
      rg: "012",
      salarioHora: 40,
      dataLimiteContrato: new Date("2026-01-11T00:00:00.000Z"),
    }),
  );

  return {
    contratado,
    freelancer,
    relatorios: new RelatorioService(
      new PratoRepositorio(),
      funcionarios,
      new EntregaRepositorio(),
    ),
  };
}

test("calcula salário fixo e salário por hora", () => {
  const { contratado, freelancer, relatorios } = criarRelatorios();

  const salarios = relatorios.relatorioSalarios(
    new Map([
      [contratado.id, 80],
      [freelancer.id, 12],
    ]),
  );

  assert.deepEqual(
    salarios.map(({ tipo, horasTrabalhadas, salario }) => ({
      tipo,
      horasTrabalhadas,
      salario,
    })),
    [
      { tipo: "Contratado", horasTrabalhadas: 80, salario: 3000 },
      { tipo: "Freelancer", horasTrabalhadas: 12, salario: 480 },
    ],
  );
});

test("informa situação e dias restantes do contrato freelancer", () => {
  const { freelancer, relatorios } = criarRelatorios();

  assert.deepEqual(
    relatorios.relatorioContratoFreelancer(
      freelancer.id,
      new Date("2026-01-10T12:00:00.000Z"),
    ),
    {
      funcionarioId: "freelancer-1",
      nome: "Bia",
      ativo: true,
      diasRestantes: 1,
    },
  );
  assert.deepEqual(
    relatorios.relatorioContratoFreelancer(
      freelancer.id,
      new Date("2026-01-12T00:00:00.000Z"),
    ),
    {
      funcionarioId: "freelancer-1",
      nome: "Bia",
      ativo: false,
      diasRestantes: 0,
    },
  );
});

test("relatório de funcionários trabalhando exclui freelancers com contrato vencido", () => {
  const { relatorios } = criarRelatorios();

  assert.deepEqual(
    relatorios
      .relatorioFuncionariosTrabalhando(new Date("2026-01-12T00:00:00.000Z"))
      .map(({ nome }) => nome),
    ["Ana"],
  );
});
