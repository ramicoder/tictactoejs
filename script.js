const game = (() => {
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

    moves++;
    switchTurn();
    return grid[i];
  }

  function checkWin() {
    if ((grid[0] && grid[0] === grid[1] && grid[0] === grid[2]) ||
      (grid[0] && grid[0] === grid[3] && grid[0] === grid[6]) ||
      (grid[0] && grid[0] === grid[4] && grid[0] === grid[8])) {
      return grid[0];
    }

    if (grid[1] && grid[1] === grid[4] && grid[1] === grid[7]) {
      return grid[1];
    }
    if ((grid[2] && grid[2] === grid[4] && grid[2] === grid[6]) ||
      (grid[2] && grid[2] === grid[5] && grid[2] === grid[8])) {
      return grid[2];
    }

    if (grid[3] && grid[3] === grid[4] && grid[3] === grid[5]) {
      return grid[3];
    }
    if (grid[6] && grid[6] === grid[7] && grid[6] === grid[8]) {
      return grid[6];
    }

    return false;
  }

  function checkdraw() {
    if (moves === 9 && !checkWin()) {
      return true;
    } return false;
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

  const getChar = () => {
    if (isXTurn) return "X";
    return "O";
  }

  return { play, getChar, switchTurn, move, resetRound, checkWin, checkdraw };
})();

const domLoader = (() => {
  const playBtn = document.querySelector(".play-btn");
  const grid = document.querySelector(".square-grid");
  const buttons = document.querySelector(".buttons");
  const msg = document.createElement("p");
  msg.classList.add("message");
  const container = document.querySelector(".container");
  container.appendChild(msg);
  
  const squares = [];
  const input1st = document.getElementById("player1");
  const input2nd = document.getElementById("player2");
  let first;
  let second;
  
  function createPlayer(theName, letter) {
    const name = theName;
    const turn = letter;

    const getName = () => name;
    const getTurn = () => turn;

    return { getName, getTurn };
  }

  function createBoard() {
    for (let i = 0; i < 9; i++) {
      const square = document.createElement("button");
      grid.appendChild(square);
      square.id = i;
      squares.push(square);
      square.style.fontSize = "70px";
      square.addEventListener("click", () => {
        square.textContent = game.move(square.id);
        const result = game.checkWin();
        square.disabled = true;
        playBtn.disabled = true;

        if (result == "X") {
          disableSquares();
          msg.textContent = `${first.getName()} wins!`; 
            playBtn.textContent = "Play Again?";
            playBtn.disabled = false;
        } else if (result == "O") {
          disableSquares();
          msg.textContent = `${second.getName()} wins!`;           
            playBtn.textContent = "Play Again?";
            playBtn.disabled = false;            
        }
        if (game.checkdraw()) {
          disableSquares();
          msg.textContent = "Draw!";            
            playBtn.textContent = "Play Again?";
            playBtn.disabled = false;           
        }
      });
    }
    disableSquares();
  }

  createBoard();
  const startGame = () => {
    if (!((/^[a-zA-Z]+$/.test(input1st.value)) && (/^[a-zA-Z]+$/.test(input2nd.value)))) {
      alert("Fields cannot be empty and must only contain letters.")
    } else {
      resetBoard();
      first = createPlayer(input1st.value, "X");
      second = createPlayer(input2nd.value, "O");    
    }
  }

  playBtn.addEventListener("click", startGame);

  function resetBoard() {
    msg.textContent = "";
    game.resetRound();
    for (let square of squares) {
      square.textContent = "";
      square.disabled = false;
    }
  }

  function disableSquares() {
    for (let square of squares) {
      square.disabled = true;
    }
  }
  
})();





