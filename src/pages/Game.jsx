import React, { useState } from 'react';
import GameBoard from '../components/GameBoard';

export default function GamePage() {
  const [size, setSize] = useState(4);

  return (
    <div className="flex flex-col items-center justify-center">
      <h2 className="text-4xl font-bold text-[#776e65] mb-2">🎮 Play 2048</h2>
      <p className="text-gray-600 mb-4">
        Merge the tiles and reach <span className="font-semibold text-yellow-600">2048</span>!
      </p>

      <div className="flex items-center gap-3 mb-4">
        <label className="text-lg font-medium">Board size:</label>
        <select
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-yellow-500"
        >
          <option value={3}>3x3</option>
          <option value={4}>4x4</option>
          <option value={5}>5x5</option>
          <option value={6}>6x6</option>
        </select>
      </div>

      <GameBoard boardSize={size} />

      <div className="text-sm text-gray-500 mt-6">
        Tip: You can use your keyboard arrow keys or the on-screen buttons 👆
      </div>
    </div>
  );
}
