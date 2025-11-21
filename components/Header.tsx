import React from 'react';
import { GameType } from '../types';
import { Home } from 'lucide-react';

interface HeaderProps {
  onNavigate: (game: GameType) => void;
  activeGame: GameType;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, activeGame }) => {
  return (
    <header className="bg-orange-800 text-amber-50 shadow-lg sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer hover:text-white transition-colors"
          onClick={() => onNavigate(GameType.DASHBOARD)}
        >
          <div className="p-2 bg-orange-700 rounded-full">
            <Home size={20} />
          </div>
          <h1 className="text-xl md:text-2xl font-bold font-heading tracking-wider">Moroccan Mosaic</h1>
        </div>
        
        {activeGame !== GameType.DASHBOARD && (
           <button 
             onClick={() => onNavigate(GameType.DASHBOARD)}
             className="text-sm font-bold border border-amber-200/50 px-3 py-1 rounded hover:bg-orange-700 transition"
           >
             Exit Game
           </button>
        )}
      </div>
    </header>
  );
};