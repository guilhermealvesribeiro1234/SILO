// 1. Mapeamento dos componentes da tela (Manipulação do DOM)
const nivelGraos = document.getElementById('nivel-graos');
const pesoDisplay = document.getElementById('peso-display');
const ledAlarme = document.getElementById('led-alarme');
const textoStatus = document.getElementById('texto-status');
const btnCarregar = document.getElementById('btn-carregar');
const btnDescarregar = document.getElementById('btn-descarregar');

// 2. Variáveis de Estado do Processo Automático
let cargaAtual = 0;
const capacidadeMaxima = 5000;
const incrementoCarga = 500;

// 3. Função Principal: Atualizador do Sistema de Telemetria
function atualizarPainel() {
    // Atualiza a leitura numérica do painel digital
    pesoDisplay.innerHTML = `${cargaAtual} <span>kg</span>`;

    // Calcula a porcentagem volumétrica para mover fisicamente o nível no CSS
    let porcentagemNivel = (cargaAtual / capacidadeMaxima) * 100;
    nivelGraos.style.height = `${porcentagemNivel}%`;

    // 4. Estrutura Condicional (If/Else) - Algoritmo de Intertravamento
    if (cargaAtual >= capacidadeMaxima) {
        // Ação de Segurança Crítica: Silo Cheio
        ledAlarme.classList.add('led-critico'); // Ativa o LED vermelho piscante
        textoStatus.textContent = "ALERTA: CAPACIDADE MÁXIMA!";
        textoStatus.style.color = "#ef4444"; // Texto vermelho
        pesoDisplay.style.color = "#ef4444"; // Display digital em alerta vermelho

        // INTERTRAVAMENTO: Desabilita fisicamente o botão da esteira transportadora
        btnCarregar.disabled = true;

    } else {
        // Operação Normal e Segura
        ledAlarme.classList.remove('led-critico'); // Desliga o alarme visual
        textoStatus.textContent = "ESTEIRA LIBERADA";
        textoStatus.style.color = "#e2e8f0";
        pesoDisplay.style.color = "#2ecc71"; // Display digital volta a verde operacional
        
        // Garante que a esteira está disponível para o operador
        btnCarregar.disabled = false;
    }
}

// 5. Escutadores de Evento (Ações do Operador)

// Evento de Injeção de Grãos (Simulação da Esteira operando)
btnCarregar.addEventListener('click', () => {
    // Validação de segurança redundante em código
    if (cargaAtual < capacidadeMaxima) {
        cargaAtual += incrementoCarga; // Soma 500kg
        atualizarPainel(); // Executa o cérebro do painel para processar os dados
    }
});

// Evento de Esvaziamento (Reset - Descarregar Grãos no Caminhão de Escoamento)
btnDescarregar.addEventListener('click', () => {
    cargaAtual = 0; // Zera a variável de controle de carga
    atualizarPainel(); // Redesenha a tela limpando alarmes e reativando a esteira
});

// Inicialização de partida automática do sistema
atualizarPainel();