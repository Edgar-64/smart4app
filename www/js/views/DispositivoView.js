export class DispositivoView {
  constructor(dispositivo) {
    this.dispositivo = dispositivo;
  }

  renderizar() {
    const card = document.createElement("div");

    card.className = "card";

    card.innerHTML = `
            <h3>
                ${this.dispositivo.nome}
            </h3>

            <p>
                Tipo:
                ${this.dispositivo.tipo}
            </p>

            <p>
                Status:
                ${this.dispositivo.status()}
            </p>
        `;

    return card;
  }
}
