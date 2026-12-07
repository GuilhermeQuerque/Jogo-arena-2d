
import Personagem from "./Personagem.js";

export default class Jogador extends Personagem {

    #mana;

    constructor(x, y) {

        // Inicializa as propriedades herdadas
        super(x, y, 14, 14, 100);
        this.#mana = 100;

        this.velocidade = 3;
        this.direcaoX = 1;
        this.direcaoY = 0;
    }

    get mana() {
    return this.#mana;
}

    set mana(novaMana) {
        this.#mana = Math.max(0, Math.min(100, novaMana));
    }

    static normalizarDirecao(x, y) {
    const comprimento = Math.sqrt(x ** 2 + y ** 2);

    if (comprimento === 0) {
        return { x: 0, y: 0 };
    }

    return {
        x: x / comprimento,
        y: y / comprimento
    };
}

    
    movimentar(teclas, larguraArena, alturaArena) {
        let movimentoX = 0;
        let movimentoY = 0;

        if (teclas["w"]) movimentoY -= 1;
        if (teclas["s"]) movimentoY += 1;
        if (teclas["a"]) movimentoX -= 1;
        if (teclas["d"]) movimentoX += 1;

        if (movimentoX !== 0 || movimentoY !== 0) {
            const direcao = Jogador.normalizarDirecao(
                movimentoX,
                movimentoY
            );

            this.direcaoX = direcao.x;
            this.direcaoY = direcao.y;
        }

        this.x += this.direcaoX * this.velocidade *
            (movimentoX !== 0 || movimentoY !== 0 ? 1 : 0);

        this.y += this.direcaoY * this.velocidade *
            (movimentoX !== 0 || movimentoY !== 0 ? 1 : 0);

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
