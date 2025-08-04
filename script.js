const questions = [
  {
    question: "Which of the following is a database management system?",
    options: ["JavaScript", "MySQL", "Node.js", "React"],
    answer: "MySQL"
  },
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    question: "What does HTML stand for?",
    options: ["Hyper Trainer Marking Language", "HyperText Markup Language", "HighText Machine Language", "None"],
    answer: "HyperText Markup Language"
  },
  {
    question: "Which is used to style web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: "CSS"
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Mozilla", "Netscape", "Google", "Microsoft"],
    answer: "Netscape"
  }
];

let currentQuestion = 0;
let score = 0;
let attempted = 0;
let timer;
let timeLeft = 60;

function showInstructions() {
  document.getElementById("home").style.display = "none";
  document.getElementById("instruction").style.display = "block";
}

function startQuiz() {
  document.getElementById("instruction").style.display = "none";
  document.getElementById("quiz").style.display = "block";
  showQuestion();
  startTimer();
}

function showQuestion() {
  const question = questions[currentQuestion];
  document.getElementById("question").textContent = question.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  question.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => selectOption(option);
    optionsDiv.appendChild(btn);
  });
}

function selectOption(selected) {
  attempted++;
  const correct = questions[currentQuestion].answer;
  if (selected === correct) {
    score++;
  }
  disableOptions();
}

function disableOptions() {
  const buttons = document.getElementById("options").getElementsByTagName("button");
  for (let btn of buttons) {
    btn.disabled = true;
  }
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    endQuiz();
  }
}

function startTimer() {
  document.getElementById("timer").textContent = `Time Left: ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = `Time Left: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      endQuiz();
    }
  }, 1000);
}

function endQuiz() {
  clearInterval(timer);
  document.getElementById("quiz").style.display = "none";
  document.getElementById("result").style.display = "block";

  document.getElementById("totalQuestions").textContent = questions.length;
  document.getElementById("attempted").textContent = attempted;
  document.getElementById("correct").textContent = score;
  document.getElementById("wrong").textContent = attempted - score;
  document.getElementById("percentage").textContent = ((score / questions.length) * 100).toFixed(2);
  document.getElementById("score").textContent = score;
}

function tryAgain() {
  currentQuestion = 0;
  score = 0;
  attempted = 0;
  timeLeft = 60;
  document.getElementById("result").style.display = "none";
  document.getElementById("quiz").style.display = "block";
  showQuestion();
  startTimer();
}

function goHome() {
  location.reload();
}
