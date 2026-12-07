
export default class Personagem {

    #vida;

    constructor(x, y, largura, altura, vida) {

        this.x = x;
        this.y = y;

        this.largura = largura;
        this.altura = altura;

        this.#vida = vida;
    }


    // Getter para consultar a vida
    get vida() {
        return this.#vida;
    }


    // Setter para modificar a vida
    set vida(novaVida) {

        this.#vida = Math.max(0, novaVida);

    }


    // Recebe dano
    receberDano(dano) {

        this.vida -= dano;

    }


    // Verifica se o personagem ainda está vivo
    estaVivo() {

        return this.#vida > 0;

    }

}
