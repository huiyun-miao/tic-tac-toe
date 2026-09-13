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
    if (board[r][c].getValue() !== 0) return;
    board[r][c].addMark(mark);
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
    board.placeMark(activePlayer.mark, r, c);
    if (board.checkWinner(activePlayer.mark, r, c)) {
      console.log(`${activePlayer.name} wins`);
      return;
    }
    switchPlayer();
    board.printBoard();
  };

  return { playRound, getActivePlayer };
}

const game = GameController();
