class TelaPainel {
  constructor(sensorRepo, atuadorRepo, elementoRaiz) {
    this.sensorRepo = sensorRepo;
    this.atuadorRepo = atuadorRepo;
    this.elementoRaiz = elementoRaiz;
    this.intervaloAtualizacao = null;
  }

  async aoEntrar() {
    await this.atualizar();
    // Atualiza a tela a cada 10 segundos enquanto estiver em foco
    this.intervaloAtualizacao = setInterval(() => this.atualizar(), 10000);
  }

  async atualizar() {
    const registrosSensores = await this.sensorRepo.listarAtivos();
    const registrosAtuadores = await this.atuadorRepo.listarTodos();

    const sensores = registrosSensores.map(
      (r) => new Sensor(r.id, r.nome, r.tipo, r.valor_atual)
    );
    const atuadores = registrosAtuadores.map(
      (r) => new Atuador(r.id, r.nome, r.tipo, r.estado)
    );

    this.renderizar([...sensores, ...atuadores]);
  }

  renderizar(dispositivos) {
    this.elementoRaiz.innerHTML = "";
    dispositivos.forEach((d) => {
      const view = d instanceof Atuador
        ? new AtuadorView(d, (id) => this.alternarAtuador(id))
        : new DispositivoView(d);
      this.elementoRaiz.appendChild(view.renderizar());
    });
  }

  async alternarAtuador(id) {
    const atuador = await this.atuadorRepo.buscarPorId(id);
    await this.atuadorRepo.alternar(id, !atuador.estado);
    await this.atualizar();
  }

  aoSair() {
    clearInterval(this.intervaloAtualizacao);
  }
}