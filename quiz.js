document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    let quizType = urlParams.get('type');

    // Alias mapping
    const aliases = {
        'web': 'css'
    };
    if (aliases[quizType]) quizType = aliases[quizType];

    // Human-readable titles
    const quizTitles = {
        'python': 'Python',
        'cpp': 'C++',
        'js': 'JavaScript',
        'php': 'PHP',
        'css': 'CSS'
    };

    // If no type provided or the requested type is not present, fall back to first available quiz
    if (!quizType || !quizData[quizType]) {
        const keys = Object.keys(quizData);
        quizType = keys.length ? keys[0] : null;
    }

    const questions = quizData[quizType];
    let currentQuestionIndex = 0;
    let score = 0;
    let selectedOption = null;
    let timerInterval;
    let timeLeft = 30; // 30 seconds per question

    const quizTitle = document.getElementById('quiz-title');
    const progressBar = document.getElementById('progress-bar');
    const questionCountText = document.getElementById('question-count');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const nextBtn = document.getElementById('next-btn');
    const quizContainer = document.getElementById('quiz-container');
    const resultScreen = document.getElementById('result-screen');
    const finalScoreText = document.getElementById('final-score');
    const retryBtn = document.getElementById('retry-btn');

    // Add Timer Element to quiz-header
    const quizHeader = document.querySelector('.quiz-header');
    const timerDisplay = document.createElement('div');
    timerDisplay.className = 'quiz-timer';
    timerDisplay.innerHTML = `<i class="fas fa-clock"></i> Vaqt: <span id="timer-sec">30</span>s`;
    quizHeader.appendChild(timerDisplay);

    function startTimer() {
        clearInterval(timerInterval);
        timeLeft = 30;
        document.getElementById('timer-sec').innerText = timeLeft;

        timerInterval = setInterval(() => {
            timeLeft--;
            document.getElementById('timer-sec').innerText = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                autoSelectWrong();
            }
        }, 1000);
    }

    function autoSelectWrong() {
        const buttons = optionsContainer.querySelectorAll('.option-btn');
        const correctIndex = questions[currentQuestionIndex].correct;
        buttons[correctIndex].classList.add('correct');

        // Disable all buttons
        buttons.forEach(btn => btn.style.pointerEvents = 'none');
        nextBtn.disabled = false;
    }

    function initQuiz() {
        quizTitle.innerText = `${quizTitles[quizType] || quizType.toUpperCase()} Testi`;
        showQuestion();
    }

    function showQuestion() {
        const question = questions[currentQuestionIndex];
        questionText.innerText = question.question;

        questionCountText.innerText = `Savol: ${currentQuestionIndex + 1}/${questions.length}`;
        progressBar.style.width = `${((currentQuestionIndex) / questions.length) * 100}%`;

        optionsContainer.innerHTML = '';
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.innerText = option;
            button.onclick = () => selectOption(index, button);
            optionsContainer.appendChild(button);
        });

        nextBtn.disabled = true;
        selectedOption = null;
        startTimer();
    }

    function selectOption(index, button) {
        if (selectedOption !== null) return; // Prevent double clicking

        clearInterval(timerInterval);
        selectedOption = index;
        const correctIndex = questions[currentQuestionIndex].correct;
        const buttons = optionsContainer.querySelectorAll('.option-btn');

        if (index === correctIndex) {
            button.classList.add('correct');
            score++;
        } else {
            button.classList.add('wrong');
            buttons[correctIndex].classList.add('correct'); // Show correct one
        }

        // Disable all buttons
        buttons.forEach(btn => btn.style.pointerEvents = 'none');
        nextBtn.disabled = false;
    }

    nextBtn.onclick = () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResults();
        }
    };

    function showResults() {
        clearInterval(timerInterval);
        quizContainer.style.display = 'none';
        resultScreen.style.display = 'block';
        progressBar.style.width = '100%';
        finalScoreText.innerText = `Siz ${questions.length} ta savoldan ${score} tasiga to'g'ri javob berdingiz.`;

        saveResultToProfile();
    }

    function saveResultToProfile() {
        const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
        const key = user.email ? ('quizResults_' + user.email) : 'quizResults';
        const results = JSON.parse(localStorage.getItem(key) || '[]');
        const newResult = {
            type: quizType,
            score: score,
            total: questions.length,
            date: new Date().toLocaleDateString()
        };
        results.unshift(newResult);
        localStorage.setItem(key, JSON.stringify(results.slice(0, 10))); // Max 10 recent results
    }

    retryBtn.onclick = () => {
        currentQuestionIndex = 0;
        score = 0;
        quizContainer.style.display = 'block';
        resultScreen.style.display = 'none';
        initQuiz();
    };

    if (questions) {
        initQuiz();
    } else {
        quizContainer.innerHTML = '<h2>Kechirasiz, bu yo\'nalish bo\'yicha test hali mavjud emas.</h2>';
    }
});
