
import { TIPOS_PROJETEIS } from "./TiposProjeteis.js";

export default class ProjetilMagico {
    constructor(x, y, direcaoX, direcaoY, tipo = "bolaFogo") {
        const configuracao = TIPOS_PROJETEIS[tipo];

        if (!configuracao) {
            throw new Error(`Tipo de projétil desconhecido: ${tipo}`);
        }

        this.x = x;
        this.y = y;

        this.direcaoX = direcaoX;
        this.direcaoY = direcaoY;

        this.tipo = tipo;
        this.nome = configuracao.nome;

        this.cor = configuracao.cor;
        this.corBrilho = configuracao.corBrilho;

        this.dano = configuracao.dano;
        this.velocidade = configuracao.velocidade;
        this.duracao = configuracao.duracao;

        this.raio = configuracao.raio || 0;
        this.largura = configuracao.largura || 0;
        this.altura = configuracao.altura || 0;

        this.forma = configuracao.forma;

        this.tempoCriacao = performance.now();
        this.ativo = true;
    }

    movimentar() {
        this.x += this.direcaoX * this.velocidade;
        this.y += this.direcaoY * this.velocidade;
    }

    desenhar(contexto) {
        contexto.fillStyle = this.cor;

        if (this.forma === "circulo") {
            contexto.beginPath();
            contexto.arc(
                this.x,
                this.y,
                this.raio,
                0,
                Math.PI * 2
            );
            contexto.fill();

            contexto.fillStyle = this.corBrilho;

            contexto.beginPath();
            contexto.arc(
                this.x,
                this.y,
                this.raio / 2,
                0,
                Math.PI * 2
            );
            contexto.fill();

        } else if (this.forma === "retangulo") {
            contexto.fillRect(
                this.x - this.largura / 2,
                this.y - this.altura / 2,
                this.largura,
                this.altura
            );

            contexto.fillStyle = this.corBrilho;

            contexto.fillRect(
                this.x - this.largura / 4,
                this.y - this.altura / 4,
                this.largura / 2,
                this.altura / 2
            );
        }
    }

    verificarDuracao() {
        const agora = performance.now();

        if (agora - this.tempoCriacao >= this.duracao) {
            this.ativo = false;
        }
    }
}
