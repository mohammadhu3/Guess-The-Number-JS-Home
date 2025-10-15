// Guess The Number Game 🎯
let secretNumber = Math.floor(Math.random() * 20) + 1;
let attempts = 0;
let bestScore = localStorage.getItem('bestScore') || null;

const guessInput = document.getElementById('guess');
const message = document.getElementById('message');
const checkBtn = document.getElementById('checkBtn');
const resetBtn = document.getElementById('resetBtn');
const attemptsEl = document.getElementById('attempts');
const bestEl = document.getElementById('best');

if (bestScore) bestEl.textContent = bestScore;

checkBtn.addEventListener('click', checkGuess);
resetBtn.addEventListener('click', resetGame);

function checkGuess() {
  const guess = Number(guessInput.value);
  if (!guess || guess < 1 || guess > 20) {
    message.textContent = 'Please enter a number between 1 and 20.';
    return;
  }

  attempts++;
  attemptsEl.textContent = attempts;

  if (guess === secretNumber) {
    message.textContent = `Correct! The number was ${secretNumber}.`;
    message.style.color = '#22c55e';

    if (!bestScore || attempts < bestScore) {
      bestScore = attempts;
      localStorage.setItem('bestScore', bestScore);
      bestEl.textContent = bestScore;
    }

    checkBtn.disabled = true;
  } else if (guess > secretNumber) {
    message.textContent = 'Too high! Try again.';
    message.style.color = '#facc15';
  } else {
    message.textContent = 'Too low! Try again.';
    message.style.color = '#facc15';
  }
}

function resetGame() {
  secretNumber = Math.floor(Math.random() * 20) + 1;
  attempts = 0;
  attemptsEl.textContent = 0;
  message.textContent = 'New game! Take a guess.';
  message.style.color = '#f8fafc';
  guessInput.value = '';
  checkBtn.disabled = false;
}
