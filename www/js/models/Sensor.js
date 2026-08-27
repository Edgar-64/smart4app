import { Dispositivo } from "./Dispositivo.js";

export class Sensor extends Dispositivo {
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
