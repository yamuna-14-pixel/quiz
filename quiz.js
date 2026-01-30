const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "None of these"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        answer: 2
    },
    {
        question: "Which is used for web scripting?",
        options: ["PHP", "Python", "JavaScript", "All"],
        answer: 3
    },

    /* -------- NEW QUESTIONS -------- */

    {
        question: "Which CSS property is used to change text color?",
        options: ["font-color", "text-color", "color", "background-color"],
        answer: 2
    },
    {
        question: "Which JavaScript keyword is used to declare a variable?",
        options: ["var", "let", "const", "All of the above"],
        answer: 3
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["<!-- -->", "#", "//", "**"],
        answer: 2
    },
    {
        question: "PHP files have which extension?",
        options: [".html", ".css", ".js", ".php"],
        answer: 3
    },
    {
        question: "Which PHP function is used to connect to MySQL?",
        options: ["mysql_connect()", "mysqli_connect()", "db_connect()", "connect_db()"],
        answer: 1
    },
    {
        question: "Which keyword is used to define a function in Python?",
        options: ["function", "define", "def", "fun"],
        answer: 2
    },
    {
        question: "Which Python data type is used to store multiple values?",
        options: ["int", "string", "list", "float"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 10;
let timer;

const questionBox = document.getElementById("question-box");
const optionsBox = document.getElementById("options-box");
const nextBtn = document.getElementById("nextBtn");
const resultBox = document.getElementById("result");
const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeText.innerText = timeLeft;

        if (timeLeft === 0) {
            nextQuestion();
        }
    }, 1000);
}

function loadQuestion() {
    clearInterval(timer);
    timeLeft = 30;
    timeText.innerText = timeLeft;
    startTimer();

    let q = questions[currentQuestion];
    questionBox.innerText = q.question;
    optionsBox.innerHTML = "";

    q.options.forEach((opt, index) => {
        optionsBox.innerHTML += `
            <label>
                <input type="radio" name="option" value="${index}">
                ${opt}
            </label>
        `;
    });
}

function nextQuestion() {
    let selected = document.querySelector('input[name="option"]:checked');

    // 🔒 Mandatory selection
    if (selected) {
        alert("Please select an answer before moving to the next question!");
        return; // stop here
    }

    clearInterval(timer);

    if (parseInt(selected.value) === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}
function showResult() {
    document.querySelector(".quiz-container").style.display = "none";
    resultBox.style.display = "block";

    scoreText.innerText = `Your Score: ${score} / ${questions.length}`;

    let history = JSON.parse(localStorage.getItem("quizHistory")) || [];
    history.push({ score, date: new Date().toLocaleString() });
    localStorage.setItem("quizHistory", JSON.stringify(history));
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    document.querySelector(".quiz-container").style.display = "block";
    resultBox.style.display = "none";
    loadQuestion();
}

nextBtn.addEventListener("click", nextQuestion);
loadQuestion();