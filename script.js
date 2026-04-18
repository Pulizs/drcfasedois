// Variáveis globais
let currentQuestionIndex = 0;
let playerName = '';
let score = 0;
let answers = [];
let allAnswered = false;

// Elementos do DOM
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const nameInput = document.getElementById('nameInput');
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const restartBtn = document.getElementById('restartBtn');
const downloadBtn = document.getElementById('downloadBtn');
const questionTitle = document.getElementById('questionTitle');
const optionsContainer = document.getElementById('optionsContainer');
const scoreDisplay = document.getElementById('scoreDisplay');
const currentQuestionDisplay = document.getElementById('currentQuestion');
const totalQuestionsDisplay = document.getElementById('totalQuestions');
const progressBar = document.getElementById('progressBar');

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    totalQuestionsDisplay.textContent = quizData.length;
    document.getElementById('totalQuestionsResult').textContent = quizData.length;

    // Event listeners
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    prevBtn.addEventListener('click', previousQuestion);
    restartBtn.addEventListener('click', restartQuiz);
    downloadBtn.addEventListener('click', downloadResults);
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') startQuiz();
    });
});

// Iniciar quiz
function startQuiz() {
    playerName = nameInput.value.trim();
    
    if (!playerName) {
        alert('Por favor, digite seu nome!');
        return;
    }

    // Reinicializar variáveis
    currentQuestionIndex = 0;
    score = 0;
    answers = new Array(quizData.length).fill(null);
    allAnswered = false;

    // Mostrar tela do quiz
    startScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    resultsScreen.style.display = 'none';

    loadQuestion();
}

// Carregar pergunta
function loadQuestion() {
    const question = quizData[currentQuestionIndex];
    
    // Atualizar título
    questionTitle.textContent = question.question;
    
    // Atualizar display
    currentQuestionDisplay.textContent = currentQuestionIndex + 1;
    updateProgressBar();
    
    // Limpar opções
    optionsContainer.innerHTML = '';
    
    // Adicionar opções
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span>${String.fromCharCode(65 + index)}.</span> ${option.text}`;
        
        // Adicionar classe se já foi respondida
        if (answers[currentQuestionIndex] === index) {
            btn.classList.add('selected');
        }
        
        btn.addEventListener('click', () => selectOption(index, btn));
        optionsContainer.appendChild(btn);
    });

    // Atualizar botões de navegação
    prevBtn.style.display = currentQuestionIndex > 0 ? 'block' : 'none';
    
    // Verificar se todas as perguntas foram respondidas
    checkAllAnswered();
}

// Selecionar opção
function selectOption(index, btnElement) {
    // Remover seleção anterior
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Adicionar seleção nova
    btnElement.classList.add('selected');
    answers[currentQuestionIndex] = index;
    
    // Atualizar pontuação
    calculateScore();
    
    // Verificar se todas as perguntas foram respondidas
    checkAllAnswered();
}

// Calcular pontuação
function calculateScore() {
    score = 0;
    answers.forEach((answerIndex, questionIndex) => {
        if (answerIndex !== null && quizData[questionIndex].options[answerIndex].correct) {
            score++;
        }
    });
    scoreDisplay.textContent = `Pontuação: ${score}`;
}

// Próxima pergunta
function nextQuestion() {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        finishQuiz();
    }
}

// Pergunta anterior
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Verificar se todas as perguntas foram respondidas
function checkAllAnswered() {
    allAnswered = answers.every(answer => answer !== null);
    
    // Mudar texto do botão
    if (currentQuestionIndex === quizData.length - 1) {
        nextBtn.innerHTML = allAnswered 
            ? '<i class="fas fa-check me-2"></i>Finalizar' 
            : '<i class="fas fa-lock me-2"></i>Responda todas';
        nextBtn.disabled = !allAnswered;
    } else {
        nextBtn.innerHTML = '<i class="fas fa-arrow-right ms-2"></i>Próxima';
        nextBtn.disabled = false;
    }
}

// Atualizar barra de progresso
function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
    progressBar.style.width = progress + '%';
}

// Finalizar quiz
function finishQuiz() {
    // Calcular resultado
    const percentage = (score / quizData.length) * 100;
    
    // Determinar mensagem
    let resultIcon, resultTitle, resultMessage, resultClass;
    
    if (percentage === 100) {
        resultIcon = '<i class="fas fa-star result-icon result-excellent"></i>';
        resultTitle = '🎉 Perfeito!';
        resultMessage = 'Parabéns! Você é um verdadeiro conhecedor da Ordem DeMolay!';
        resultClass = 'result-excellent';
    } else if (percentage >= 80) {
        resultIcon = '<i class="fas fa-thumbs-up result-icon result-excellent"></i>';
        resultTitle = '👏 Excelente!';
        resultMessage = 'Você tem um ótimo conhecimento sobre a Ordem DeMolay!';
        resultClass = 'result-excellent';
    } else if (percentage >= 60) {
        resultIcon = '<i class="fas fa-smile result-icon result-good"></i>';
        resultTitle = '😊 Bom!';
        resultMessage = 'Você teve um bom desempenho! Continue estudando para melhorar.';
        resultClass = 'result-good';
    } else if (percentage >= 40) {
        resultIcon = '<i class="fas fa-info-circle result-icon result-fair"></i>';
        resultTitle = '📚 Pode Melhorar';
        resultMessage = 'Você tem conhecimento básico. Revise o material e tente novamente!';
        resultClass = 'result-fair';
    } else {
        resultIcon = '<i class="fas fa-exclamation-circle result-icon result-poor"></i>';
        resultTitle = '📖 Estude Mais';
        resultMessage = 'Você precisa aprender mais sobre a Ordem DeMolay. Continue estudando!';
        resultClass = 'result-poor';
    }

    // Preencher resultados
    document.getElementById('resultIcon').innerHTML = resultIcon;
    document.getElementById('resultTitle').textContent = resultTitle;
    document.getElementById('resultMessage').textContent = resultMessage;
    document.getElementById('finalScore').textContent = score;
    
    // Criar detalhes do resultado
    let detailsHTML = '<div class="text-start">';
    detailsHTML += `<p class="mb-3"><strong>Nome:</strong> ${playerName}</p>`;
    detailsHTML += `<p class="mb-3"><strong>Acertos:</strong> ${score} de ${quizData.length}</p>`;
    detailsHTML += `<p class="mb-3"><strong>Percentual:</strong> ${percentage.toFixed(1)}%</p>`;
    detailsHTML += '<p class="mb-2"><strong>Detalhes por pergunta:</strong></p>';
    detailsHTML += '<ul class="list-unstyled">';
    
    answers.forEach((answerIndex, questionIndex) => {
        const question = quizData[questionIndex];
        const isCorrect = answerIndex !== null && question.options[answerIndex].correct;
        const icon = isCorrect ? '<i class="fas fa-check text-success me-2"></i>' : '<i class="fas fa-times text-danger me-2"></i>';
        detailsHTML += `<li class="mb-2">${icon}Q${questionIndex + 1}: ${question.question}</li>`;
    });
    
    detailsHTML += '</ul></div>';
    document.getElementById('resultDetails').innerHTML = detailsHTML;

    // Mostrar tela de resultados
    quizScreen.style.display = 'none';
    resultsScreen.style.display = 'block';
}

// Reiniciar quiz
function restartQuiz() {
    startScreen.style.display = 'block';
    quizScreen.style.display = 'none';
    resultsScreen.style.display = 'none';
    nameInput.value = '';
    nameInput.focus();
}

// Baixar resultados como PDF/texto
function downloadResults() {
    const percentage = (score / quizData.length) * 100;
    let content = `RESULTADO DO QUIZ DEMOLAY\n`;
    content += `${'='.repeat(50)}\n\n`;
    content += `Nome: ${playerName}\n`;
    content += `Data: ${new Date().toLocaleDateString('pt-BR')}\n`;
    content += `Pontuação: ${score}/${quizData.length}\n`;
    content += `Percentual: ${percentage.toFixed(1)}%\n\n`;
    content += `Detalhes por pergunta:\n`;
    content += `-`.repeat(50) + '\n\n';
    
    answers.forEach((answerIndex, questionIndex) => {
        const question = quizData[questionIndex];
        const isCorrect = answerIndex !== null && question.options[answerIndex].correct;
        const status = isCorrect ? '✓ Correto' : '✗ Incorreto';
        content += `Q${questionIndex + 1}: ${question.question}\n`;
        content += `Sua resposta: ${answerIndex !== null ? question.options[answerIndex].text : 'Não respondida'}\n`;
        content += `Status: ${status}\n`;
        content += `Resposta correta: ${question.options.find(opt => opt.correct).text}\n`;
        content += `Explicação: ${question.explanation}\n\n`;
    });

    // Criar arquivo
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `Quiz_DeMolay_${playerName}_${new Date().getTime()}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}


