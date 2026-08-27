class DispositivoView {
  constructor(dispositivo) {
    this.dispositivo = dispositivo;
  }

  renderizar() {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <strong>${this.dispositivo.descricao()}</strong>
      <p>${this.dispositivo.status()}</p>
    `;
    return card;
  }
}

class AtuadorView extends DispositivoView {
  constructor(dispositivo, aoAlternar) {
    super(dispositivo);
    this.aoAlternar = aoAlternar;
  }

  renderizar() {
    const card = super.renderizar();
    const botao = document.createElement("button");
    botao.textContent = "Alternar";
    botao.onclick = () => this.aoAlternar(this.dispositivo.id);
    card.appendChild(botao);
    return card;
  }
}