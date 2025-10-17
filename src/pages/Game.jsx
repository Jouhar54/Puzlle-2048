import React from 'react';
import GameBoard from '../components/GameBoard';

export default function GamePage() {
  return (
    <div className="flex flex-col items-center justify-center">
      <h2 className="text-4xl font-bold text-[#776e65] mb-2">🎮 Play 2048</h2>
      <p className="text-gray-600 mb-4">
        Merge the tiles and reach <span className="font-semibold text-yellow-600">2048</span>!
      </p>

      <GameBoard boardSize={4} />

      <div className="text-sm text-gray-500 mt-6">
        Tip: You can use your keyboard arrow keys or the on-screen buttons 👆
      </div>
    </div>
  );
}
