
const game = (() => {

  let XScore = 0;
  let OScore = 0;
  let isXTurn = true;
  const grid = new Array(9).fill("");
  let moves = 0;

  function switchTurn() {
  isXTurn = !isXTurn;
  }

  const move = (i) => {
    if (isXTurn) {
      grid[i] = "X";
    } else {
      grid[i] = "O";
    }
    switchTurn();
    moves++;
  }

  function checkWin() {
    if (grid[0] && grid[0] === grid[1] && grid[0] === grid[2]) return true;
    if (grid[0] && grid[0] === grid[3] && grid[0] === grid[6]) return true;
    if (grid[0] && grid[0] === grid[4] && grid[0] === grid[8]) return true;

    if (grid[1] && grid[1] === grid[4] && grid[1] === grid[7]) return true;
    if (grid[2] && grid[2] === grid[4] && grid[2] === grid[6]) return true;
    if (grid[2] && grid[2] === grid[5] && grid[2] === grid[8]) return true;

    if (grid[3] && grid[3] === grid[4] && grid[3] === grid[5]) return true;
    if (grid[6] && grid[6] === grid[7] && grid[6] === grid[8]) return true;

    return false;
  }

  function resetRound() {
    grid.fill("");
    isXTurn = true;
    moves = 0;
  }

  function playRound() {

    resetRound();
    while (moves < 9) {
      let index = Number(prompt("Where to place your mark?"));
      if (index < 0 || index > 8) {
        alert("Invalid input");
      } else if (grid[index] !== "") {
        alert("Marked spot");
      } else {
        move(index);
      }
      if (checkWin()) {
        break;
      }
    }
    if (checkWin()) {
      if (isXTurn) {
        OScore++;
        console.log("O wins the round!");
      } else {
        XScore++;
        console.log("X wins the round!");
      }
    }
  }

  function resetScores() {
    XScore = 0;
    OScore = 0;
  }

  const play = () => {
    for (let i = 0; i < 3; i++) {
      playRound();
    }
    if (XScore > OScore) {
      console.log("X wins!");
    } else if (XScore < OScore) {
      console.log("O wins!");
    } else {
      console.log("Draw!")
    }
    resetScores();
  }

  return { play };
})();

const domLoader = (() => {
  const grid = document.querySelector(".square-grid")
  for (let i = 0; i < 9; i++) {
    const square = document.createElement("button");
    grid.appendChild(square);
  }
})(); 



