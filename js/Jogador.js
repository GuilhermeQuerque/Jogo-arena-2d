
import Personagem from "./Personagem.js";

export default class Jogador extends Personagem {

    constructor(x, y) {

        // Inicializa as propriedades herdadas
        super(x, y, 14, 14, 100);

        this.velocidade = 3;
    }


    movimentar(teclas, larguraArena, alturaArena) {

        if (teclas["w"]) {
            this.y -= this.velocidade;
        }

        if (teclas["s"]) {
            this.y += this.velocidade;
        }

        if (teclas["a"]) {
            this.x -= this.velocidade;
        }

        if (teclas["d"]) {
            this.x += this.velocidade;
        }


        // Impede que o jogador saia da arena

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

        // Corpo
        contexto.fillStyle = "#108f67";

        contexto.fillRect(
            this.x,
            this.y,
            this.largura,
            this.altura
        );


        // Braços 
        contexto.fillStyle = "#bc976e";


        contexto.fillRect(this.x + 13, this.y + 4, 3, 3);
        contexto.fillRect(this.x + 15, this.y + 7, 3, 3);
        contexto.fillRect(this.x + 17, this.y + 10, 3, 3);


        // Cabeça
        contexto.fillStyle = "#e5b887";

        contexto.fillRect(
            this.x + 2,
            this.y - 7,
            10,
            9
        );


        // Olhos
        contexto.fillStyle = "#000000";

        contexto.fillRect(
            this.x + 3,
            this.y - 5,
            2,
            3
        );

        contexto.fillRect(
            this.x + 9,
            this.y - 5,
            2,
            3
        );


        // Espada
        contexto.fillStyle = "#c8cdd3";

        contexto.fillRect(
            this.x + 20,
            this.y + 10,
            10,
            4
        );
    }

}
