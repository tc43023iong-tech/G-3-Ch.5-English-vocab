import React, { useState, useEffect } from 'react';
import { VOCABULARY_LIST } from '../constants';
import { RefreshCw, ArrowRight } from 'lucide-react';
import { WordItem } from '../types';

interface ScrambledChar {
  id: string; // Unique identifier for the instance of the character
  char: string;
  isUsed: boolean;
}

const GameSpelling: React.FC = () => {
  const [currentWord, setCurrentWord] = useState<WordItem | null>(null);
  const [pool, setPool] = useState<ScrambledChar[]>([]);
  // userAnswer stores the ScrambledChar from the pool, or null if slot is empty
  const [userAnswer, setUserAnswer] = useState<(ScrambledChar | null)[]>([]); 
  const [isCorrect, setIsCorrect] = useState(false);

  const pickRandomWord = () => {
    const random = VOCABULARY_LIST[Math.floor(Math.random() * VOCABULARY_LIST.length)];
    setCurrentWord(random);
    
    // Create characters with unique IDs
    const chars = random.english.replace(/\s/g, '').split('').map((char, index) => ({
        id: `${char}-${index}-${Date.now()}`,
        char,
        isUsed: false
    }));

    // Shuffle
    for (let i = chars.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    setPool(chars);
    
    // Initialize answer slots (spaces are preserved conceptually but we just handle letter slots for simplicity in data structure)
    // Actually, to keep it aligned with original word (including spaces), let's map the original word length
    // But spaces are pre-filled/skipped. 
    setUserAnswer(new Array(random.english.length).fill(null)); 
    setIsCorrect(false);
  };

  useEffect(() => {
    pickRandomWord();
  }, []);

  const handlePoolLetterClick = (item: ScrambledChar) => {
    if (isCorrect || item.isUsed) return;

    // Find first empty slot that corresponds to a letter (not a space)
    const targetWord = currentWord?.english || "";
    const firstEmptyIndex = userAnswer.findIndex((slot, idx) => {
       return slot === null && targetWord[idx] !== ' ';
    });

    if (firstEmptyIndex !== -1) {
        // Update User Answer
        const newAnswer = [...userAnswer];
        newAnswer[firstEmptyIndex] = item;
        setUserAnswer(newAnswer);

        // Mark in pool as used
        setPool(prev => prev.map(p => p.id === item.id ? { ...p, isUsed: true } : p));

        // Check completion
        const constructedString = newAnswer.map((slot, idx) => {
            if (targetWord[idx] === ' ') return ' ';
            return slot ? slot.char : '';
        }).join('');

        if (constructedString === targetWord) {
            setIsCorrect(true);
        }
    }
  };

  const handleAnswerSlotClick = (index: number) => {
    if (isCorrect) return;
    
    const slotItem = userAnswer[index];
    if (slotItem) {
        // Return to pool
        setPool(prev => prev.map(p => p.id === slotItem.id ? { ...p, isUsed: false } : p));
        
        // Remove from answer
        const newAnswer = [...userAnswer];
        newAnswer[index] = null;
        setUserAnswer(newAnswer);
    }
  };

  if (!currentWord) return <div>Loading...</div>;

  return (
    <div className="flex flex-col items-center p-4 min-h-screen">
       <div className="w-full max-w-lg mb-8 text-center mt-4">
         <h2 className="text-3xl font-black text-gray-800 mb-2 tracking-tight">
             <span className="text-yellow-400 mr-2">🔤</span> Spelling Bee
         </h2>
         <p className="text-gray-400 text-lg font-bold">Tap letters to spell, tap slots to remove</p>
       </div>

       {/* Clue Card */}
       <div className="bg-white p-8 rounded-3xl shadow-xl border-b-[10px] border-yellow-100 mb-10 w-full max-w-md text-center relative overflow-hidden">
         <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-50 rounded-bl-full -mr-4 -mt-4 z-0"></div>
         <span className="text-7xl block mb-4 relative z-10">{currentWord.emoji}</span>
         <h3 className="text-4xl font-black text-gray-800 relative z-10">{currentWord.chinese}</h3>
       </div>

       {/* Answer Slots */}
       <div className="flex flex-wrap justify-center gap-3 mb-10 max-w-3xl px-2">
         {currentWord.english.split('').map((char, idx) => {
            if (char === ' ') {
                return <div key={idx} className="w-6"></div>; // Spacer
            }
            
            const slotItem = userAnswer[idx];
            
            return (
                <button 
                    key={idx}
                    onClick={() => handleAnswerSlotClick(idx)}
                    className={`w-14 h-16 sm:w-16 sm:h-20 flex items-center justify-center text-3xl sm:text-4xl font-black rounded-2xl border-b-[6px] transition-all
                        ${isCorrect 
                            ? 'bg-green-100 border-green-400 text-green-600' 
                            : slotItem 
                                ? 'bg-yellow-100 border-yellow-400 text-yellow-800 hover:bg-red-50 hover:border-red-200 hover:text-red-400' 
                                : 'bg-white border-gray-200 text-gray-300'
                        }
                    `}
                >
                    {slotItem ? slotItem.char : ''}
                </button>
            );
         })}
       </div>

       {/* Scrambled Letters Pool */}
       <div className="flex flex-wrap justify-center gap-4 mb-12 max-w-2xl px-4">
          {pool.map((item) => (
              <button
                key={item.id}
                disabled={item.isUsed || isCorrect}
                onClick={() => handlePoolLetterClick(item)}
                className={`
                    w-16 h-16 rounded-3xl font-black text-3xl border-b-[6px] transition-all transform
                    ${item.isUsed 
                        ? 'opacity-0 scale-50 pointer-events-none' 
                        : 'bg-white text-indigo-600 border-indigo-100 hover:bg-indigo-50 hover:scale-110 active:scale-95 shadow-sm'
                    }
                `}
              >
                  {item.char}
              </button>
          ))}
       </div>

       {/* Controls */}
       <div className="flex gap-4">
           {isCorrect ? (
               <button onClick={pickRandomWord} className="flex items-center gap-2 bg-green-500 text-white px-10 py-5 rounded-full font-black text-xl shadow-lg hover:bg-green-600 animate-pulse hover:scale-105 transition-transform">
                   Next Word <ArrowRight size={28} />
               </button>
           ) : (
               <button onClick={pickRandomWord} className="flex items-center gap-2 bg-gray-100 text-gray-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-200 hover:text-gray-700">
                   <RefreshCw size={24} /> Skip
               </button>
           )}
       </div>
    </div>
  );
};

export default GameSpelling;