let grid = new Array(9).fill("");
let isXTurn = true;

function move(i) {
  if (grid[i] !== "") return;

  grid[i] = isXTurn ? "X" : "O";
  isXTurn = !isXTurn;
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
}

