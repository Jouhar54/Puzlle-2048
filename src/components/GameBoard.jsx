import { useEffect, useCallback } from 'react';
import Tile from './Tile';
import useGame from '../hooks/useGame';

export default function GameBoard({ boardSize = 4 }) {
  const { board, score, highScore, won, gameOver, restart, tryMove, undo, canUndo } = useGame(boardSize);

  const handleKey = useCallback((e) => {
    if (e.key === 'ArrowLeft') tryMove('left');
    if (e.key === 'ArrowRight') tryMove('right');
    if (e.key === 'ArrowUp') tryMove('up');
    if (e.key === 'ArrowDown') tryMove('down');
  }, [tryMove]);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);



  return (
    <div className="flex flex-col items-center space-y-4 mt-6">
      <div className="flex items-center justify-between w-80">
        <div className="flex gap-4">
          <div className="bg-[#bbada0] text-white px-4 py-2 rounded-md font-bold">
            Score: {score}
          </div>
          <div className="bg-[#8f7a66] text-white px-4 py-2 rounded-md font-bold">
            Best: {highScore}
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={undo}
            disabled={!canUndo}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-md font-semibold"
          >
            Undo
          </button>
          <button
            onClick={restart}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md font-semibold"
          >
            Restart
          </button>
        </div>
      </div>

      <div
        className="grid gap-2 bg-[#bbada0] p-3 rounded-lg"
        style={{
          gridTemplateColumns: `repeat(${boardSize}, 1fr)`,
        }}
      >
        {board.flat().map((v, idx) => (
          <Tile key={idx} value={v} />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-1 w-32 mt-3">
        <div></div>
        <button className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400" onClick={() => tryMove('up')}>↑</button>
        <div></div>
        <button className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400" onClick={() => tryMove('left')}>←</button>
        <div></div>
        <button className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400" onClick={() => tryMove('right')}>→</button>
        <div></div>
        <button className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400" onClick={() => tryMove('down')}>↓</button>
        <div></div>
      </div>



      {won && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 text-center shadow-xl">
            <div className="text-4xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold text-green-600 mb-4">YOU WIN!</h2>
            <p className="text-gray-600 mb-6">You reached 2048!</p>
            <button
              onClick={restart}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-md font-semibold"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
      
      {gameOver && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 text-center shadow-xl">
            <div className="text-4xl mb-4">💀</div>
            <h2 className="text-2xl font-bold text-red-600 mb-4">GAME OVER</h2>
            <p className="text-gray-600 mb-6">No more moves possible!</p>
            <button
              onClick={restart}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-md font-semibold"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
