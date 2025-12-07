import React, { useState, useEffect } from 'react';
import { VOCABULARY_LIST } from '../constants';
import { CheckCircle, RefreshCw, Star } from 'lucide-react';
import { WordItem } from '../types';

const GameMatching: React.FC = () => {
  const [items, setItems] = useState<WordItem[]>([]);
  const [selectedEnglish, setSelectedEnglish] = useState<number | null>(null);
  const [selectedChinese, setSelectedChinese] = useState<number | null>(null);
  const [matchedIds, setMatchedIds] = useState<number[]>([]);
  const [wrongAttempt, setWrongAttempt] = useState(false);
  const [rightColumnOrder, setRightColumnOrder] = useState<number[]>([]);

  // Initialize game with a random subset, increased to 6 pairs for more challenge
  const initGame = () => {
    const shuffled = [...VOCABULARY_LIST].sort(() => 0.5 - Math.random());
    const subset = shuffled.slice(0, 6);
    setItems(subset);
    
    // Explicitly shuffle the right column logic
    const rightIds = subset.map(i => i.id);
    // Fisher-Yates shuffle for right column visual order
    for (let i = rightIds.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [rightIds[i], rightIds[j]] = [rightIds[j], rightIds[i]];
    }
    setRightColumnOrder(rightIds);

    setMatchedIds([]);
    setSelectedEnglish(null);
    setSelectedChinese(null);
    setWrongAttempt(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleMatch = (type: 'eng' | 'chi', id: number) => {
    if (matchedIds.includes(id)) return;
    setWrongAttempt(false);

    if (type === 'eng') {
      if (selectedEnglish === id) {
        setSelectedEnglish(null); // deselect
      } else {
        setSelectedEnglish(id);
        if (selectedChinese) checkMatch(id, selectedChinese);
      }
    } else {
      if (selectedChinese === id) {
        setSelectedChinese(null); // deselect
      } else {
        setSelectedChinese(id);
        if (selectedEnglish) checkMatch(selectedEnglish, id);
      }
    }
  };

  const checkMatch = (engId: number, chiId: number) => {
    if (engId === chiId) {
      // Match found
      setMatchedIds(prev => [...prev, engId]);
      setSelectedEnglish(null);
      setSelectedChinese(null);
    } else {
      // Wrong match
      setWrongAttempt(true);
      setTimeout(() => {
        setSelectedEnglish(null);
        setSelectedChinese(null);
        setWrongAttempt(false);
      }, 600);
    }
  };

  const isComplete = items.length > 0 && matchedIds.length === items.length;

  return (
    <div className="flex flex-col items-center p-4 pb-32 min-h-screen bg-[#fffbf0]">
       <div className="flex justify-between items-center w-full max-w-4xl mb-8 mt-4">
        <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-3 rounded-2xl">
                <Star className="text-blue-500 fill-current" size={32} />
            </div>
            <h2 className="text-3xl font-black text-gray-800">Mix & Match</h2>
        </div>
        <button onClick={initGame} className="p-4 bg-white border-2 border-gray-100 rounded-2xl text-gray-500 hover:text-blue-500 hover:border-blue-200 transition-all shadow-sm">
          <RefreshCw size={24} strokeWidth={2.5} />
        </button>
      </div>

      {isComplete ? (
        <div className="text-center mt-12 bg-white p-12 rounded-[3rem] shadow-xl border-b-[12px] border-green-100 w-full max-w-lg animate-bounce-slow">
          <div className="text-9xl mb-8">🎉</div>
          <h3 className="text-4xl font-black text-gray-800 mb-4">Awesome!</h3>
          <p className="text-gray-500 text-xl font-bold mb-10">You connected all the pairs!</p>
          <button onClick={initGame} className="w-full py-5 bg-blue-500 text-white rounded-2xl font-black text-2xl shadow-lg hover:bg-blue-600 hover:scale-105 transition-all">
            Play Again
          </button>
        </div>
      ) : (
        <div className="flex w-full max-w-6xl gap-6 sm:gap-10 md:gap-16">
          {/* Left Column (English + Emoji) */}
          <div className="flex-1 flex flex-col gap-4">
            {items.map((word) => {
              const isMatched = matchedIds.includes(word.id);
              const isSelected = selectedEnglish === word.id;
              const isError = isSelected && wrongAttempt;
              
              return (
                <button
                  key={`eng-${word.id}`}
                  disabled={isMatched}
                  onClick={() => handleMatch('eng', word.id)}
                  className={`
                    w-full px-6 py-6 rounded-3xl border-b-[6px] text-left transition-all duration-200 flex items-center gap-4 relative overflow-hidden
                    ${isMatched 
                      ? 'bg-green-50 border-green-200 text-green-400 opacity-50 scale-95' 
                      : isError
                        ? 'bg-red-50 border-red-300 text-red-500 shake'
                        : isSelected
                          ? 'bg-blue-50 border-blue-400 text-blue-800 scale-105 shadow-md z-10'
                          : 'bg-white border-gray-200 text-gray-700 hover:border-blue-200 hover:-translate-y-1'
                    }
                  `}
                >
                  <span className="text-4xl">{word.emoji}</span>
                  <span className="font-black text-xl sm:text-2xl truncate">{word.english}</span>
                  {isMatched && <CheckCircle className="ml-auto" size={28} />}
                </button>
              );
            })}
          </div>

          {/* Right Column (Chinese) */}
          <div className="flex-1 flex flex-col gap-4">
            {rightColumnOrder.map((id) => {
              const word = items.find(i => i.id === id);
              if (!word) return null;
              
              const isMatched = matchedIds.includes(word.id);
              const isSelected = selectedChinese === word.id;
              const isError = isSelected && wrongAttempt;

              return (
                <button
                  key={`chi-${word.id}`}
                  disabled={isMatched}
                  onClick={() => handleMatch('chi', word.id)}
                  className={`
                    w-full px-6 py-6 rounded-3xl border-b-[6px] text-center transition-all duration-200 flex items-center justify-center relative
                    ${isMatched 
                      ? 'bg-green-50 border-green-200 text-green-400 opacity-50 scale-95' 
                      : isError
                        ? 'bg-red-50 border-red-300 text-red-500 shake'
                        : isSelected
                          ? 'bg-blue-50 border-blue-400 text-blue-800 scale-105 shadow-md z-10'
                          : 'bg-white border-gray-200 text-gray-700 hover:border-blue-200 hover:-translate-y-1'
                    }
                  `}
                >
                  <span className="font-black text-xl sm:text-2xl">{word.chinese}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
      
      <style>{`
        .shake { animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both; }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
        .animate-bounce-slow {
           animation: bounce 2s infinite;
        }
      `}</style>
    </div>
  );
};

export default GameMatching;