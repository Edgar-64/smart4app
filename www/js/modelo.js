class Dispositivo {
  constructor(id, nome, tipo) {
    this.id = id;
    this.nome = nome;
    this.tipo = tipo;
  }

  descricao() {
    return `${this.nome} (${this.tipo})`;
  }
}

class Sensor extends Dispositivo {
  #valorAtual;

  constructor(id, nome, tipo, valorAtual) {
    super(id, nome, tipo);
    this.#valorAtual = valorAtual;
  }

  status() {
    return this.#valorAtual != null
      ? `${this.#valorAtual}`
      : "Sem leitura ainda";
  }
}

class Atuador extends Dispositivo {
  #estado;

  constructor(id, nome, tipo, estado) {
    super(id, nome, tipo);
    this.#estado = estado;
  }

  status() {
    return this.#estado ? "Ligado" : "Desligado";
  }

  alternarEstado() {
    this.#estado = !this.#estado;
  }
}