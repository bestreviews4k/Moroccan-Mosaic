import React, { useState } from 'react';
import { Button } from '../components/Button';

// A 2x2 grid for simplicity on small screens, where each cell has 4 triangles meeting in center
// But let's do a 3x3 grid where lines must connect.
// Simplified: Each tile is a quarter-circle arc. 
// Goal: Form complete circles.

interface Tile {
  id: number;
  rotation: number; // 0, 90, 180, 270
  type: 'curve' | 'line'; 
}

export const ZellijPuzzle: React.FC = () => {
  const GRID_SIZE = 4;
  const [tiles, setTiles] = useState<Tile[]>(initTiles(GRID_SIZE));
  
  function initTiles(size: number) {
    return Array.from({ length: size * size }, (_, i) => ({
      id: i,
      rotation: Math.floor(Math.random() * 4) * 90,
      type: 'curve' as const, 
    }));
  }

  const rotateTile = (index: number) => {
    const newTiles = [...tiles];
    newTiles[index].rotation = (newTiles[index].rotation + 90) % 360;
    setTiles(newTiles);
  };

  const checkPattern = () => {
      // For a relaxing game, we don't strictly validate "correctness" unless we have a strict target pattern.
      // Instead, we can just let users make cool patterns. 
      // But to make it a "Game", let's randomize specific rotations and ask to match a target? 
      // Too complex. Let's just reset.
      setTiles(initTiles(GRID_SIZE));
  };

  return (
    <div className="flex flex-col items-center py-8">
      <h2 className="text-3xl font-bold text-purple-900 font-heading mb-2">Zellij Master</h2>
      <p className="text-gray-600 mb-6 text-center max-w-xs">Tap tiles to rotate them and create harmonious patterns.</p>

      <div 
        className="grid gap-0 border-8 border-purple-900 bg-purple-100 rounded-lg shadow-2xl mb-8"
        style={{ 
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: '300px',
          height: '300px'
        }}
      >
        {tiles.map((tile, i) => (
          <div
            key={tile.id}
            onClick={() => rotateTile(i)}
            className="w-full h-full cursor-pointer transition-transform duration-300 overflow-hidden relative bg-purple-50 border border-purple-200 hover:bg-white"
            style={{ transform: `rotate(${tile.rotation}deg)` }}
          >
            {/* Drawing a Zellij-like curve using CSS */}
            <div className="absolute top-0 left-0 w-1/2 h-1/2 border-b-[6px] border-r-[6px] border-purple-600 rounded-br-full" />
            <div className="absolute bottom-0 right-0 w-1/2 h-1/2 border-t-[6px] border-l-[6px] border-teal-600 rounded-tl-full" />
          </div>
        ))}
      </div>

      <Button onClick={checkPattern} variant="secondary">Generate New Pattern</Button>
    </div>
  );
};