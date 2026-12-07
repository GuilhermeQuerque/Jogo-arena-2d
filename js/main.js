
import Jogador from "./Jogador.js";
import Inimigo from "./Inimigo.js";
import Chefe from "./Chefe.js";
import ProjetilMagico from "./ProjetilMagico.js";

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

let tipoProjetilSelecionado = "bolaFogo";
let projeteis = [];
let tempoUltimoDisparo = 0;
const intervaloDisparo = 300; // 300 milissegundos


// ======================================
// CONTROLE DE TECLAS
// ======================================

document.addEventListener("keydown", (evento) => {

    teclas[evento.key.toLowerCase()] = true;

    if (evento.code === "Space" && jogoAtivo) {
        evento.preventDefault();
        dispararProjetil();
    }
    if (evento.key === "1") {
        tipoProjetilSelecionado = "bolaFogo";
    }

    if (evento.key === "2") {
        tipoProjetilSelecionado = "raioArcano";
    }

    if (evento.key === "3") {
        tipoProjetilSelecionado = "esferaSombria";
    }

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
    
    atualizarProjeteis();   
    for (const projetil of projeteis) {
        projetil.desenhar(contexto);
    }
    verificarDanoJogador();
    if (verificarGameOver()) {
        return;
    }

    
    requestAnimationFrame(atualizarJogo);

}


// ======================================
// CONTROLE DAS TELAS
// ======================================

function iniciarJogo() {

    jogador = new Jogador(400, 250);
    inimigos = [
        new Inimigo(100, 100, "gosma"),
        new Inimigo(700, 100, "orc"),
        new Inimigo(500, 100, "chefe")
    ];

    // Limpeza de teclas pra evitar ghost keys
    Object.keys(teclas).forEach(tecla => {
        teclas[tecla] = false;
    });


    telaInicial.classList.add("escondido");

    telaGameOver.classList.add("escondido");

    telaJogo.classList.remove("escondido");


    jogoAtivo = true;

    atualizarJogo();

    tempoUltimoDano = 0;

    jogador.vida = 100;

    projeteis = [];

    tempoUltimoDisparo = 0;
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

function verificarColisao(a, b) {
    return (
        a.x < b.x + b.largura &&
        a.x + a.largura > b.x &&
        a.y < b.y + b.altura &&
        a.y + a.altura > b.y
    );
}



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


function dispararProjetil() {
    const agora = performance.now();

    if (agora - tempoUltimoDisparo < intervaloDisparo) {
        return;
    }

    // Calcula a posição inicial do projétil.
    const centroX = jogador.x + jogador.largura / 2;
    const centroY = jogador.y + jogador.altura / 2;

    const distanciaEspada = jogador.largura / 2 + 8;

    const projetil = new ProjetilMagico(
    centroX + jogador.direcaoX * distanciaEspada,
    centroY + jogador.direcaoY * distanciaEspada,
    jogador.direcaoX,
    jogador.direcaoY,
    tipoProjetilSelecionado
    );

    projeteis.push(projetil);

    tempoUltimoDisparo = agora;
}


function atualizarProjeteis() {
    for (const projetil of projeteis) {
        projetil.verificarDuracao();

        if (!projetil.ativo) continue;

        projetil.movimentar();

        // Verifica se o projétil atingiu algum inimigo.
        for (const inimigo of inimigos) {
                    
            const projetilEsquerda = projetil.forma === "circulo"
                ? projetil.x - projetil.raio
                : projetil.x - projetil.largura / 2;

            const projetilDireita = projetil.forma === "circulo"
                ? projetil.x + projetil.raio
                : projetil.x + projetil.largura / 2;

            const projetilTopo = projetil.forma === "circulo"
                ? projetil.y - projetil.raio
                : projetil.y - projetil.altura / 2;

            const projetilBase = projetil.forma === "circulo"
                ? projetil.y + projetil.raio
                : projetil.y + projetil.altura / 2;

            const colidiu =
                projetilDireita > inimigo.x &&
                projetilEsquerda < inimigo.x + inimigo.largura &&
                projetilBase > inimigo.y &&
                projetilTopo < inimigo.y + inimigo.altura;

            if (colidiu) {
                inimigo.receberDano(projetil.dano);

                projetil.ativo = false;

                console.log(
                    `${inimigo.tipo} recebeu ${projetil.dano} de dano!`
                );

                console.log(`Vida do inimigo: ${inimigo.vida}`);

                break;
            }
        }
    }

    // Remove projéteis que atingiram inimigos ou expiraram.
    projeteis = projeteis.filter(
        projetil => projetil.ativo
    );

    // Remove inimigos derrotados.
    inimigos = inimigos.filter(
        inimigo => inimigo.estaVivo()
    );
}
