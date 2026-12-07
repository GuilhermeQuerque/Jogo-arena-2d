
import Inimigo from "./Inimigo.js";

export default class Chefe extends Inimigo {
    constructor(x, y) {
        super(x, y, "chefe");

        this.nome = "Guardião da Arena";
    }

    desenhar(contexto) {

        super.desenhar(contexto);

        contexto.fillStyle = "#ffd700";
        contexto.fillRect(
            this.x + this.largura / 2 - 3,
            this.y - 4,
            6,
            4
        );
    }
}
