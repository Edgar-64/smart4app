import { Dispositivo } from "./Dispositivo.js";

export class Atuador extends Dispositivo {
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
