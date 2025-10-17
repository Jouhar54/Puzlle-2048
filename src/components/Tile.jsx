// src/components/Tile.jsx
import React from 'react';

export default function Tile({ value }) {
  return (
    <div
      className={`tile ${
        value ? `tile-${value}` : 'bg-gradient-to-br from-slate-300 to-slate-400'
      } flex items-center justify-center font-bold rounded-xl h-20 w-20 transition-all duration-300 hover:scale-105 border border-white/20`}
    >
      {value !== 0 ? value : ''}
    </div>
  );
}
