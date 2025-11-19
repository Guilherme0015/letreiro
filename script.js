// g. Controle a velocidade do letreiro (em pixels por frame)
const VELOCIDADE = 2; // Altere este valor para controlar a velocidade (maior = mais rápido)

const letreiro = document.getElementById('marquee');
const container = document.getElementById('container');

let posicaoX = 0; // Posição inicial (em pixels)
let direcao = 1; // 1 para direita, -1 para esquerda

/*
 * Função de animação que move e inverte a direção do letreiro.
 */
function animarLetreiro() {
    // 1. Calcula a nova posição
    posicaoX += direcao * VELOCIDADE;

    // 2. Obtém os limites do contêiner e do letreiro
    // Assume-se que o padding do container é 20px
    const paddingContainer = 20;
    const larguraContainer = container.clientWidth - (2 * paddingContainer); 
    const larguraLetreiro = letreiro.clientWidth;

    // 3. Verifica e inverte a direção (se atingiu a borda)
    
    // Borda Direita
    if (direcao > 0 && posicaoX + larguraLetreiro >= larguraContainer) {
        direcao = -1; 
        posicaoX = larguraContainer - larguraLetreiro; // Corrige a posição para evitar ultrapassagem
    } 
    // Borda Esquerda
    else if (direcao < 0 && posicaoX <= 0) {
        direcao = 1; 
        posicaoX = 0; // Corrige a posição
    }

    // 4. Aplica a nova posição (Translação no Eixo X)
    letreiro.style.left = posicaoX + 'px';

    // 5. Continua a animação no próximo frame
    requestAnimationFrame(animarLetreiro);
}

// Inicia a animação
animarLetreiro();