// DOM-element
const nameForm = document.getElementById("nameForm");
const playerNameInput = document.getElementById("playerName");
const displayName = document.getElementById("displayName");

const totalScoreEl = document.getElementById('totalScore');
const roundScoreEl = document.getElementById('roundScore');
const roundCountEl = document.getElementById('roundCount');
const diceEl = document.getElementById('dice');
const rollBtn = document.getElementById('rollBtn');
const holdBtn = document.getElementById('holdBtn');
const resetBtn = document.getElementById('resetBtn');
const statusText = document.getElementById('statusText');
const winModal = document.getElementById('winModal');
const winMessage = document.getElementById('winMessage');
const playAgainBtn = document.getElementById('playAgain');

let playerName = "Ingen spelare vald";
let totalScore = 0;
let roundScore = 0;
let roundCount = 0;
let gameOver = false;

// Uppdaterar UI
function updateDisplay() {
  totalScoreEl.textContent = totalScore;
  roundScoreEl.textContent = roundScore;
  roundCountEl.textContent = roundCount;
}

// Spara spelarens namn
nameForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = playerNameInput.value.trim();

  if (name !== "") {
    playerName = name;
    displayName.textContent = `Spelare: ${playerName}`;
  } else {
    playerName = "Namn ej angivet";
    displayName.textContent = `Spelare: ${playerName}`;
  }
});

// Tärningsslag
function rollDice() {
  if (gameOver) return;

  const roll = Math.floor(Math.random() * 6) + 1;
  diceEl.textContent = roll;

  if (roll === 1) {
    roundScore = 0;
    roundCount++;
    statusText.textContent = "Du slog en etta! Omgången slut.";
  } else {
    roundScore += roll;
    statusText.textContent = `Du slog ${roll}.`;
  }

  updateDisplay();
}

// Hålla poängen
function hold() {
  if (gameOver) return;

  totalScore += roundScore;
  roundScore = 0;
  roundCount++;
  statusText.textContent = "Du frös poängen.";

  checkWin();
  updateDisplay();
}

// Kontrollera vinst
function checkWin() {
  if (totalScore >= 100) {
    gameOver = true;
    winMessage.textContent = `${playerName} nådde ${totalScore} poäng på ${roundCount} omgångar!`;
    winModal.hidden = false;
  }
}

// Starta om spelet
function resetGame() {
  totalScore = 0;
  roundScore = 0;
  roundCount = 0;
  gameOver = false;

  diceEl.textContent = "–";
  statusText.textContent = "Spelet återställt. Lycka till!";
  winModal.hidden = true;

  updateDisplay();
}

// Event listeners
rollBtn.addEventListener('click', rollDice);
holdBtn.addEventListener('click', hold);
resetBtn.addEventListener('click', resetGame);
playAgainBtn.addEventListener('click', resetGame);

// Initial setup
updateDisplay();
