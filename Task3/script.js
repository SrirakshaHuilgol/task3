// ========== Quiz ==========
const quizData = [
  {
    question: "Which language is used for web structure?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    answer: "HTML"
  },
  {
    question: "Which language is used for styling websites?",
    options: ["C++", "CSS", "HTML", "SQL"],
    answer: "CSS"
  },
  {
    question: "Which language makes websites interactive?",
    options: ["CSS", "HTML", "JavaScript", "PHP"],
    answer: "JavaScript"
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("question").textContent = quizData[currentQuestion].question;
  let optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";
  quizData[currentQuestion].options.forEach(option => {
    let btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => checkAnswer(option);
    optionsContainer.appendChild(btn);
  });
}

function checkAnswer(selected) {
  if(selected === quizData[currentQuestion].answer) {
    score++;
    alert("✅ Correct!");
  } else {
    alert("❌ Wrong! The correct answer is " + quizData[currentQuestion].answer);
  }
}

function nextQuestion() {
  currentQuestion++;
  if(currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    document.getElementById("quiz").style.display = "none";
    document.getElementById("score").textContent = `Final Score: ${score}/${quizData.length}`;
  }
}

loadQuestion();

// ========== Joke API ==========
async function getJoke() {
  let response = await fetch("https://v2.jokeapi.dev/joke/Any?type=single");
  let data = await response.json();
  document.getElementById("joke").textContent = data.joke;
}

