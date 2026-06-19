const cells = document.querySelectorAll("[data-cell]");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

function checkWinner() {

  for (let pattern of winPatterns) {

    const [a,b,c] = pattern;

    if(
      cells[a].textContent &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ){
      statusText.textContent =
        `🎉 Player ${currentPlayer} Wins!`;

      gameActive = false;
      return;
    }
  }

  const draw = [...cells].every(
    cell => cell.textContent !== ""
  );

  if(draw){
    statusText.textContent = "🤝 It's a Draw!";
    gameActive = false;
  }
}

cells.forEach(cell => {

  cell.addEventListener("click", () => {

    if(
      cell.textContent !== "" ||
      !gameActive
    ){
      return;
    }

    cell.textContent = currentPlayer;
    cell.classList.add(
      currentPlayer.toLowerCase()
    );

    checkWinner();

    if(gameActive){
      currentPlayer =
        currentPlayer === "X"
          ? "O"
          : "X";

      statusText.textContent =
        `Player ${currentPlayer}'s Turn`;
    }
  });
});

restartBtn.addEventListener("click", () => {

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("x","o");
  });

  currentPlayer = "X";
  gameActive = true;

  statusText.textContent =
    "Player X's Turn";
});