import { useState, useEffect, useCallback } from 'react';

/* Utility helpers */
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

const makeEmptyBoard = (n) => Array.from({ length: n }, () => Array(n).fill(0));

const getEmptyPositions = (board) => {
  const empty = [];
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board[r].length; c++) {
      if (board[r][c] === 0) empty.push([r, c]);
    }
  }
  return empty;
};

const addRandomTile = (board) => {
  const empty = getEmptyPositions(board);
  if (empty.length === 0) return board;
  const [r, c] = randomItem(empty);
  const newBoard = board.map((row) => [...row]);
  newBoard[r][c] = Math.random() < 0.9 ? 2 : 4;
  return newBoard;
};

const rotateClockwise = (matrix) => {
  const n = matrix.length;
  const rotated = makeEmptyBoard(n);
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      rotated[c][n - 1 - r] = matrix[r][c];
    }
  }
  return rotated;
};

const compressAndMergeRow = (row) => {
  const filtered = row.filter((num) => num !== 0);
  const result = [];
  let score = 0;

  for (let i = 0; i < filtered.length; i++) {
    if (filtered[i] === filtered[i + 1]) {
      const merged = filtered[i] * 2;
      result.push(merged);
      score += merged;
      i++; // skip next
    } else {
      result.push(filtered[i]);
    }
  }

  while (result.length < row.length) result.push(0);
  return { row: result, score };
};

const moveLeft = (board) => {
  const newBoard = [];
  let gainedScore = 0;

  for (let row of board) {
    const { row: newRow, score } = compressAndMergeRow(row);
    newBoard.push(newRow);
    gainedScore += score;
  }

  return { board: newBoard, score: gainedScore };
};

const areBoardsEqual = (a, b) => {
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a[i].length; j++) {
      if (a[i][j] !== b[i][j]) return false;
    }
  }
  return true;
};

/* localStorage utilities */
const getHighScore = (size) => {
  const key = `highScore_${size}x${size}`;
  return parseInt(localStorage.getItem(key) || '0', 10);
};

const setHighScore = (size, score) => {
  const key = `highScore_${size}x${size}`;
  localStorage.setItem(key, score.toString());
};

/* Main Hook */
export default function useGame(size = 4) {
  const [board, setBoard] = useState(() => {
    let newBoard = makeEmptyBoard(size);
    newBoard = addRandomTile(addRandomTile(newBoard));
    return newBoard;
  });
  const [score, setScore] = useState(0);
  const [highScore, setHighScoreState] = useState(() => getHighScore(size));
  const [won, setWon] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [history, setHistory] = useState([]);

  // reset when board size changes
  useEffect(() => {
    let newBoard = makeEmptyBoard(size);
    newBoard = addRandomTile(addRandomTile(newBoard));
    setBoard(newBoard);
    setScore(0);
    setHighScoreState(getHighScore(size));
    setWon(false);
    setGameOver(false);
    setHistory([]);
  }, [size]);

  // update high score when score changes
  useEffect(() => {
    if (score > highScore) {
      setHighScore(size, score);
      setHighScoreState(score);
    }
  }, [score, highScore, size]);

  const restart = useCallback(() => {
    let newBoard = makeEmptyBoard(size);
    newBoard = addRandomTile(addRandomTile(newBoard));
    setBoard(newBoard);
    setScore(0);
    setWon(false);
    setGameOver(false);
    setHistory([]);
  }, [size]);

  const tryMove = useCallback(
    (direction) => {
      if (gameOver) return;

      let rotated = board;
      let times = 0;

      // normalize all directions to left
      if (direction === 'up') {
        rotated = rotateClockwise(rotateClockwise(rotateClockwise(board)));
        times = 3;
      } else if (direction === 'right') {
        rotated = rotateClockwise(rotateClockwise(board));
        times = 2;
      } else if (direction === 'down') {
        rotated = rotateClockwise(board);
        times = 1;
      }

      const { board: movedBoard, score: gained } = moveLeft(rotated);

      // rotate back to original orientation
      let result = movedBoard;
      for (let i = 0; i < (4 - times) % 4; i++) {
        result = rotateClockwise(result);
      }

      // if no change, ignore
      if (areBoardsEqual(result, board)) return;

      // save current state to history
      setHistory(prev => [...prev, { board, score }]);

      // add new tile
      const nextBoard = addRandomTile(result);
      setBoard(nextBoard);
      setScore((s) => s + gained);

      // check for win
      for (let row of nextBoard) {
        if (row.includes(2048)) setWon(true);
      }

      // check for possible moves
      const empty = getEmptyPositions(nextBoard);
      if (empty.length === 0) {
        let movesLeft = false;
        outer: for (let r = 0; r < nextBoard.length; r++) {
          for (let c = 0; c < nextBoard.length; c++) {
            const val = nextBoard[r][c];
            if (
              (r + 1 < nextBoard.length && nextBoard[r + 1][c] === val) ||
              (c + 1 < nextBoard.length && nextBoard[r][c + 1] === val) ||
              (r - 1 >= 0 && nextBoard[r - 1][c] === val) ||
              (c - 1 >= 0 && nextBoard[r][c - 1] === val)
            ) {
              movesLeft = true;
              break outer;
            }
          }
        }
        if (!movesLeft) setGameOver(true);
      }
    },
    [board, gameOver, score]
  );

  const undo = useCallback(() => {
    if (history.length === 0) return;
    const lastState = history[history.length - 1];
    setBoard(lastState.board);
    setScore(lastState.score);
    setHistory(prev => prev.slice(0, -1));
    setGameOver(false);
  }, [history]);

  return {
    board,
    score,
    highScore,
    won,
    gameOver,
    restart,
    tryMove,
    undo,
    canUndo: history.length > 0,
  };
}

