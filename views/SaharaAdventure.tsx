import React, { useState } from 'react';
import { fetchAdventureRiddle, checkRiddleAnswer } from '../services/geminiService';
import { Button } from '../components/Button';
import { PLACES } from '../types';
import { MapPin, Loader2, Send } from 'lucide-react';

export const SaharaAdventure: React.FC = () => {
  const [step, setStep] = useState(0); // Current index in PLACES
  const [riddle, setRiddle] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [userAnswer, setUserAnswer] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [gameStarted, setGameStarted] = useState(false);

  const currentLocation = PLACES[step];
  const nextLocation = PLACES[step + 1];

  const startGame = async () => {
    setGameStarted(true);
    await loadRiddle(0);
  };

  const loadRiddle = async (currentStepIndex: number) => {
    if (currentStepIndex >= PLACES.length - 1) return; // Finished
    setLoading(true);
    setRiddle("");
    const newRiddle = await fetchAdventureRiddle(PLACES[currentStepIndex], PLACES[currentStepIndex + 1]);
    setRiddle(newRiddle);
    setLoading(false);
  };

  const handleAnswer = async () => {
    if (!userAnswer) return;
    
    // Check validity (Client side strict check first for speed, or loose check)
    const isCorrect = await checkRiddleAnswer(riddle, userAnswer, nextLocation);

    if (isCorrect) {
      setUserAnswer("");
      setErrorMsg("");
      if (step + 1 < PLACES.length - 1) {
         const nextStep = step + 1;
         setStep(nextStep);
         loadRiddle(nextStep);
      } else {
        setStep(step + 1); // Finished
      }
    } else {
      setErrorMsg("That's not quite right. The desert winds whisper... try again.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4 flex flex-col items-center min-h-[60vh]">
      <h2 className="text-3xl font-bold text-orange-900 font-heading mb-2">Sahara Expedition</h2>
      
      {/* Progress Bar */}
      <div className="flex items-center w-full justify-between mb-8 px-4 relative">
         <div className="absolute top-1/2 left-0 w-full h-1 bg-amber-200 -z-10"></div>
         {PLACES.map((place, idx) => (
           <div key={place} className={`flex flex-col items-center transition-all duration-500 ${idx <= step ? 'opacity-100' : 'opacity-50'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-1 z-10
                ${idx === step ? 'bg-orange-600 text-white scale-125 shadow-lg' : 
                  idx < step ? 'bg-green-500 text-white' : 'bg-amber-100 text-amber-400'}`}>
                 {idx < step ? '✓' : idx + 1}
              </div>
              <span className="text-xs font-bold bg-white px-1 hidden sm:block">{place}</span>
           </div>
         ))}
      </div>

      {!gameStarted ? (
         <div className="text-center bg-white p-8 rounded-xl shadow-xl">
            <p className="text-lg mb-6 text-gray-700">
              Travel from Agadir to Fez by solving riddles about the next destination.
              The AI will guide your path.
            </p>
            <Button onClick={startGame} className="w-full py-3 text-lg">Start Journey</Button>
         </div>
      ) : step >= PLACES.length - 1 ? (
         <div className="text-center animate-fade-in p-8 bg-green-50 rounded-xl border border-green-200">
            <h3 className="text-2xl font-bold text-green-800 mb-4">Journey Complete!</h3>
            <p className="mb-6">You have traversed the Kingdom successfully.</p>
            <Button onClick={() => { setStep(0); setGameStarted(false); }}>Restart</Button>
         </div>
      ) : (
         <div className="w-full bg-white/80 backdrop-blur p-6 rounded-xl shadow-xl border border-orange-100">
            <div className="flex items-center gap-2 text-orange-800 font-bold mb-4">
               <MapPin />
               <span>Current Location: {currentLocation}</span>
            </div>
            
            {loading ? (
               <div className="flex flex-col items-center py-12">
                 <Loader2 className="animate-spin text-orange-500 mb-2" size={32} />
                 <p className="text-sm text-gray-500">Consulting the stars...</p>
               </div>
            ) : (
               <div className="animate-fade-in">
                  <p className="text-gray-500 text-sm uppercase mb-2">Riddle for next stop</p>
                  <blockquote className="text-xl font-serif italic text-gray-800 border-l-4 border-orange-400 pl-4 mb-6">
                    "{riddle}"
                  </blockquote>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input 
                      type="text" 
                      className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none"
                      placeholder="Name the city..."
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleAnswer()}
                    />
                    <Button onClick={handleAnswer} className="flex items-center justify-center gap-2">
                       <Send size={18} /> Travel
                    </Button>
                  </div>
                  {errorMsg && <p className="text-red-500 mt-3 text-sm font-bold animate-shake">{errorMsg}</p>}
               </div>
            )}
         </div>
      )}
    </div>
  );
};