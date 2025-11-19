// g. Controle a velocidade do letreiro (em pixels por frame)
const VELOCIDADE = 2; 

const letreiro = document.getElementById('marquee');
const container = document.getElementById('container');

let posicaoX = 0; // Posição inicial (em pixels)
let direcao = 1; // 1 para direita, -1 para esquerda

// Define o valor do padding do container (que é 20px no CSS)
const PADDING_HORIZONTAL = 20;

function animarLetreiro() {
    // 1. Calcula a nova posição
    posicaoX += direcao * VELOCIDADE;

    // 2. Obtém os limites
    // A largura do espaço útil para o letreiro (Largura do Container - PADDING da Esquerda - PADDING da Direita)
    const larguraEspacoUtil = container.clientWidth - (2 * PADDING_HORIZONTAL);
    
    // O tamanho real do texto do letreiro
    const larguraLetreiro = letreiro.clientWidth;

    // 3. Verifica e inverte a direção
    
    // **CORREÇÃO 1: Limite Direito**
    // Se o letreiro está indo para a direita E a sua borda direita (posicaoX + larguraLetreiro)
    // toca ou ultrapassa o limite do espaço útil.
    if (direcao > 0 && posicaoX + larguraLetreiro > larguraEspacoUtil) {
        direcao = -1; // Inverte para a esquerda
        // Garante que o letreiro pare exatamente na borda
        posicaoX = larguraEspacoUtil - larguraLetreiro; 
    } 
    
    // **CORREÇÃO 2: Limite Esquerdo**
    // Se o letreiro está indo para a esquerda E a sua borda esquerda (posicaoX)
    // toca ou ultrapassa o limite zero (o padding esquerdo).
    else if (direcao < 0 && posicaoX < 0) {
        direcao = 1; // Inverte para a direita
        // Garante que o letreiro pare exatamente na borda
        posicaoX = 0;
    }

    // 4. Aplica a nova posição ao letreiro
    // A propriedade `left` do CSS move o letreiro a partir do início do espaço útil (o padding esquerdo)
    letreiro.style.left = PADDING_HORIZONTAL + posicaoX + 'px'; 

    // 5. Continua a animação no próximo frame
    requestAnimationFrame(animarLetreiro);
}

// Inicia a animação
animarLetreiro();