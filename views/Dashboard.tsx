import React from 'react';
import { GameType } from '../types';
import { Map, Image, Utensils, Type, Grid, Sunset } from 'lucide-react';

interface DashboardProps {
  onNavigate: (game: GameType) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const games = [
    { id: GameType.MAP_PUZZLE, title: "Map of Morocco", desc: "Assemble the regions", icon: <Map size={32} />, color: "bg-blue-100 text-blue-800 border-blue-300" },
    { id: GameType.LANDMARK_PUZZLE, title: "Landmarks", desc: "Uncover the beauty", icon: <Image size={32} />, color: "bg-amber-100 text-amber-800 border-amber-300" },
    { id: GameType.FOOD_MATCH, title: "Moroccan Feast", desc: "Match 3 delicious items", icon: <Utensils size={32} />, color: "bg-red-100 text-red-800 border-red-300" },
    { id: GameType.WORD_PUZZLE, title: "Culture Words", desc: "Guess the term", icon: <Type size={32} />, color: "bg-emerald-100 text-emerald-800 border-emerald-300" },
    { id: GameType.ZELLIJ_PUZZLE, title: "Zellij Master", desc: "Complete the pattern", icon: <Grid size={32} />, color: "bg-purple-100 text-purple-800 border-purple-300" },
    { id: GameType.SAHARA_ADVENTURE, title: "Sahara Trek", desc: "Riddles across the dunes", icon: <Sunset size={32} />, color: "bg-orange-100 text-orange-800 border-orange-300" },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-orange-900 font-heading mb-4">Explore Morocco</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Embark on a digital journey through the Kingdom of Morocco. Solve puzzles, unlock secrets, and discover the magic of North Africa.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {games.map((game) => (
          <button
            key={game.id}
            onClick={() => onNavigate(game.id)}
            className={`flex flex-col items-center justify-center p-8 rounded-2xl border-2 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ${game.color} bg-opacity-50`}
          >
            <div className="mb-4 p-4 bg-white rounded-full shadow-sm opacity-90">
              {game.icon}
            </div>
            <h3 className="text-xl font-bold font-heading mb-2">{game.title}</h3>
            <p className="text-sm opacity-80">{game.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
};