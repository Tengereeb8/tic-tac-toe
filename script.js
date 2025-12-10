let board = ["", "", "", "", "", "", "", "", ""];
const clickSound = new Audio("click.wav");
const gameOverSound = new Audio("game-over.wav");
let currentPlayer = "X";
let gameOver = false;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const boardDiv = document.getElementById("board");
const statusText = document.getElementById("status");

board.forEach((_, index) => {
  const cell = document.createElement("button");
  cell.classList.add("cell");
  cell.addEventListener("click", () => handleClick(index, cell));
  boardDiv.appendChild(cell);
});

function handleClick(i, cell) {
  clickSound.play();
  if (board[i] !== "" || gameOver) return;

  board[i] = currentPlayer;
  cell.textContent = currentPlayer;
  if (currentPlayer === "X") {
    cell.style.color = "blue";
  } else {
    cell.style.color = "red";
  }

  if (checkWin(currentPlayer)) {
    statusText.textContent = currentPlayer + " WINS!";
    gameOver = true;
    gameOverSound.play();
    return;
  }

  if (board.every((c) => c !== "")) {
    statusText.textContent = "DRAW!";
    gameOver = true;
    gameOverSound.play();
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = currentPlayer + "'s turn";
}

function checkWin(player) {
  return winPatterns.some((pattern) =>
    pattern.every((i) => board[i] === player)
  );
}

function restart() {
  board = ["", "", "", "", "", "", "", "", ""];

  currentPlayer = "X";
  gameOver = false;

  statusText.textContent = "X's turn";

  clickSound.play();

  document.querySelectorAll(".cell").forEach((cell) => {
    cell.textContent = "";
  });
}
