import { useEffect, useCallback } from 'react';
import Tile from './Tile';
import useGame from '../hooks/useGame';

export default function GameBoard() {
  const { board, score, highScore, won, gameOver, restart, tryMove, undo, canUndo } = useGame(4);

  const handleKey = useCallback((e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      tryMove('left');
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      tryMove('right');
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      tryMove('up');
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      tryMove('down');
    }
  }, [tryMove]);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);



  return (
    <div className="flex flex-col items-center space-y-6 mt-6">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-lg">
        <div className="flex gap-4">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg">
            Score: {score}
          </div>
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-xl font-bold shadow-lg">
            Best: {highScore}
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={undo}
            disabled={!canUndo}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white px-5 py-3 rounded-xl font-semibold shadow-lg transition-all duration-200"
          >
            Undo
          </button>
          <button
            onClick={restart}
            className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-5 py-3 rounded-xl font-semibold shadow-lg transition-all duration-200"
          >
            Restart
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 p-4 rounded-2xl shadow-2xl border border-slate-600">
        {board.flat().map((v, idx) => (
          <Tile key={idx} value={v} />
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 w-40 mt-4">
        <div></div>
        <button className="px-4 py-3 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-white rounded-xl font-bold shadow-lg transition-all duration-200 text-xl" onClick={() => tryMove('up')}>↑</button>
        <div></div>
        <button className="px-4 py-3 bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 text-white rounded-xl font-bold shadow-lg transition-all duration-200 text-xl" onClick={() => tryMove('left')}>←</button>
        <div></div>
        <button className="px-4 py-3 bg-gradient-to-r from-violet-400 to-purple-400 hover:from-violet-500 hover:to-purple-500 text-white rounded-xl font-bold shadow-lg transition-all duration-200 text-xl" onClick={() => tryMove('right')}>→</button>
        <div></div>
        <button className="px-4 py-3 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-500 hover:to-orange-500 text-white rounded-xl font-bold shadow-lg transition-all duration-200 text-xl" onClick={() => tryMove('down')}>↓</button>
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
