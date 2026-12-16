import { Entrega } from "./models/Entrega";
import { FuncionarioContratado } from "./models/FuncionarioContratado";
import { FuncionarioFreelancer } from "./models/FuncionarioFreelancer";
import { Prato } from "./models/Prato";
import { EntregaRepositorio } from "./repositories/EntregaRepositorio";
import { FuncionarioRepositorio } from "./repositories/FuncionarioRepositorio";
import { PratoRepositorio } from "./repositories/PratoRepositorio";
import { RelatorioService } from "./services/RelatorioService";

const pratos = new PratoRepositorio();
const funcionarios = new FuncionarioRepositorio();
const entregas = new EntregaRepositorio();

pratos.adicionar(
  new Prato({
    nome: "Feijoada",
    dataValidade: new Date("2026-12-20"),
    nacionalidade: "Brasileira",
  }),
);

const contratado = funcionarios.adicionar(
  new FuncionarioContratado({
    nome: "Ana Souza",
    sexo: "Feminino",
    dataContratacao: new Date("2024-01-10"),
    cpf: "000.000.000-00",
    rg: "00.000.000-0",
    salarioFixo: 3200,
  }),
);

const freelancer = funcionarios.adicionar(
  new FuncionarioFreelancer({
    nome: "Carlos Lima",
    sexo: "Masculino",
    dataContratacao: new Date("2026-01-10"),
    cpf: "111.111.111-11",
    rg: "11.111.111-1",
    salarioHora: 35,
    dataLimiteContrato: new Date("2027-01-10"),
  }),
);

entregas.adicionar(
  new Entrega({
    numeroPedido: 101,
    enderecoEntrega: "Rua das Flores, 123",
    dataHoraSaida: new Date(),
  }),
);

const relatorios = new RelatorioService(pratos, funcionarios, entregas);

console.log("Pratos:", relatorios.relatorioPratos());
console.log("Funcionários:", relatorios.relatorioFuncionarios());
console.log(
  "Funcionários trabalhando:",
  relatorios.relatorioFuncionariosTrabalhando(),
);
console.log("Entregas:", relatorios.relatorioEntregas());
console.log(
  "Salários:",
  relatorios.relatorioSalarios(
    new Map([
      [contratado.id, 160],
      [freelancer.id, 80],
    ]),
  ),
);
console.log(
  "Contrato freelancer:",
  relatorios.relatorioContratoFreelancer(freelancer.id),
);
