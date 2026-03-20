const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');
const modeSelect = document.getElementById('mode');

const WIN_PATTERNS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

let board;
let currentPlayer;
let isGameOver;

function startGame() {
  board = Array(9).fill('');
  currentPlayer = 'X';
  isGameOver = false;

  cells.forEach((cell) => {
    cell.textContent = '';
    cell.disabled = false;
  });

  updateStatus();
}

function handleCellClick(event) {
  const index = Number(event.target.dataset.index);

  if (isGameOver || board[index] !== '') {
    return;
  }

  makeMove(index, currentPlayer);

  if (isGameOver) {
    return;
  }

  if (modeSelect.value === 'ai' && currentPlayer === 'O') {
    setTimeout(computerMove, 250);
  }
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;

  if (checkWinner(player)) {
    statusText.textContent = `Player ${player} wins!`;
    endGame();
    return;
  }

  if (board.every((value) => value !== '')) {
    statusText.textContent = "It's a draw!";
    endGame();
    return;
  }

  currentPlayer = player === 'X' ? 'O' : 'X';
  updateStatus();
}

function computerMove() {
  if (isGameOver) {
    return;
  }

  const emptyIndices = board
    .map((value, index) => (value === '' ? index : -1))
    .filter((index) => index !== -1);

  if (emptyIndices.length === 0) {
    return;
  }

  const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  makeMove(randomIndex, 'O');
}

function checkWinner(player) {
  return WIN_PATTERNS.some((pattern) => {
    return pattern.every((index) => board[index] === player);
  });
}

function endGame() {
  isGameOver = true;
  cells.forEach((cell) => {
    cell.disabled = true;
  });
}

function updateStatus() {
  if (modeSelect.value === 'ai') {
    statusText.textContent = currentPlayer === 'X' ? 'Your turn (X)' : "Computer's turn (O)";
    return;
  }

  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

cells.forEach((cell) => {
  cell.addEventListener('click', handleCellClick);
});

resetBtn.addEventListener('click', startGame);
modeSelect.addEventListener('change', startGame);

startGame();
