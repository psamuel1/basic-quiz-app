const questions = [
  {
    question: "Family are related by ____?",
    answers: [
      { text: "water", correct: false },
      { text: "blood", correct: true },
      { text: "energy", correct: false },
      { text: "sex", correct: false },
    ],
  },
  {
    question: "Enemies are always within and ____?",
    answers: [
      { text: "without", correct: true },
      { text: "inside", correct: false },
      { text: "watching", correct: false },
      { text: "mixing", correct: false },
    ],
  },
  {
    question: "YMC is a conference held ____?",
    answers: [
      { text: "weekly", correct: false },
      { text: "daily", correct: false },
      { text: "right", correct: false },
      { text: "yearly", correct: true },
    ],
  },
  {
    question: "The best way to predict the future is to ____?",
    answers: [
      { text: "create it", correct: true },
      { text: "wait for it", correct: false },
      { text: "dream about it", correct: false },
      { text: "ignore it", correct: false },
    ],
  },
  {
    question: "What is the capital of France?",
    answers: [
      { text: "Berlin", correct: false },
      { text: "Madrid", correct: false },
      { text: "Paris", correct: true },
      { text: "Rome", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-btn");
const nextButton = document.getElementById("next-btn");
const messageEl = document.getElementById("message");
const scoreEl = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  scoreEl.textContent = "Score: 0";
  nextButton.innerHTML = "Next";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
    answerButton.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  messageEl.textContent = "";
  while (answerButton.firstChild) {
    answerButton.removeChild(answerButton.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.style.backgroundColor = "green";
    messageEl.textContent = "✅ Correct!";
    score++;
    scoreEl.textContent = "Score: " + score;
  } else {
    selectedBtn.style.backgroundColor = "red";
    messageEl.textContent = "❌ Wrong!";
  }

  Array.from(answerButton.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.style.backgroundColor = "green";
    }
    button.disabled = true;
  });

  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
