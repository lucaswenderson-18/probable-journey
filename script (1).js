// Função para mostrar o conteúdo da aba selecionada
function mostrarAba(indice) {
    // Esconde todos os conteúdos das abas
    const abasConteudo = document.querySelectorAll('.conteudo-aba');
    abasConteudo.forEach((conteudo) => {
        conteudo.classList.remove('active');
    });

    // Exibe o conteúdo da aba selecionada
    const abaSelecionada = document.getElementById(`conteudo-${indice}`);
    abaSelecionada.classList.add('active');
}

// Exibe o conteúdo da primeira aba ao carregar a página
document.addEventListener('DOMContentLoaded', function() {
    mostrarAba(0);
});

function calcularResultado() {
    let totalPontos = 0; // Variável para armazenar a pontuação total]

    // Loop para percorrer as respostas de q1 até q30
    for (let i = 1; i <= 30; i++) {
        const resposta = document.querySelector(`input[name="q${i}"]:checked`);
        
        // Verifica se a resposta foi selecionada e soma o valor
        if (resposta) {
            totalPontos += parseInt(resposta.value);
        }
    }


    // Determina o resultado com base na pontuação
    let resultado = '';

    if (totalPontos <= 26) {
        resultado = 'Baixa gravidade. Você está em um momento emocional positivo e consegue lidar bem com os desafios do dia a dia. Aproveite essa fase para fortalecer ainda mais seu bem-estar.';
    } else if (totalPontos <= 38) {
        resultado = 'Gravidade moderada. Embora você esteja bem na maior parte do tempo, alguns sinais de desconforto podem estar surgindo. Cuide-se para evitar que eles aumentem.';
    } else if (totalPontos <= 50) {
        resultado = 'Alta gravidade. Você pode estar enfrentando desafios emocionais que afetam sua disposição ou humor. É importante se observar e começar a buscar apoio.';
    } else {
        resultado = 'Gravidade severa. Sua saúde mental está em um nível crítico, e é essencial buscar ajuda imediata. Você não precisa enfrentar isso sozinho(a).';
    }

    // Exibe o resultado na tela
    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = `<h3>Resultado:</h3><p>${resultado}</p>`;
    resultadoDiv.style.display = 'block';
}
