import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dashboard } from './views/Dashboard';
import { MapPuzzle } from './views/MapPuzzle';
import { LandmarkPuzzle } from './views/LandmarkPuzzle';
import { FoodMatch } from './views/FoodMatch';
import { WordPuzzle } from './views/WordPuzzle';
import { ZellijPuzzle } from './views/ZellijPuzzle';
import { SaharaAdventure } from './views/SaharaAdventure';
import { GameType } from './types';

const App: React.FC = () => {
  const [activeGame, setActiveGame] = useState<GameType>(GameType.DASHBOARD);

  const renderGame = () => {
    switch (activeGame) {
      case GameType.MAP_PUZZLE:
        return <MapPuzzle />;
      case GameType.LANDMARK_PUZZLE:
        return <LandmarkPuzzle />;
      case GameType.FOOD_MATCH:
        return <FoodMatch />;
      case GameType.WORD_PUZZLE:
        return <WordPuzzle />;
      case GameType.ZELLIJ_PUZZLE:
        return <ZellijPuzzle />;
      case GameType.SAHARA_ADVENTURE:
        return <SaharaAdventure />;
      case GameType.DASHBOARD:
      default:
        return <Dashboard onNavigate={setActiveGame} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col pattern-bg">
      <Header onNavigate={setActiveGame} activeGame={activeGame} />
      <main className="flex-1 w-full">
        {renderGame()}
      </main>
      <footer className="bg-orange-900 text-orange-200 py-6 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Moroccan Mosaic. Built with React & Gemini.</p>
      </footer>
    </div>
  );
};

export default App;