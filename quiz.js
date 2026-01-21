// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#scoreContainer");
const dom_start = document.querySelector("#start");
const dom_home = document.querySelector("#home");
const dom_play = document.querySelector("#play");

dom_start.addEventListener("click", onStart);

// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "D",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display = "none";
}

function show(element) {
  // TODO
  element.style.display = "flex";
}

function onStart() {
  // Render the current question
  // Display the quiz view,
  runningQuestionIndex = 0;
  score = 0;

  hide(dom_start);
  show(dom_quiz);
  hide(dom_score);

  renderQuestion();
}

function renderQuestion() {
  // Render the current question on the quiz view
  let q = questions[runningQuestionIndex];

  dom_question.innerHTML = q.title;
  dom_choiceA.innerHTML = q.choiceA;
  dom_choiceB.innerHTML = q.choiceB;
  dom_choiceC.innerHTML = q.choiceC;
  dom_choiceD.innerHTML = q.choiceD;
}

function onPlayerSubmit(answer) {
  // Update the score, display the next question or the score view
  if (answer === questions[runningQuestionIndex].correct) {
    score++;
  }

  runningQuestionIndex++;
  if (runningQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    hide(dom_quiz);
    show(dom_score);
    renderScore();
  }
}

function renderScore() {
  // calculate the amount of question percent answered by the user
  let scorePercent = (score / questions.length) * 100; 
  // choose the image based on the scorePerCent
  if (scorePercent < 20) {
    emoji = "😞";
    text = "You can do better!";
  }
  else if (scorePercent < 40) {
    emoji = "😐";
    text = "Keep trying!";
  }
  else if (scorePercent < 60) {
    emoji = "🙂";
    text = "Not bad!";
  }
  else if (scorePercent < 80) {
    emoji = "😊";
    text = "Good job!";
  }
  else if (scorePercent >= 80) {
    emoji = "😎";
    text = "Niceeee!";
  }
  dom_score.innerHTML = `<center><h2>${emoji} <br> ${text} <br> Your Score: ${scorePercent}</h2></center>`;
}

// FUNCTIONS ---------------------------------------------------------
dom_play.addEventListener("click", () => {
  show(dom_start);
  hide(dom_home);
  hide(dom_quiz);
  hide(dom_score);
});

show(dom_home);
hide(dom_start);
hide(dom_quiz);
hide(dom_score);

