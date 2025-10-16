// src/components/Tile.jsx
import React from 'react';

export default function Tile({ value }) {
  return (
    <div
      className={`tile ${
        value ? `tile-${value}` : 'bg-[#cdc1b4]'
      } flex items-center justify-center font-bold rounded-xl h-20 w-20 transition-all duration-200`}
    >
      {value !== 0 ? value : ''}
    </div>
  );
}
