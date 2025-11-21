import React, { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { PuzzlePiece } from '../types';

const LANDMARKS = [
  { name: "Hassan II Mosque", url: "https://picsum.photos/seed/hassan/600/600" },
  { name: "Koutoubia Minaret", url: "https://picsum.photos/seed/koutoubia/600/600" },
  { name: "Chefchaouen Blue Streets", url: "https://picsum.photos/seed/chef/600/600" },
  { name: "Ait Ben Haddou", url: "https://picsum.photos/seed/aitben/600/600" },
];

const GRID_SIZE = 3;

export const LandmarkPuzzle: React.FC = () => {
  const [currentLandmark, setCurrentLandmark] = useState(0);
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    startPuzzle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLandmark]);

  const startPuzzle = () => {
    // 1. Generate sorted pieces
    const total = GRID_SIZE * GRID_SIZE;
    let newPieces: PuzzlePiece[] = Array.from({ length: total }, (_, i) => ({
      id: i,
      currentPos: i,
      correctPos: i,
      isEmpty: i === total - 1, // Last piece is empty
    }));

    // 2. Shuffle (must be solvable)
    // Simple shuffle for UI demo: Perform N valid random moves
    let emptyIdx = total - 1;
    for(let i=0; i<100; i++) {
       const neighbors = getNeighbors(emptyIdx);
       const randomNeighbor = neighbors[Math.floor(Math.random() * neighbors.length)];
       // Swap
       const temp = newPieces[emptyIdx];
       newPieces[emptyIdx] = newPieces[randomNeighbor];
       newPieces[randomNeighbor] = temp;
       emptyIdx = randomNeighbor;
    }
    
    setPieces(newPieces);
    setIsComplete(false);
  };

  const getNeighbors = (idx: number) => {
    const neighbors = [];
    const row = Math.floor(idx / GRID_SIZE);
    const col = idx % GRID_SIZE;

    if (row > 0) neighbors.push(idx - GRID_SIZE); // Up
    if (row < GRID_SIZE - 1) neighbors.push(idx + GRID_SIZE); // Down
    if (col > 0) neighbors.push(idx - 1); // Left
    if (col < GRID_SIZE - 1) neighbors.push(idx + 1); // Right
    
    return neighbors;
  };

  const handleTileClick = (idx: number) => {
    if (isComplete) return;
    
    const emptyIdx = pieces.findIndex(p => p.isEmpty);
    const neighbors = getNeighbors(emptyIdx);

    if (neighbors.includes(idx)) {
      const newPieces = [...pieces];
      // Swap clicked piece with empty piece
      const temp = newPieces[emptyIdx];
      newPieces[emptyIdx] = newPieces[idx];
      newPieces[idx] = temp;
      
      setPieces(newPieces);
      
      // Check win
      const isSolved = newPieces.every((p, i) => p.correctPos === i);
      if (isSolved) setIsComplete(true);
    }
  };

  const nextLandmark = () => {
    setCurrentLandmark((prev) => (prev + 1) % LANDMARKS.length);
  };

  return (
    <div className="flex flex-col items-center py-8">
      <h2 className="text-3xl font-bold text-orange-900 font-heading mb-2">Landmark Restoration</h2>
      <h3 className="text-xl text-orange-700 mb-6">{LANDMARKS[currentLandmark].name}</h3>

      <div 
        className="grid gap-0.5 border-8 border-gray-800 bg-gray-800 rounded-lg shadow-2xl mb-6"
        style={{ 
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: '320px',
          height: '320px'
        }}
      >
        {pieces.map((piece, index) => {
            if (piece.isEmpty) {
              return <div key={index} className="bg-gray-900/50 w-full h-full"></div>;
            }
            const row = Math.floor(piece.correctPos / GRID_SIZE);
            const col = piece.correctPos % GRID_SIZE;
            return (
              <div
                key={index}
                onClick={() => handleTileClick(index)}
                className="w-full h-full cursor-pointer transition-transform hover:brightness-110 active:scale-95"
                style={{
                  backgroundImage: `url(${LANDMARKS[currentLandmark].url})`,
                  backgroundSize: `${GRID_SIZE * 100}%`,
                  backgroundPosition: `${(col / (GRID_SIZE - 1)) * 100}% ${(row / (GRID_SIZE - 1)) * 100}%`,
                }}
              />
            );
        })}
      </div>

      <div className="flex gap-4">
        <Button onClick={startPuzzle} variant="outline">Reset</Button>
        <Button onClick={nextLandmark}>Next Landmark</Button>
      </div>
      {isComplete && <p className="mt-4 text-xl font-bold text-green-600 animate-bounce">Restoration Complete!</p>}
    </div>
  );
};