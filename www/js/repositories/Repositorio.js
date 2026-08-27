export class Repositorio {
  constructor(supabase, nomeTabela) {
    this.supabase = supabase;
    this.nomeTabela = nomeTabela;
  }

  async listarTodos() {
    const { data, error } = await this.supabase
      .from(this.nomeTabela)
      .select("*");

    if (error) {
      throw error;
    }

    return data;
  }

  async buscarPorId(id) {
    const { data, error } = await this.supabase
      .from(this.nomeTabela)
      .select("*")
      .eq("id", id)
      .single();

    if (error) {
      throw error;
    }

    return data;
  }

  async atualizar(id, campos) {
    const { data, error } = await this.supabase
      .from(this.nomeTabela)
      .update(campos)
      .eq("id", id);

    if (error) {
      throw error;
    }

    return data;
  }
}
