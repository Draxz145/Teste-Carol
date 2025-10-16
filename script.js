// Função para mostrar uma tela específica
function showScreen(screenId) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => {
        screen.classList.remove('active');
    });
    
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
    }
}

// Função para mostrar os depoimentos
function showDepoimentos() {
    showScreen('depoimentos-fulano');
}

// Função para mostrar um depoimento específico
function showDepoimento(pessoa, numero) {
    const depoimentos = {
        'fulano': [
            'EU SOU FULANO E DITO É CLARA.',
            'EU SOU FULANO E DITO É CLARA.',
            'EU SOU FULANO E DITO É CLARA.',
            'EU SOU FULANO E DITO É CLARA.',
            'EU SOU FULANO E DITO É CLARA.',
            'EU SOU FULANO E DITO É CLARA.',
            'EU SOU FULANO E DITO É CLARA.',
            'EU SOU FULANO E DITO É CLARA.'
        ],
        'ciclano': [
            'EU SOU CICLANO E DITO É CLARA.',
            'EU SOU CICLANO E DITO É CLARA.',
            'EU SOU CICLANO E DITO É CLARA.',
            'EU SOU CICLANO E DITO É CLARA.',
            'EU SOU CICLANO E DITO É CLARA.',
            'EU SOU CICLANO E DITO É CLARA.',
            'EU SOU CICLANO E DITO É CLARA.',
            'EU SOU CICLANO E DITO É CLARA.'
        ],
        'beltrano': [
            'EU SOU BELTRANO E DITO É CLARA.',
            'EU SOU BELTRANO E DITO É CLARA.',
            'EU SOU BELTRANO E DITO É CLARA.',
            'EU SOU BELTRANO E DITO É CLARA.',
            'EU SOU BELTRANO E DITO É CLARA.',
            'EU SOU BELTRANO E DITO É CLARA.',
            'EU SOU BELTRANO E DITO É CLARA.',
            'EU SOU BELTRANO E DITO É CLARA.'
        ],
        'ainaosei': [
            'E OU NAO SEI NOME E DITO AI.',
            'E OU NAO SEI NOME E DITO AI.',
            'E OU NAO SEI NOME E DITO AI.',
            'E OU NAO SEI NOME E DITO AI.',
            'E OU NAO SEI NOME E DITO AI.',
            'E OU NAO SEI NOME E DITO AI.',
            'E OU NAO SEI NOME E DITO AI.',
            'E OU NAO SEI NOME E DITO AI.'
        ]
    };
    
    const textoElement = document.getElementById(`depoimento-${pessoa}-text`);
    if (textoElement && depoimentos[pessoa]) {
        textoElement.textContent = depoimentos[pessoa][numero - 1];
    }
    
    showScreen(`depoimento-${pessoa}-detail`);
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    showScreen('pagina-inicial');
}); 