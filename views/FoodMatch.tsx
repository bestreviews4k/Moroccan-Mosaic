import React, { useState, useEffect } from 'react';
import { Button } from '../components/Button';

// Simplified icons using emoji or Lucide could be used, but let's use colored divs with emoji for simplicity
const ITEMS = ['🥘', '🥣', '🫖', '🏮', '🐪', '🫒'];
const GRID_ROWS = 8;
const GRID_COLS = 8;

export const FoodMatch: React.FC = () => {
  const [grid, setGrid] = useState<string[][]>([]);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<{r: number, c: number} | null>(null);
  const [isSwapping, setIsSwapping] = useState(false);

  useEffect(() => {
    initBoard();
  }, []);

  const initBoard = () => {
    const newGrid: string[][] = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      const row: string[] = [];
      for (let c = 0; c < GRID_COLS; c++) {
        row.push(ITEMS[Math.floor(Math.random() * ITEMS.length)]);
      }
      newGrid.push(row);
    }
    // Resolve initial matches roughly (simplified: just one pass)
    setGrid(newGrid);
    setScore(0);
  };

  const checkMatches = (currentGrid: string[][]) => {
    const matched = new Set<string>();
    
    // Horizontal
    for(let r=0; r<GRID_ROWS; r++) {
      for(let c=0; c<GRID_COLS-2; c++) {
        const val = currentGrid[r][c];
        if (val === currentGrid[r][c+1] && val === currentGrid[r][c+2]) {
          matched.add(`${r},${c}`);
          matched.add(`${r},${c+1}`);
          matched.add(`${r},${c+2}`);
        }
      }
    }
    // Vertical
    for(let c=0; c<GRID_COLS; c++) {
      for(let r=0; r<GRID_ROWS-2; r++) {
        const val = currentGrid[r][c];
        if (val === currentGrid[r+1][c] && val === currentGrid[r+2][c]) {
          matched.add(`${r},${c}`);
          matched.add(`${r+1},${c}`);
          matched.add(`${r+2},${c}`);
        }
      }
    }
    return matched;
  };

  const handleTap = (r: number, c: number) => {
    if (isSwapping) return;

    if (!selected) {
      setSelected({r, c});
    } else {
      const dist = Math.abs(selected.r - r) + Math.abs(selected.c - c);
      if (dist === 1) {
        swap(selected.r, selected.c, r, c);
      } else {
        setSelected({r, c});
      }
    }
  };

  const swap = async (r1: number, c1: number, r2: number, c2: number) => {
    setIsSwapping(true);
    const newGrid = [...grid.map(row => [...row])];
    
    // Perform swap
    const temp = newGrid[r1][c1];
    newGrid[r1][c1] = newGrid[r2][c2];
    newGrid[r2][c2] = temp;
    setGrid(newGrid);
    setSelected(null);

    // Delay for animation simulation
    setTimeout(() => {
      const matches = checkMatches(newGrid);
      if (matches.size > 0) {
         // Found matches!
         setScore(s => s + matches.size * 10);
         // Clear matches and fill (Simplified: just replace with random)
         matches.forEach(key => {
           const [mr, mc] = key.split(',').map(Number);
           newGrid[mr][mc] = ITEMS[Math.floor(Math.random() * ITEMS.length)];
         });
         setGrid([...newGrid]);
         setIsSwapping(false);
      } else {
        // Revert swap if no match
        const revertGrid = [...newGrid];
        revertGrid[r2][c2] = revertGrid[r1][c1];
        revertGrid[r1][c1] = temp; // temp holds original r1,c1
        setGrid(revertGrid);
        setIsSwapping(false);
      }
    }, 300);
  };

  return (
    <div className="flex flex-col items-center py-4">
      <h2 className="text-3xl font-bold text-orange-900 font-heading mb-4">Moroccan Feast</h2>
      
      <div className="flex justify-between w-full max-w-md mb-4 px-4">
        <div className="bg-white px-4 py-2 rounded shadow font-bold">Score: {score}</div>
        <Button onClick={initBoard} variant="outline" className="text-xs py-1 h-10">Reset</Button>
      </div>

      <div 
        className="grid gap-1 bg-orange-200 p-2 rounded-lg shadow-inner border-4 border-orange-400"
        style={{
          gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
          maxWidth: '90vw',
          width: '350px'
        }}
      >
        {grid.map((row, r) => (
          row.map((item, c) => {
             const isSelected = selected?.r === r && selected?.c === c;
             return (
              <div 
                key={`${r}-${c}`}
                onClick={() => handleTap(r, c)}
                className={`aspect-square flex items-center justify-center text-2xl sm:text-3xl cursor-pointer rounded transition-all duration-200
                  ${isSelected ? 'bg-white shadow-lg scale-110 z-10 ring-2 ring-blue-500' : 'bg-orange-50 hover:bg-orange-100'}
                `}
              >
                {item}
              </div>
             );
          })
        ))}
      </div>
      <p className="mt-4 text-sm text-gray-500">Match 3: Tagine 🥘, Soup 🥣, Tea 🫖, Lantern 🏮, Camel 🐪, Olive 🫒</p>
    </div>
  );
};