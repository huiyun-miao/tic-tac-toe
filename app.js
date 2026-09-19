function Gameboard() {
  const row = 3;
  const column = 3;
  const board = [];

  for (let i = 0; i < row; i++) {
    board.push([]);
    for (let j = 0; j < column; j++) {
      board[i].push(Cell());
    }
  }

  const getBoard = () => board;

  const printBoard = () =>
    console.log(board.map((r) => r.map((c) => c.getValue())));

  const placeMark = (mark, r, c) => {
    // TODO: if the cell is taken, user should choose anothe cell.
    // User shouldn't be able to click on the cell that is taken in UI version
    if (board[r][c].getValue() !== 0) return false;
    else {
      board[r][c].addMark(mark);
      return true;
    }
  };

  const checkWinner = (mark, r, c) => {
    let res1, res2, res3;
    res1 = res2 = res3 = true;

    for (let j = 0; j < column; j++) {
      res1 = res1 && board[r][j].getValue() === mark;
    }
    for (let i = 0; i < row; i++) {
      res2 = res2 && board[i][c].getValue() === mark;
    }
    for (let n = 0; n < row; n++) {
      res3 = res3 && board[n][n].getValue() === mark;
    }
    return res1 || res2 || res3;
  };

  return { getBoard, printBoard, placeMark, checkWinner };
}

function Cell() {
  let value = 0;
  const getValue = () => value;
  const addMark = (player) => {
    value = player;
  };
  return { getValue, addMark };
}

function GameController() {
  const players = {
    player1: {
      name: "Player one",
      mark: 1,
    },
    player2: {
      name: "Player two",
      mark: 2,
    },
  };

  let activePlayer = players.player1;
  const board = Gameboard();

  const getActivePlayer = () => activePlayer;

  const switchPlayer = () => {
    activePlayer =
      activePlayer === players.player1 ? players.player2 : players.player1;
  };

  const playRound = (r, c) => {
    let placeMark = false;
    if (board.placeMark(activePlayer.mark, r, c)) {
      switchPlayer();
      placeMark = true;
    }
    board.printBoard();
    return placeMark;
  };

  return {
    playRound,
    getActivePlayer,
    getBoard: board.getBoard,
    checkWinner: board.checkWinner,
  };
}

function ScreenController() {
  const game = GameController();
  const titleDiv = document.querySelector(".title");
  const boardDiv = document.querySelector(".board");

  function updateScreen() {
    boardDiv.textContent = "";
    const board = game.getBoard();
    const activePlayer = game.getActivePlayer();

    titleDiv.textContent = `${activePlayer.name}'s turn`;

    board.forEach((row, r_index) =>
      row.forEach((cell, c_index) => {
        const button = document.createElement("button");
        button.className = "button";
        button.textContent = cell.getValue();

        button.addEventListener("click", () => {
          if (game.playRound(r_index, c_index)) {
            button.textContent = cell.getValue();
            //TODO: check if it's a tie
            if (game.checkWinner(activePlayer.mark, r_index, c_index)) {
              console.log(`${activePlayer.name} wins`);
              titleDiv.textContent = `${activePlayer.name} wins`;
              return;
              //TODO: if there is a winner or it's a tie, game will end
            }
          } else {
            titleDiv.textContent = "Please place mark on an empty spot";
          }

          // updateScreen();
        });
        boardDiv.appendChild(button);
      }),
    );
  }

  updateScreen();
}

ScreenController();
