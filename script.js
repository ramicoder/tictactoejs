//Board
let grid = new Array(9).fill("");
let moves = 0;
function move(i) {
  if (isXTurn) {
    grid[i] = "X";
  } else {
    grid[i] = "O";
  }
  switchTurn();
  moves++;
}

//player
function switchTurn() {
  isXTurn = !isXTurn;
}
let isXTurn = true;


//Game Flow
let XScore = 0;
let OScore = 0;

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

function play() {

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
    } else {
      XScore++;
    }
  } 
}

function game() {
  for (let i = 0; i < 3; i++) {
    play();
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

function resetRound() {
  grid.fill("");
  isXTurn = true;
  moves = 0;
}

function resetScores() {
  XScore = 0;
  OScore = 0;
}
