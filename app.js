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

  const placeMark = (player, r, c) => {
    if (board[r][c].getValue() !== 0) return;
    board[r][c].addMark(player);
  };

  return { getBoard, printBoard, placeMark };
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
      name: "playerOne",
      mark: 1,
    },
    player2: {
      name: "playerTwo",
      mark: 2,
    },
  };

  let activePlayer = players.player1;
  const board = Gameboard();

  const getActivePlayer = () => activePlayer;

  const switchPlayer = () =>
    activePlayer === players.player1 ? players.player2 : players.player1;

  const playRound = (r, c) => {
    const player = getActivePlayer();
    board.placeMark(player.mark, r, c);
    switchPlayer();
    board.printBoard();
  };

  return { playRound, getActivePlayer };
}

const game = GameController();
