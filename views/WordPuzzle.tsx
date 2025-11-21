import React, { useState, useEffect } from 'react';
import { fetchWordPuzzle } from '../services/geminiService';
import { Button } from '../components/Button';
import { Loader2 } from 'lucide-react';

export const WordPuzzle: React.FC = () => {
  const [data, setData] = useState<{ word: string; definition: string; hint: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [guess, setGuess] = useState("");
  const [status, setStatus] = useState<'idle' | 'success' | 'fail'>('idle');
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    loadNewWord();
  }, []);

  const loadNewWord = async () => {
    setLoading(true);
    setStatus('idle');
    setGuess("");
    setShowHint(false);
    const puzzle = await fetchWordPuzzle();
    setData(puzzle);
    setLoading(false);
  };

  const checkGuess = () => {
    if (!data) return;
    if (guess.toUpperCase().trim() === data.word.toUpperCase()) {
      setStatus('success');
    } else {
      setStatus('fail');
      setTimeout(() => setStatus('idle'), 2000);
    }
  };

  return (
    <div className="max-w-md mx-auto py-8 px-4 text-center">
      <h2 className="text-3xl font-bold text-emerald-900 font-heading mb-6">Culture Words</h2>

      {loading || !data ? (
        <div className="flex flex-col items-center justify-center h-64">
          <Loader2 className="animate-spin text-emerald-600 mb-4" size={48} />
          <p>Consulting the scrolls...</p>
        </div>
      ) : (
        <div className="bg-white p-6 rounded-xl shadow-xl border border-emerald-100">
          <p className="text-gray-500 text-sm uppercase tracking-widest mb-2">Definition</p>
          <p className="text-lg font-serif italic mb-6 text-gray-800">"{data.definition}"</p>

          <div className="flex justify-center gap-2 mb-6">
             {data.word.split('').map((_, i) => (
               <div 
                 key={i} 
                 className={`w-10 h-12 border-b-4 flex items-center justify-center text-xl font-bold uppercase
                   ${status === 'success' ? 'border-emerald-500 text-emerald-600' : 'border-gray-300 text-gray-800'}
                   ${status === 'fail' ? 'animate-shake border-red-400' : ''}
                 `}
               >
                 {status === 'success' ? data.word[i] : (guess[i] || '')}
               </div>
             ))}
          </div>

          {status !== 'success' && (
            <div className="flex flex-col gap-4">
              <input
                type="text"
                value={guess}
                onChange={(e) => setGuess(e.target.value.toUpperCase().slice(0, data.word.length))}
                className="w-full p-3 border-2 border-gray-200 rounded-lg text-center text-xl tracking-widest focus:border-emerald-500 focus:outline-none"
                placeholder="Type your guess..."
              />
              <Button onClick={checkGuess} disabled={guess.length === 0}>
                Submit Guess
              </Button>
              
              {!showHint ? (
                <button onClick={() => setShowHint(true)} className="text-sm text-emerald-600 underline mt-2">
                  Need a hint?
                </button>
              ) : (
                <div className="bg-emerald-50 p-3 rounded text-emerald-800 text-sm mt-2 animate-fade-in">
                  <strong>Hint:</strong> {data.hint}
                </div>
              )}
            </div>
          )}

          {status === 'success' && (
            <div className="animate-fade-in mt-4">
               <p className="text-emerald-600 font-bold text-xl mb-4">Correct! The word is {data.word}.</p>
               <Button onClick={loadNewWord}>Next Word</Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};