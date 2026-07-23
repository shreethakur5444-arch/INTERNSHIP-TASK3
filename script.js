/* ===========================
   script.js — Task 3
   Advanced Styling & JavaScript
   =========================== */


// ─────────────────────────────
// HAMBURGER MENU (Responsive)
// ─────────────────────────────

function toggleNav() {
  const nav = document.getElementById("nav-links");
  nav.classList.toggle("open");
}

// Close nav when a link is clicked
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll(".nav-links a");
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      document.getElementById("nav-links").classList.remove("open");
    });
  });
});


// ─────────────────────────────
// STEP 1: SCREEN SIZE INDICATOR
// Shows current breakpoint label
// ─────────────────────────────

function updateScreenLabel() {
  const label = document.getElementById("screen-label");
  if (!label) return;
  const width = window.innerWidth;

  if (width <= 480) {
    label.textContent = "Mobile (≤ 480px)";
    label.style.color = "#e67e22";
  } else if (width <= 768) {
    label.textContent = "Tablet (≤ 768px)";
    label.style.color = "#27ae60";
  } else {
    label.textContent = "Desktop (> 768px)";
    label.style.color = "#1a56a0";
  }
}

window.addEventListener("resize", updateScreenLabel);
window.addEventListener("DOMContentLoaded", updateScreenLabel);


// ─────────────────────────────
// STEP 2: INTERACTIVE QUIZ
// ─────────────────────────────

const quizData = [
  {
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "HighText Machine Language",
      "HyperText and Links Markup Language",
      "Hyperlinks and Text Markup Language"
    ],
    answer: 0
  },
  {
    question: "Which CSS property is used to change the text color of an element?",
    options: ["font-color", "text-color", "color", "background-color"],
    answer: 2
  },
  {
    question: "Which JavaScript method is used to select an element by its ID?",
    options: [
      "document.getElement()",
      "document.getElementById()",
      "document.querySelector('#id')",
      "Both B and C"
    ],
    answer: 3
  },
  {
    question: "Which CSS property makes a layout use Flexbox?",
    options: [
      "display: block",
      "display: flex",
      "display: grid",
      "float: left"
    ],
    answer: 1
  },
  {
    question: "What is the correct way to write a comment in JavaScript?",
    options: [
      "<!-- This is a comment -->",
      "# This is a comment",
      "/* This is a comment */",
      "// This is a comment"
    ],
    answer: 3
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

// Load a question into the DOM
function loadQuestion() {
  answered = false;

  const data = quizData[currentQuestion];
  const total = quizData.length;

  // Update progress bar
  const fill = document.getElementById("progress-fill");
  fill.style.width = ((currentQuestion / total) * 100) + "%";

  // Update counter and score
  document.getElementById("question-counter").textContent =
    "Question " + (currentQuestion + 1) + " of " + total;
  document.getElementById("quiz-score-display").textContent =
    "Score: " + score;

  // Set question text
  document.getElementById("quiz-question").textContent = data.question;

  // Clear feedback and hide Next button
  document.getElementById("quiz-feedback").textContent = "";
  document.getElementById("quiz-feedback").className = "quiz-feedback";
  document.getElementById("next-btn").style.display = "none";

  // Build option buttons
  const optionsDiv = document.getElementById("quiz-options");
  optionsDiv.innerHTML = "";

  data.options.forEach(function (optionText, index) {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = optionText;
    btn.id = "option-" + index;
    btn.addEventListener("click", function () {
      selectAnswer(index);
    });
    optionsDiv.appendChild(btn);
  });

  // Show quiz box, hide result
  document.getElementById("quiz-box").style.display = "block";
  document.getElementById("quiz-result").style.display = "none";
}

// Handle answer selection
function selectAnswer(selectedIndex) {
  if (answered) return; // prevent double click
  answered = true;

  const correctIndex = quizData[currentQuestion].answer;
  const feedback = document.getElementById("quiz-feedback");

  // Disable all buttons
  const buttons = document.querySelectorAll(".option-btn");
  buttons.forEach(function (btn) {
    btn.disabled = true;
  });

  // Highlight correct and wrong
  document.getElementById("option-" + correctIndex).classList.add("correct");

  if (selectedIndex === correctIndex) {
    score++;
    feedback.textContent = "✅ Correct!";
    feedback.className = "quiz-feedback feedback-correct";
    document.getElementById("quiz-score-display").textContent = "Score: " + score;
  } else {
    document.getElementById("option-" + selectedIndex).classList.add("wrong");
    feedback.textContent = "❌ Wrong! The correct answer is highlighted in green.";
    feedback.className = "quiz-feedback feedback-wrong";
  }

  // Show Next button (or Finish on last question)
  const nextBtn = document.getElementById("next-btn");
  nextBtn.style.display = "inline-block";
  if (currentQuestion === quizData.length - 1) {
    nextBtn.textContent = "See Results";
  } else {
    nextBtn.textContent = "Next Question →";
  }
}

// Move to next question or show result
function nextQuestion() {
  currentQuestion++;

  if (currentQuestion >= quizData.length) {
    showResult();
  } else {
    loadQuestion();
  }
}

// Show final result
function showResult() {
  document.getElementById("quiz-box").style.display = "none";
  document.getElementById("next-btn").style.display = "none";

  const total = quizData.length;
  const percent = Math.round((score / total) * 100);

  // Update progress to 100%
  document.getElementById("progress-fill").style.width = "100%";
  document.getElementById("question-counter").textContent = "Quiz Complete!";
  document.getElementById("quiz-score-display").textContent = "Score: " + score + "/" + total;

  const resultDiv = document.getElementById("quiz-result");
  const icon = document.getElementById("result-icon");
  const title = document.getElementById("result-title");
  const text = document.getElementById("result-text");

  if (percent === 100) {
    icon.textContent = "🏆";
    title.textContent = "Perfect Score!";
  } else if (percent >= 60) {
    icon.textContent = "🎉";
    title.textContent = "Good Job!";
  } else {
    icon.textContent = "📚";
    title.textContent = "Keep Practicing!";
  }

  text.textContent =
    "You got " + score + " out of " + total + " correct (" + percent + "%).";

  resultDiv.style.display = "block";
}

// Restart the quiz
function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  answered = false;
  loadQuestion();
}

// Initialize quiz on page load
document.addEventListener("DOMContentLoaded", function () {
  loadQuestion();
});


// ─────────────────────────────
// STEP 3: FETCH FROM API
// Uses JokeAPI (public, free)
// ─────────────────────────────

function fetchJoke() {
  const jokeText = document.getElementById("joke-text");
  const jokeDelivery = document.getElementById("joke-delivery");
  const jokeCard = document.getElementById("joke-card");
  const statusDiv = document.getElementById("api-status");
  const fetchBtn = document.getElementById("fetch-btn");

  // Loading state
  jokeCard.classList.add("loading");
  jokeText.textContent = "Fetching a joke… please wait.";
  jokeDelivery.style.display = "none";
  jokeDelivery.textContent = "";
  statusDiv.style.display = "none";
  fetchBtn.disabled = true;
  fetchBtn.textContent = "Loading…";

  // Fetch from JokeAPI
  fetch("https://v2.jokeapi.dev/joke/Programming,Misc?safe-mode")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Network response was not ok. Status: " + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      jokeCard.classList.remove("loading");

      if (data.type === "single") {
        // Single-line joke
        jokeText.textContent = data.joke;
        jokeDelivery.style.display = "none";
      } else {
        // Two-part joke (setup + delivery)
        jokeText.textContent = data.setup;
        jokeDelivery.textContent = "👉 " + data.delivery;
        jokeDelivery.style.display = "block";
      }

      // Show success status
      statusDiv.className = "api-status success";
      statusDiv.textContent = "✅ Joke fetched from v2.jokeapi.dev — Category: " + data.category;
      statusDiv.style.display = "block";
    })
    .catch(function (error) {
      jokeCard.classList.remove("loading");

      // Fallback joke if API fails
      jokeText.textContent = "Why do programmers prefer dark mode? Because light attracts bugs! 🐛";
      jokeDelivery.style.display = "none";

      statusDiv.className = "api-status error";
      statusDiv.textContent = "⚠️ Could not reach the API. Showing a fallback joke. Error: " + error.message;
      statusDiv.style.display = "block";
    })
    .finally(function () {
      fetchBtn.disabled = false;
      fetchBtn.textContent = "🔄 Fetch a New Joke";
    });
}
