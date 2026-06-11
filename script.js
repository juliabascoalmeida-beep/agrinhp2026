// Função para controlar a alternância das Abas (Tabs) de Tecnologia
function openTab(evt, tabId) {
    // Declaração de variáveis
    var i, tabcontent, tablinks;

    // Pega todos os elementos com a classe "tab-content" e esconde-os
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].classList.remove("active");
    }

    // Pega todos os botões com a classe "tab-btn" e remove a classe "active"
    tablinks = document.getElementsByClassName("tab-btn");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }

    // Mostra a aba atual clicada e adiciona a classe "active" ao botão correspondente
    document.getElementById(tabId).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// Pequena animação de simulação de dados em tempo real no painel (Mockup)
document.addEventListener("DOMContentLoaded", () => {
    const umidadeValor = document.querySelector('.widget-value');
    
    // Atualiza sutilmente o valor de umidade a cada 4 segundos para simular dados dinâmicos (IoT)
    setInterval(() => {
        if(umidadeValor) {
            // Gera um número aleatório entre 40 e 45 para simular estabilidade
            const randomUmidade = Math.floor(Math.random() * (45 - 40 + 1)) + 40;
            umidadeValor.innerHTML = `${randomUmidade}% <span class="status ideal">Ideal</span>`;
        }
    }, 4000);
});