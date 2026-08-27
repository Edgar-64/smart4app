import { Repositorio } from "./Repositorio.js";

export class AtuadorRepositorio extends Repositorio {
  constructor(supabase) {
    super(supabase, "atuadores");
  }

  async alternar(id, novoEstado) {
    return this.atualizar(id, {
      estado: novoEstado,
    });
  }
}
