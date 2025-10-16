import React from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="flex flex-col justify-center items-center h-[70vh] text-center space-y-6">
      <h1 className="text-5xl font-bold text-[#776e65]">Welcome to 2048 MERN</h1>
      <p className="text-gray-600 max-w-md">
        A sleek, modern take on the classic 2048 game — built using the MERN stack and styled with Tailwind CSS.
      </p>

      <div className="flex gap-4 mt-4">
        <Link
          to="/game"
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold text-lg shadow-md transition"
        >
          🎮 Start Game
        </Link>
        <Link
          to="/leaderboard"
          className="bg-gray-700 hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold text-lg shadow-md transition"
        >
          🏆 View Leaderboard
        </Link>
      </div>
    </div>
  );
}
