// g. Controle a velocidade do letreiro (em pixels por frame)
const VELOCIDADE = 2; // Altere este valor para controlar a velocidade (maior = mais rápido)

const letreiro = document.getElementById('marquee');
const container = document.getElementById('container');

let posicaoX = 0; // Posição inicial (em pixels)
let direcao = 1; // 1 para direita, -1 para esquerda

/*
 * a. O letreiro deve deslizar até o outro lado da tela mas, quando chegar lá, ele deve voltar.
 * b. Iniciando da esquerda para a direita.
 * c. O texto deve conter uma frase motivacional, deslizando pela tela, no eixo horizontal.
 */
function animarLetreiro() {
    // 1. Calcula a nova posição
    posicaoX += direcao * VELOCIDADE;

    // 2. Obtém os limites do contêiner e do letreiro
    const larguraContainer = container.clientWidth - (2 * 20); // subtrai o padding de 20px (esquerda/direita)
    const larguraLetreiro = letreiro.clientWidth;

    // 3. Verifica e inverte a direção
    // Inverte se:
    // a) Está indo para a direita (direcao > 0) e o letreiro ultrapassa o limite direito
    if (direcao > 0 && posicaoX + larguraLetreiro >= larguraContainer) {
        direcao = -1; // b. Volta para a esquerda
        // Ajusta a posição para não ultrapassar
        posicaoX = larguraContainer - larguraLetreiro;
    } 
    // b) Está indo para a esquerda (direcao < 0) e o letreiro ultrapassa o limite esquerdo (0)
    else if (direcao < 0 && posicaoX <= 0) {
        direcao = 1; // b. Volta para a direita (inicia da esquerda para a direita)
        // Ajusta a posição para não ultrapassar
        posicaoX = 0;
    }

    // 4. Aplica a nova posição ao letreiro
    letreiro.style.left = posicaoX + 'px';

    // 5. Continua a animação no próximo frame
    requestAnimationFrame(animarLetreiro);
}

// Inicia a animação
animarLetreiro();