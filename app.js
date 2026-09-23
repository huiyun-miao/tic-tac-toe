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
    if (board[r][c].getValue() !== 0) return false;
    else {
      board[r][c].addMark(mark);
      return true;
    }
  };

  const checkWinner = (mark, r, c) => {
    let res1, res2, res3, res4;
    res1 = res2 = res3 = res4 = true;

    for (let j = 0; j < column; j++) {
      res1 = res1 && board[r][j].getValue() === mark;
    }
    for (let i = 0; i < row; i++) {
      res2 = res2 && board[i][c].getValue() === mark;
    }
    for (let n = 0; n < row; n++) {
      res3 = res3 && board[n][n].getValue() === mark;
    }
    for (let i = 0, j = column - 1; i < row; i++, j--) {
      res4 = res4 && board[i][j].getValue() === mark;
    }
    return res1 || res2 || res3 || res4;
  };

  const isDraw = () => {
    //This function is used after checkWinner, to make sure there is no winner or no empty cell
    return board.flat().filter((cell) => cell.getValue() === 0).length === 0;
  };

  return { getBoard, printBoard, placeMark, checkWinner, isDraw };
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

  const gameState = {
    playing: "playing",
    win: "win",
    draw: "draw",
  };

  let activePlayer = players.player1;
  let currentState = gameState.playing;

  const board = Gameboard();

  const getActivePlayer = () => activePlayer;

  const getGameState = () => currentState;

  const switchPlayer = () => {
    activePlayer =
      activePlayer === players.player1 ? players.player2 : players.player1;
  };

  const playRound = (r, c) => {
    let placeMark = false;
    if (board.placeMark(activePlayer.mark, r, c)) {
      if (board.checkWinner(activePlayer.mark, r, c)) {
        currentState = gameState.win;
      } else if (board.isDraw()) {
        currentState = gameState.draw;
      } else {
        switchPlayer();
      }
      placeMark = true;
    } else {
      console.log("Cell is taken");
    }
    board.printBoard();
    return placeMark;
  };

  return {
    playRound,
    getActivePlayer,
    getGameState,
    getBoard: board.getBoard,
  };
}

const game = GameController();

function ScreenController() {
  const game = GameController();
  const board = game.getBoard();
  const titleDiv = document.querySelector(".title");
  const boardDiv = document.querySelector(".board");

  board.forEach((row, r_index) =>
    row.forEach((cell, c_index) => {
      const button = document.createElement("button");
      button.className = "button";
      button.textContent = cell.getValue();

      button.addEventListener("click", () => {
        if (game.getGameState() !== "playing") {
          return;
        }
        if (game.playRound(r_index, c_index)) {
          button.textContent = cell.getValue();
          updateUI();
        } else {
          titleDiv.textContent = "Please place mark on an empty spot";
        }
      });

      boardDiv.appendChild(button);
    }),
  );

  function updateUI() {
    if (game.getGameState() === "playing") {
      titleDiv.textContent = `${game.getActivePlayer().name}'s turn`;
    } else if (game.getGameState() === "win") {
      titleDiv.textContent = `${game.getActivePlayer().name} wins`;
    } else {
      titleDiv.textContent = "It's a draw";
    }
  }

  updateUI();
}

ScreenController();
