
export default class PowerUp {
    constructor(x, y, tipo) {
        this.x = x;
        this.y = y;

        this.largura = 16;
        this.altura = 20;

        this.tipo = tipo;
        this.ativo = true;
    }

    coletar(jogador) {
        if (this.tipo === "vida") {
            jogador.vida = Math.min(
                100,
                jogador.vida + 30
            );

            console.log("Poção coletada! Vida recuperada.");
        }

        if (this.tipo === "mana") {
            jogador.mana = Math.min(
                100,
                jogador.mana + 40
            );

            console.log("Cristal coletado! Mana recuperada.");
        }

        this.ativo = false;
    }

    desenhar(contexto) {
        if (!this.ativo) return;

        if (this.tipo === "vida") {
            // Gargalo da poção
            contexto.fillStyle = "#e8d8bd";
            contexto.fillRect(
                this.x + 6,
                this.y,
                4,
                4
            );

            // Corpo da poção
            contexto.fillStyle = "#d83245";
            contexto.fillRect(
                this.x + 2,
                this.y + 4,
                12,
                14
            );

            // Brilho
            contexto.fillStyle = "#ff9ba5";
            contexto.fillRect(
                this.x + 4,
                this.y + 6,
                3,
                6
            );
        }

        if (this.tipo === "mana") {
            // Cristal
            contexto.fillStyle = "#7848d8";

            contexto.beginPath();
            contexto.moveTo(this.x + 8, this.y);
            contexto.lineTo(this.x + 16, this.y + 10);
            contexto.lineTo(this.x + 8, this.y + 20);
            contexto.lineTo(this.x, this.y + 10);
            contexto.closePath();
            contexto.fill();

            // Brilho
            contexto.fillStyle = "#d4baff";
            contexto.fillRect(
                this.x + 6,
                this.y + 5,
                3,
                8
            );
        }
    }
}
