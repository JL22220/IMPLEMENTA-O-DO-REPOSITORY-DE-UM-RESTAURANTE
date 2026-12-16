export interface Entidade {
  readonly id: string;
}

export class Repositorio<T extends Entidade> {
  private readonly dados: T[] = [];

  adicionar(entidade: T): T {
    if (this.buscarPorId(entidade.id)) {
      throw new Error(`Já existe um registro com o id "${entidade.id}".`);
    }
    this.dados.push(entidade);
    return entidade;
  }

  listar(): T[] {
    return [...this.dados];
  }

  buscarPorId(id: string): T | undefined {
    return this.dados.find((entidade) => entidade.id === id);
  }

  atualizar(entidade: T): T {
    const indice = this.dados.findIndex((item) => item.id === entidade.id);
    if (indice === -1) {
      throw new Error(`Não foi encontrado registro com o id "${entidade.id}".`);
    }
    this.dados[indice] = entidade;
    return entidade;
  }

  remover(id: string): T {
    const indice = this.dados.findIndex((entidade) => entidade.id === id);
    if (indice === -1) {
      throw new Error(`Não foi encontrado registro com o id "${id}".`);
    }
    return this.dados.splice(indice, 1)[0];
  }
}
