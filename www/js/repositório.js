class Repositorio {
  constructor(supabase, nomeTabela) {
    this.supabase = supabase;
    this.nomeTabela = nomeTabela;
  }

  async listarTodos() {
    const { data, error } = await this.supabase
      .from(this.nomeTabela)
      .select("*");
    if (error) throw error;
    return data;
  }

  async buscarPorId(id) {
    const { data, error } = await this.supabase
      .from(this.nomeTabela)
      .select("*")
      .eq("id", id)
      .single();
    if (error) throw error;
    return data;
  }

  async atualizar(id, campos) {
    const { data, error } = await this.supabase
      .from(this.nomeTabela)
      .update(campos)
      .eq("id", id);
    if (error) throw error;
    return data;
  }
}

class SensorRepositorio extends Repositorio {
  constructor(supabase) {
    super(supabase, "sensores");
  }

  async listarAtivos() {
    const { data, error } = await this.supabase
      .from(this.nomeTabela)
      .select("*")
      .eq("ativo", true);
    if (error) throw error;
    return data;
  }
}

class AtuadorRepositorio extends Repositorio {
  constructor(supabase) {
    super(supabase, "atuadores");
  }

  async alternar(id, novoEstado) {
    return this.atualizar(id, { estado: novoEstado });
  }
}