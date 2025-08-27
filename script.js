const board = document.getElementById("board");
const currentPlayerSpan = document.getElementById("currentPlayer");
const resetBtn = document.getElementById("reset");

let currentPlayer = "X";

// Cria as células do tabuleiro (8x8 = 64)
for (let i = 0; i < 64; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  cell.dataset.index = i;

  // Suporte a toque e clique
  cell.addEventListener("click", handleTouch);
  cell.addEventListener("touchstart", handleTouch);

  board.appendChild(cell);
}

function handleTouch(e) {
  e.preventDefault();

  if (this.textContent !== "") return; // já foi marcada

  this.textContent = currentPlayer;
  this.classList.add(`touched-${currentPlayer}`);

  // Troca jogador
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  currentPlayerSpan.textContent = currentPlayer;
}

// Reiniciar o jogo
resetBtn.addEventListener("click", () => {
  const cells = document.querySelectorAll(".cell");
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("touched-X", "touched-O");
  });
  currentPlayer = "X";
  currentPlayerSpan.textContent = currentPlayer;
});
