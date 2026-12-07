
import Personagem from "./Personagem.js";
import { TIPOS } from "./TiposInimigos.js";

export default class Inimigo extends Personagem {
    constructor(x, y, tipo = "gosma") {
        const configuracao = TIPOS[tipo];

        if (!configuracao) {
            throw new Error(`Tipo de inimigo desconhecido: ${tipo}`);
        }

        super(
            x,
            y,
            configuracao.largura,
            configuracao.altura,
            configuracao.vida
        );

        this.tipo = tipo;
        this.cor = configuracao.cor;
        this.corEscura = configuracao.corEscura;
        this.velocidade = configuracao.velocidade;
        this.danoContato = configuracao.danoContato;
    }

    movimentar(jogador, larguraArena, alturaArena) {
        const diferencaX = jogador.x - this.x;
        const diferencaY = jogador.y - this.y;

        const distancia = Math.sqrt(
            diferencaX ** 2 + diferencaY ** 2
        );

        if (distancia === 0) return;

        this.x += (diferencaX / distancia) * this.velocidade;
        this.y += (diferencaY / distancia) * this.velocidade;

        this.x = Math.max(
            0,
            Math.min(larguraArena - this.largura, this.x)
        );

        this.y = Math.max(
            0,
            Math.min(alturaArena - this.altura, this.y)
        );
    }

    desenhar(contexto) {
        contexto.fillStyle = this.cor;
        contexto.fillRect(
            this.x,
            this.y,
            this.largura,
            this.altura
        );

        contexto.fillStyle = this.corEscura;
        contexto.fillRect(
            this.x + 2,
            this.y + 2,
            this.largura - 4,
            3
        );
    }
}
