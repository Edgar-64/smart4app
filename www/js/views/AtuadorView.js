import { DispositivoView } from "./DispositivoView.js";

export class AtuadorView extends DispositivoView {
  constructor(dispositivo, aoAlternar) {
    super(dispositivo);

    this.aoAlternar = aoAlternar;
  }

  renderizar() {
    const card = super.renderizar();

    const botao = document.createElement("button");

    botao.textContent = "Alternar";

    botao.onclick = () => {
      this.aoAlternar(this.dispositivo.id);
    };

    card.appendChild(botao);

    return card;
  }
}
