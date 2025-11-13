// Configuración de la API
const API_URL = 'http://localhost:8080/api';

// Estado del quiz
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// Elementos del DOM
const loadingDiv = document.getElementById('loading');
const quizContent = document.getElementById('quiz-content');
const resultsDiv = document.getElementById('results');
const progressBar = document.getElementById('progress');
const questionNumber = document.getElementById('question-number');
const scoreDisplay = document.getElementById('score');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackDiv = document.getElementById('feedback');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const finalScoreSpan = document.getElementById('final-score');
const scoreMessage = document.getElementById('score-message');

// Inicializar el quiz
async function initQuiz() {
    try {
        showLoading();
        const response = await fetch(`${API_URL}/questions`);

        if (!response.ok) {
            throw new Error('Error al cargar las preguntas');
        }

        questions = await response.json();
        currentQuestionIndex = 0;
        score = 0;
        selectedAnswer = null;

        hideLoading();
        showQuestion();
    } catch (error) {
        console.error('Error:', error);
        loadingDiv.innerHTML = `
            <div style="color: #f44336;">
                <h3>Error al conectar con el servidor</h3>
                <p>Asegúrate de que el backend esté ejecutándose en http://localhost:8080</p>
                <button class="btn btn-primary" onclick="initQuiz()">Reintentar</button>
            </div>
        `;
    }
}

// Mostrar pregunta actual
function showQuestion() {
    const question = questions[currentQuestionIndex];

    // Actualizar progreso
    const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = `${progressPercentage}%`;

    // Actualizar información de la pregunta
    questionNumber.textContent = `Pregunta ${currentQuestionIndex + 1} de ${questions.length}`;
    scoreDisplay.textContent = `Puntuación: ${score}/${questions.length}`;

    // Mostrar pregunta
    questionText.textContent = question.question;

    // Limpiar y crear opciones
    optionsContainer.innerHTML = '';
    feedbackDiv.classList.add('hidden');
    nextBtn.classList.add('hidden');
    selectedAnswer = null;

    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.textContent = option;
        optionDiv.dataset.index = index;
        optionDiv.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionDiv);
    });
}

// Seleccionar una opción
async function selectOption(index) {
    if (selectedAnswer !== null) return; // Ya se seleccionó una respuesta

    selectedAnswer = index;

    // Marcar opción seleccionada
    const options = document.querySelectorAll('.option');
    options[index].classList.add('selected');

    // Deshabilitar todas las opciones
    options.forEach(option => option.classList.add('disabled'));

    // Verificar respuesta con el backend
    try {
        const response = await fetch(`${API_URL}/submit`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                questionId: questions[currentQuestionIndex].id,
                answer: index
            })
        });

        const result = await response.json();

        // Mostrar resultado
        if (result.correct) {
            score++;
            options[index].classList.remove('selected');
            options[index].classList.add('correct');
            showFeedback(true, '¡Correcto!');
        } else {
            options[index].classList.remove('selected');
            options[index].classList.add('incorrect');
            options[result.correctAnswer].classList.add('correct');
            showFeedback(false, `Incorrecto. La respuesta correcta es: ${questions[currentQuestionIndex].options[result.correctAnswer]}`);
        }

        // Actualizar puntuación
        scoreDisplay.textContent = `Puntuación: ${score}/${questions.length}`;

        // Mostrar botón siguiente
        nextBtn.classList.remove('hidden');

    } catch (error) {
        console.error('Error:', error);
        showFeedback(false, 'Error al verificar la respuesta');
    }
}

// Mostrar feedback
function showFeedback(isCorrect, message) {
    feedbackDiv.textContent = message;
    feedbackDiv.className = `feedback ${isCorrect ? 'correct' : 'incorrect'}`;
    feedbackDiv.classList.remove('hidden');
}

// Siguiente pregunta
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

// Mostrar resultados finales
function showResults() {
    quizContent.classList.add('hidden');
    resultsDiv.classList.remove('hidden');

    const percentage = (score / questions.length) * 100;
    finalScoreSpan.textContent = `${score}/${questions.length}`;

    if (percentage === 100) {
        scoreMessage.textContent = '¡Perfecto! Eres un experto en Golang 🎉';
    } else if (percentage >= 70) {
        scoreMessage.textContent = '¡Muy bien! Tienes buenos conocimientos de Golang 👏';
    } else if (percentage >= 50) {
        scoreMessage.textContent = 'Bien, pero puedes mejorar. ¡Sigue estudiando! 📚';
    } else {
        scoreMessage.textContent = 'Necesitas repasar más. ¡No te rindas! 💪';
    }
}

// Mostrar/ocultar loading
function showLoading() {
    loadingDiv.classList.remove('hidden');
    quizContent.classList.add('hidden');
    resultsDiv.classList.add('hidden');
}

function hideLoading() {
    loadingDiv.classList.add('hidden');
    quizContent.classList.remove('hidden');
}

// Reiniciar quiz
function restartQuiz() {
    resultsDiv.classList.add('hidden');
    initQuiz();
}

// Event listeners
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

// Iniciar el quiz al cargar la página
initQuiz();
