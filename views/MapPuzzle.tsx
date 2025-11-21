import React, { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { PuzzlePiece } from '../types';

// We will use a static map image of Morocco and split it into 16 tiles (4x4)
const MAP_IMAGE_URL = "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Morocco_%28orthographic_projection%29.svg/800px-Morocco_%28orthographic_projection%29.svg.png";
const GRID_SIZE = 3; // 3x3 for mobile friendliness and ease

export const MapPuzzle: React.FC = () => {
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    initializePuzzle();
  }, []);

  const initializePuzzle = () => {
    const totalPieces = GRID_SIZE * GRID_SIZE;
    const initialPieces: PuzzlePiece[] = Array.from({ length: totalPieces }, (_, i) => ({
      id: i,
      currentPos: i,
      correctPos: i,
    }));
    
    // Shuffle
    const shuffled = [...initialPieces].sort(() => Math.random() - 0.5);
    // Map shuffled positions to currentPos
    const newPieces = shuffled.map((p, index) => ({ ...p, currentPos: index }));
    
    setPieces(newPieces);
    setIsComplete(false);
  };

  const handlePieceClick = (index: number) => {
    if (isComplete) return;

    if (selectedPiece === null) {
      setSelectedPiece(index);
    } else {
      // Swap logic
      const newPieces = [...pieces];
      const pieceA = newPieces[selectedPiece];
      const pieceB = newPieces[index];

      // Swap properties in array state
      // We aren't actually moving the objects in the array index, we are swapping their current display content
      // Actually, better to keep array order as 'current positions' and value as 'content'
      
      // Let's use a simpler approach: State is array of Piece Objects. Index 0 is Top Left slot.
      // Value of pieces[0] tells us which image slice to show.
      
      const temp = newPieces[selectedPiece];
      newPieces[selectedPiece] = newPieces[index];
      newPieces[index] = temp;

      setPieces(newPieces);
      setSelectedPiece(null);
      checkCompletion(newPieces);
    }
  };

  const checkCompletion = (currentPieces: PuzzlePiece[]) => {
    const isSolved = currentPieces.every((p, index) => p.correctPos === index);
    if (isSolved) setIsComplete(true);
  };

  return (
    <div className="flex flex-col items-center py-8 animate-fade-in">
      <h2 className="text-3xl font-bold text-orange-900 font-heading mb-6">Map of the Kingdom</h2>
      
      {isComplete ? (
        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6 rounded shadow-lg">
          <p className="font-bold text-lg">Mabrouk! You completed the map.</p>
        </div>
      ) : (
        <p className="text-gray-600 mb-4">Tap two tiles to swap them and fix the map.</p>
      )}

      <div 
        className="grid gap-1 border-4 border-amber-700 bg-amber-100 p-1 rounded shadow-2xl mb-8"
        style={{ 
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          width: '320px',
          height: '320px'
        }}
      >
        {pieces.map((piece, index) => {
            // Calculate background position for the slice
            // correctPos tells us which part of the image this piece IS.
            const row = Math.floor(piece.correctPos / GRID_SIZE);
            const col = piece.correctPos % GRID_SIZE;
            const sizePercent = 100 * GRID_SIZE; // if 3x3, bg size needs to be 300% to cover
            
            return (
              <div
                key={index}
                onClick={() => handlePieceClick(index)}
                className={`relative w-full h-full cursor-pointer transition-all duration-200 ${selectedPiece === index ? 'ring-4 ring-orange-500 z-10 scale-105' : 'hover:brightness-110'}`}
                style={{
                  backgroundImage: `url(${MAP_IMAGE_URL})`,
                  backgroundSize: `${sizePercent}%`,
                  backgroundPosition: `${(col / (GRID_SIZE - 1)) * 100}% ${(row / (GRID_SIZE - 1)) * 100}%`,
                }}
              >
                {isComplete && <div className="absolute inset-0 bg-green-500 opacity-10"></div>}
              </div>
            );
        })}
      </div>

      <Button onClick={initializePuzzle} variant="secondary">
        {isComplete ? "Play Again" : "Shuffle Map"}
      </Button>
    </div>
  );
};