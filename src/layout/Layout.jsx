// src/components/Layout.jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#faf8ef] text-gray-800">
      {/* Navbar */}
      <nav className="flex items-center justify-between bg-[#776e65] text-white px-6 py-3 shadow-lg">
        <h1 className="text-2xl font-bold tracking-wide">2048 MERN</h1>
        <div className="space-x-5">
          <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link to="/game" className="hover:text-yellow-300 transition">Game</Link>
          <Link to="/leaderboard" className="hover:text-yellow-300 transition">Leaderboard</Link>
          <Link to="/about" className="hover:text-yellow-300 transition">About</Link>
        </div>
      </nav>

      {/* Page Content */}
      <main className="flex-grow container mx-auto p-6 text-center">
        <Outlet /> {/* this renders child routes */}
      </main>

      {/* Footer (optional) */}
      <footer className="bg-[#776e65] text-white py-3 text-sm">
        <p>© {new Date().getFullYear()} 2048 MERN by Jo 🧠</p>
      </footer>
    </div>
  );
}
