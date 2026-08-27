import { Sensor } from "../models/Sensor.js";

import { Atuador } from "../models/Atuador.js";

import { DispositivoView } from "../views/DispositivoView.js";

import { AtuadorView } from "../views/AtuadorView.js";

export class TelaPainel {
  constructor(sensorRepo, atuadorRepo, elementoRaiz) {
    this.sensorRepo = sensorRepo;

    this.atuadorRepo = atuadorRepo;

    this.elementoRaiz = elementoRaiz;

    this.intervaloAtualizacao = null;
  }

  async aoEntrar() {
    await this.atualizar();

    this.intervaloAtualizacao = setInterval(() => this.atualizar(), 10000);
  }

  async atualizar() {
    try {
      const registrosSensores = await this.sensorRepo.listarAtivos();

      const registrosAtuadores = await this.atuadorRepo.listarTodos();

      const sensores = registrosSensores.map(
        (registro) =>
          new Sensor(
            registro.id,
            registro.nome,
            registro.tipo,
            registro.valor_atual,
          ),
      );

      const atuadores = registrosAtuadores.map(
        (registro) =>
          new Atuador(
            registro.id,
            registro.nome,
            registro.tipo,
            registro.estado,
          ),
      );

      this.renderizar([...sensores, ...atuadores]);
    } catch (erro) {
      console.error("Erro ao atualizar:", erro);

      this.elementoRaiz.innerHTML = `
                <div class="erro">
                    Não foi possível carregar
                    os dispositivos.
                    <br><br>
                    ${erro.message}
                </div>
            `;
    }
  }

  renderizar(dispositivos) {
    this.elementoRaiz.innerHTML = "";

    dispositivos.forEach((dispositivo) => {
      let view;

      if (dispositivo instanceof Atuador) {
        view = new AtuadorView(dispositivo, (id) => this.alternarAtuador(id));
      } else {
        view = new DispositivoView(dispositivo);
      }

      this.elementoRaiz.appendChild(view.renderizar());
    });
  }

  async alternarAtuador(id) {
    try {
      const atuador = await this.atuadorRepo.buscarPorId(id);

      await this.atuadorRepo.alternar(id, !atuador.estado);

      await this.atualizar();
    } catch (erro) {
      console.error("Erro ao alternar atuador:", erro);

      alert("Não foi possível alterar o atuador.");
    }
  }

  aoSair() {
    if (this.intervaloAtualizacao) {
      clearInterval(this.intervaloAtualizacao);

      this.intervaloAtualizacao = null;
    }
  }
}
