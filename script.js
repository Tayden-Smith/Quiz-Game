// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Quiz questions
const quizQuestions = [
  {
    question: "Who is the best swimmer ever?",
    answers: [
      { text: "Javier", correct: false },
      { text: "Oryan", correct: false },
      { text: "Tayden", correct: true },
      { text: "Jhon", correct: false },
    ],
  },
  {
    question: "Who has a 20 pack?",
    answers: [
      { text: "Joseph", correct: false },
      { text: "Tayden", correct: true },
      { text: "Lewis", correct: false },
      { text: "Charlie", correct: false },
    ],
  },
  {
    question: "Who benches 270?",
    answers: [
      { text: "Levi", correct: false },
      { text: "Alan", correct: false },
      { text: "Lucas", correct: false },
      { text: "Tayden", correct: true },
    ],
  },
  {
    question: "Who is 2nd in the state?",
    answers: [
      { text: "Ralph", correct: false },
      { text: "Reece", correct: false },
      { text: "Tayden", correct: true },
      { text: "Will", correct: false },
    ],
  },
  {
    question: "Who built this website in under an hour?",
    answers: [
      { text: "Kratos", correct: false },
      { text: "Jio", correct: false },
      { text: "Tayden", correct: true },
      { text: "Spartacus", correct: false },
    ],
  },
];

// Quiz state variables
let currentQuestionIndex = 0;
let score = 0;
const totalQuestions = quizQuestions.length;

/**
 * 🚀 Initializes and starts the quiz.
 */
function startQuiz() {
  // Reset state
  currentQuestionIndex = 0;
  score = 0;

  // Update total questions display
  totalQuestionsSpan.textContent = totalQuestions;
  maxScoreSpan.textContent = totalQuestions;

  // Show quiz screen, hide start/result screens
  startScreen.style.display = "none";
  quizScreen.style.display = "block";
  resultScreen.style.display = "none";

  // Display the first question
  showQuestion();
}

/**
 * ❓ Displays the current question and its answers.
 */
function showQuestion() {
  // Clear previous answers
  answersContainer.innerHTML = "";

  // Get current question object
  const currentQuestion = quizQuestions[currentQuestionIndex];

  // Update question text and progress display
  questionText.textContent = currentQuestion.question;
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  scoreSpan.textContent = score;

  // Update progress bar
  const progressPercentage = ((currentQuestionIndex) / totalQuestions) * 100;
  progressBar.style.width = `${progressPercentage}%`;

  // Create answer buttons
  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // Add click listener with a check for correctness
    button.addEventListener("click", () => selectAnswer(answer.correct));
    answersContainer.appendChild(button);
  });
}

/**
 * ✅ Handles the user selecting an answer.
 * @param {boolean} isCorrect - True if the selected answer is correct.
 */
function selectAnswer(isCorrect) {
  // Disable all answer buttons after selection
  Array.from(answersContainer.children).forEach(button => {
    button.disabled = true;
    button.style.pointerEvents = "none"; // Additional lock

    // Visually indicate correct/incorrect answer
    const currentAnswer = quizQuestions[currentQuestionIndex].answers.find(a => a.text === button.textContent);
    if (currentAnswer.correct) {
        button.style.backgroundColor = "lightgreen";
    } else if (isCorrect === false && button.textContent === event.target.textContent) {
        button.style.backgroundColor = "lightcoral";
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score; // Update real-time score
  }

  // Move to the next question after a short delay
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < totalQuestions) {
      showQuestion();
    } else {
      showResult();
    }
  }, 1000); // 1 second delay
}

/**
 * 🏆 Displays the final result screen.
 */
function showResult() {
  // Final update of progress bar
  progressBar.style.width = "100%";

  // Show result screen, hide quiz/start screens
  quizScreen.style.display = "none";
  resultScreen.style.display = "block";
  startScreen.style.display = "none";

  // Update final score display
  finalScoreSpan.textContent = score;

  // Determine and display the result message
  let message = "";
  if (score === totalQuestions) {
    message = "🤯 Perfect! You know Tayden very well!";
  } else if (score >= totalQuestions / 2) {
    message = "👍 Good job! You know some things about Tayden.";
  } else {
    message = "🧐 You might need to catch up on who Tayden is...";
  }
  resultMessage.textContent = message;
}

// 🕹️ Event Listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", startQuiz);

// Initialize the total questions display on load (optional, but good practice)
document.addEventListener("DOMContentLoaded", () => {
    totalQuestionsSpan.textContent = totalQuestions;
    maxScoreSpan.textContent = totalQuestions;
    // Ensure only the start screen is visible initially
    startScreen.style.display = "block";
    quizScreen.style.display = "none";
    resultScreen.style.display = "none";
});