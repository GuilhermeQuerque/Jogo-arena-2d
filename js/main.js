
import Jogador from "./Jogador.js";
import Inimigo from "./Inimigo.js";
import Chefe from "./Chefe.js";

// ======================================
// ELEMENTOS HTML
// ======================================

const telaInicial = document.getElementById("tela-inicial");
const telaJogo = document.getElementById("tela-jogo");
const telaGameOver = document.getElementById("tela-game-over");

const botaoIniciar = document.getElementById("botao-iniciar");
const botaoReiniciar = document.getElementById("botao-reiniciar");

const canvas = document.getElementById("arena");
const contexto = canvas.getContext("2d");


// ======================================
// ESTADO DO JOGO
// ======================================

let jogoAtivo = false;


const teclas = {};

let jogador;
let inimigos = [];

let tempoUltimoDano = 0;
const intervaloInvulnerabilidade = 1000; // 1 segundo



// ======================================
// CONTROLE DE TECLAS
// ======================================

document.addEventListener("keydown", (evento) => {

    teclas[evento.key.toLowerCase()] = true;

});

document.addEventListener("keyup", (evento) => {

    teclas[evento.key.toLowerCase()] = false;

});


// ======================================
// DESENHO DO CENÁRIO
// ======================================

function desenharArena() {

    // Chão
    contexto.fillStyle = "#354b35";

    contexto.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // Pequenos detalhes do chão
    contexto.fillStyle = "#405b3e";

    for (let x = 20; x < canvas.width; x += 40) {

        for (let y = 20; y < canvas.height; y += 40) {

            contexto.fillRect(x, y, 3, 3);

        }

    }

}


// ======================================
// ATUALIZAÇÃO DO JOGO
// ======================================

function atualizarJogo() {

    if (!jogoAtivo) return;


    // Movimentação
    jogador.movimentar(
        teclas,
        canvas.width,
        canvas.height
    );
    desenharArena();

    jogador.desenhar(contexto);

    for (const inimigo of inimigos) {
        inimigo.movimentar(
            jogador,
            canvas.width,
            canvas.height
        );

        inimigo.desenhar(contexto);
    }

    verificarDanoJogador();
    requestAnimationFrame(atualizarJogo);

}


// ======================================
// CONTROLE DAS TELAS
// ======================================

function iniciarJogo() {

    jogador = new Jogador(400, 250);
    inimigos = [
        new Inimigo(100, 100, "gosma"),
        new Inimigo(700, 100, "orc"),];

    // Limpeza de teclas pra evitar ghost keys
    Object.keys(teclas).forEach(tecla => {
        teclas[tecla] = false;
    });


    telaInicial.classList.add("escondido");

    telaGameOver.classList.add("escondido");

    telaJogo.classList.remove("escondido");


    jogoAtivo = true;

    atualizarJogo();

}


// ======================================
// EVENTOS DOS BOTÕES
// ======================================

botaoIniciar.addEventListener("click", iniciarJogo);

botaoReiniciar.addEventListener("click", iniciarJogo);

// ===============================
// TESTE DO JOGADOR
// ===============================

window.testarJogador = (dano) => {

    console.log("Vida:", jogador.vida);

    jogador.receberDano(dano);

    console.log("Vida após dano:", jogador.vida);

    console.log("Está vivo?", jogador.estaVivo());

};


function verificarDanoJogador() {
    const agora = performance.now();

    // Verifica se o jogador ainda está invulnerável.
    if (agora - tempoUltimoDano < intervaloInvulnerabilidade) {
        return;
    }

    for (const inimigo of inimigos) {

        if (verificarColisao(jogador, inimigo)) {

            jogador.receberDano(inimigo.danoContato);

            tempoUltimoDano = agora;

            console.log(
                `Jogador recebeu ${inimigo.danoContato} de dano!`
            );

            console.log(`Vida atual: ${jogador.vida}`);

            break;
        }
    }
}

function verificarGameOver() {
    if (!jogador.estaVivo()) {
        jogoAtivo = false;

        document
            .getElementById("tela-jogo")
            .classList.add("escondido");

        document
            .getElementById("tela-game-over")
            .classList.remove("escondido");

        return true;
    }

    return false;
}
