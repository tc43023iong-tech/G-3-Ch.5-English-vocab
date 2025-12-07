import React, { useState, useEffect } from 'react';
import { VOCABULARY_LIST } from '../constants';
import { WordItem } from '../types';
import { ArrowRight, RefreshCw, Sparkles } from 'lucide-react';

const GameSentenceBuilder: React.FC = () => {
  const [currentWord, setCurrentWord] = useState<WordItem | null>(null);
  const [scrambledWords, setScrambledWords] = useState<{id: number, text: string, isUsed: boolean}[]>([]);
  const [userSentence, setUserSentence] = useState<{id: number, text: string}[]>([]);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isWrong, setIsWrong] = useState(false);

  // Pick a random word that has a good example sentence
  const initGame = () => {
    const random = VOCABULARY_LIST[Math.floor(Math.random() * VOCABULARY_LIST.length)];
    setCurrentWord(random);
    
    // Clean and split sentence
    const cleanSentence = random.example.replace(/[.,!?;]$/g, ""); // remove trailing punctuation for simplicity in building
    const words = cleanSentence.split(' ');
    
    // Create token objects
    const tokens = words.map((w, i) => ({
        id: i,
        text: w,
        isUsed: false
    }));

    // Shuffle tokens
    for (let i = tokens.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [tokens[i], tokens[j]] = [tokens[j], tokens[i]];
    }

    setScrambledWords(tokens);
    setUserSentence([]);
    setIsCorrect(false);
    setIsWrong(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleWordSelect = (token: {id: number, text: string, isUsed: boolean}) => {
    if (token.isUsed || isCorrect) return;

    // Add to user sentence
    const newSentence = [...userSentence, { id: token.id, text: token.text }];
    setUserSentence(newSentence);

    // Mark as used in pool
    setScrambledWords(prev => prev.map(t => t.id === token.id ? { ...t, isUsed: true } : t));

    setIsWrong(false);
  };

  const handleRemoveWord = (indexToRemove: number) => {
    if (isCorrect) return;

    const tokenToRemove = userSentence[indexToRemove];
    
    // Remove from sentence
    setUserSentence(prev => prev.filter((_, i) => i !== indexToRemove));
    
    // Mark as unused in pool
    setScrambledWords(prev => prev.map(t => t.id === tokenToRemove.id ? { ...t, isUsed: false } : t));
    
    setIsWrong(false);
  };

  const checkAnswer = () => {
    if (!currentWord) return;
    
    // Construct string
    const formed = userSentence.map(t => t.text).join(' ');
    // Original without punctuation for lenient checking
    const target = currentWord.example.replace(/[.,!?;]$/g, "");

    if (formed === target) {
        setIsCorrect(true);
    } else {
        setIsWrong(true);
    }
  };

  if (!currentWord) return null;

  return (
    <div className="flex flex-col items-center p-4 pb-32 min-h-screen bg-[#fffbf0]">
        <div className="flex justify-between items-center w-full max-w-2xl mb-6 mt-2">
            <h2 className="text-3xl font-black text-gray-800 flex items-center gap-2">
                <span className="text-green-500">🧱</span> Builder
            </h2>
            <button onClick={initGame} className="p-3 bg-white border-2 border-gray-100 rounded-2xl text-gray-400 hover:text-green-500 hover:border-green-200">
                <RefreshCw size={24} strokeWidth={2.5} />
            </button>
        </div>

        {/* Target Context */}
        <div className="bg-white rounded-[2rem] p-8 shadow-lg border-b-[8px] border-green-100 w-full max-w-2xl text-center mb-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-green-300 to-green-100"></div>
            <div className="text-7xl mb-6">{currentWord.emoji}</div>
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Make a sentence for:</h3>
            <h2 className="text-4xl font-black text-gray-800 mb-2">{currentWord.english}</h2>
            <p className="text-gray-500 text-xl font-bold">({currentWord.chinese})</p>
        </div>

        {/* Answer Area */}
        <div className={`w-full max-w-2xl min-h-[140px] bg-white rounded-3xl border-4 border-dashed ${isWrong ? 'border-red-300 bg-red-50' : isCorrect ? 'border-green-300 bg-green-50' : 'border-gray-300'} p-6 mb-8 flex flex-wrap gap-3 items-center justify-center transition-colors`}>
            {userSentence.length === 0 && !isCorrect && (
                <span className="text-gray-400 text-xl italic pointer-events-none">Tap words below to build the sentence...</span>
            )}
            
            {userSentence.map((token, idx) => (
                <button 
                    key={`${token.id}-${idx}`}
                    onClick={() => handleRemoveWord(idx)}
                    className="px-5 py-3 bg-white border-b-[5px] border-gray-200 rounded-xl font-black text-2xl text-gray-700 hover:border-red-200 hover:text-red-500 hover:bg-red-50 transition-all animate-pop-in shadow-sm"
                >
                    {token.text}
                </button>
            ))}
            
            {isCorrect && (
                <div className="w-full text-center mt-4">
                     <span className="text-green-600 text-2xl font-black flex items-center justify-center gap-2">
                        <Sparkles size={32} /> Correct!
                     </span>
                </div>
            )}
        </div>

        {/* Word Pool */}
        <div className="flex flex-wrap justify-center gap-4 w-full max-w-3xl mb-12">
            {scrambledWords.map((token) => (
                <div key={token.id} className={`${token.isUsed ? 'opacity-0 pointer-events-none w-0 h-0 overflow-hidden m-0 p-0' : 'w-auto'}`}>
                     <button
                        onClick={() => handleWordSelect(token)}
                        className="px-6 py-4 bg-white border-b-[6px] border-orange-100 rounded-2xl font-black text-2xl text-gray-700 hover:bg-orange-50 hover:border-orange-300 hover:-translate-y-1 transition-all shadow-sm"
                    >
                        {token.text}
                    </button>
                </div>
            ))}
        </div>

        {/* Action Button */}
        <div className="mt-auto">
            {isCorrect ? (
                <button onClick={initGame} className="flex items-center gap-3 px-10 py-5 bg-green-500 text-white rounded-full font-black text-xl shadow-lg hover:bg-green-600 hover:scale-105 transition-all">
                    Next Sentence <ArrowRight size={28} />
                </button>
            ) : (
                <button 
                    onClick={checkAnswer} 
                    disabled={userSentence.length === 0}
                    className={`flex items-center gap-3 px-10 py-5 rounded-full font-black text-xl shadow-lg transition-all
                        ${userSentence.length === 0 
                            ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                            : 'bg-orange-500 text-white hover:bg-orange-600 hover:scale-105'}
                    `}
                >
                    Check
                </button>
            )}
        </div>
        
        <style>{`
            @keyframes popIn {
                0% { opacity: 0; transform: scale(0.5); }
                100% { opacity: 1; transform: scale(1); }
            }
            .animate-pop-in {
                animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            }
        `}</style>
    </div>
  );
};

export default GameSentenceBuilder;