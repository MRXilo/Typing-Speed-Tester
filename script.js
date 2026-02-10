const quotes = [
  "Practice makes perfect.",
  "JavaScript is the language of the web.",
  "Typing fast is a useful skill.",
  "Frontend development is fun and creative.",
  "Consistency beats talent every time."
];

const quoteEl = document.getElementById("quote");
const inputEl = document.getElementById("input");
const startBtn = document.getElementById("startBtn");

const timeEl = document.getElementById("time");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");

let time = 60;
let timer;
let quote = "";

function getRandomQuote() {
  quote = quotes[Math.floor(Math.random() * quotes.length)];
  quoteEl.innerHTML = "";

  quote.split("").forEach(char => {
    const span = document.createElement("span");
    span.innerText = char;
    quoteEl.appendChild(span);
  });
}

function startTest() {
  time = 60;
  inputEl.value = "";
  inputEl.disabled = false;
  inputEl.focus();
  startBtn.disabled = true;
  timeEl.innerText = time;
  wpmEl.innerText = 0;
  accuracyEl.innerText = "100%";

  getRandomQuote();

  timer = setInterval(() => {
    time--;
    timeEl.innerText = time;

    if (time === 0) {
      clearInterval(timer);
      inputEl.disabled = true;
      startBtn.disabled = false;
    }
  }, 1000);
}

inputEl.addEventListener("input", () => {
  const input = inputEl.value.split("");
  const quoteSpans = quoteEl.querySelectorAll("span");

  let correct = 0;

  quoteSpans.forEach((span, index) => {
    if (input[index] == null) {
      span.classList.remove("correct", "incorrect");
    } else if (input[index] === span.innerText) {
      span.classList.add("correct");
      span.classList.remove("incorrect");
      correct++;
    } else {
      span.classList.add("incorrect");
      span.classList.remove("correct");
    }
  });

  const wordsTyped = inputEl.value.trim().split(" ").length;
  const minutes = (60 - time) / 60;
  const wpm = minutes > 0 ? Math.round(wordsTyped / minutes) : 0;

  const accuracy = Math.round((correct / quote.length) * 100);

  wpmEl.innerText = wpm;
  accuracyEl.innerText = `${accuracy}%`;
});

startBtn.addEventListener("click", startTest);
