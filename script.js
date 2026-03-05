const questions = [
    {
        question: "Why do I join SIT?",
        options: ["Placement", "Majboori", "Sasta hai", "Mess food"],
        answer: 1
    },
    {
        question: "Best food to eat near/inside SIT?",
        options: ["Biryani", "Vada Pav", "Canteen food", "Shawarama"],
        answer: 3
    },
    {
        question: "Best club in SIT?",
        options: ["Black Pearl", "AI Brewery", "Decoders", "Koi club deserver nhi karta"],
        answer: 1
    },
    {
        question: "Best fest in SIT?",
        options: ["Halcyon", "Browse", "Technisium", "Ethnic Day"],
        answer: 0
    },
    {
        question: "Best place to visit near SIT?",
        options: ["Siddaganga Mutt", "Amanikere", "Mandaragiri Hills", "Hostel me hi raho"],
        answer: 3
    }
];

let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const currentQSpan = document.getElementById('current-q');
const totalQSpan = document.getElementById('total-q');
const quizBody = document.getElementById('quiz-body');
const resultScreen = document.getElementById('result-screen');
const finalScoreSpan = document.getElementById('final-score');
const feedbackText = document.getElementById('feedback-text');
const restartBtn = document.getElementById('restart-btn');
const progressBar = document.getElementById('progress-bar');
const timeLeftSpan = document.getElementById('time-left');
const TIME_LIMIT = 10;
let timerInterval;

function initQuiz() {
    totalQSpan.innerText = questions.length;
    currentQuestionIndex = 0;
    score = 0;
    quizBody.classList.remove('hidden');
    resultScreen.classList.add('hidden');
    loadQuestion();
}

function loadQuestion() {
    hasAnswered = false;
    nextBtn.classList.add('hidden');
    clearInterval(timerInterval);
    timeLeftSpan.innerText = TIME_LIMIT;
    timeLeftSpan.parentElement.style.color = '#333';

    const q = questions[currentQuestionIndex];
    questionText.innerText = q.question;
    currentQSpan.innerText = currentQuestionIndex + 1;

    const progressPct = (currentQuestionIndex / questions.length) * 100;
    progressBar.style.width = `${progressPct}%`;

    optionsContainer.innerHTML = '';

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.onclick = () => selectOption(index, btn);
        optionsContainer.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    let timeLeft = TIME_LIMIT;
    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftSpan.innerText = timeLeft;

        if (timeLeft <= 3) {
            timeLeftSpan.parentElement.style.color = '#e74c3c';
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeUp();
        }
    }, 1000);
}

function timeUp() {
    if (hasAnswered) return;
    hasAnswered = true;

    const correctIndex = questions[currentQuestionIndex].answer;
    const allOptions = optionsContainer.querySelectorAll('button');

    if (allOptions[correctIndex]) {
        allOptions[correctIndex].classList.add('correct');
    }

    allOptions.forEach(btn => {
        btn.disabled = true;
        btn.style.cursor = 'default';
    });

    nextBtn.classList.remove('hidden');
}

function selectOption(selectedIndex, button) {
    if (hasAnswered) return;
    hasAnswered = true;
    clearInterval(timerInterval);

    const correctIndex = questions[currentQuestionIndex].answer;
    const allOptions = optionsContainer.querySelectorAll('button');

    if (selectedIndex === correctIndex) {
        button.classList.add('correct');
        score++;
    } else {
        button.classList.add('wrong');
        if (allOptions[correctIndex]) {
            allOptions[correctIndex].classList.add('correct');
        }
    }

    allOptions.forEach(btn => {
        btn.disabled = true;
        btn.style.cursor = 'default';
    });

    nextBtn.classList.remove('hidden');
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    clearInterval(timerInterval);
    quizBody.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    progressBar.style.width = '100%';
    finalScoreSpan.innerText = `${score} / ${questions.length}`;

    if (score === questions.length) {
        feedbackText.innerText = "Perfect! Great job.";
    } else if (score >= questions.length / 2) {
        feedbackText.innerText = "Good job! Well played.";
    } else {
        feedbackText.innerText = "Better luck next time.";
    }
}

restartBtn.addEventListener('click', initQuiz);

initQuiz();
