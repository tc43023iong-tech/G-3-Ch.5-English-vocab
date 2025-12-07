import React, { useState, useEffect } from 'react';
import { VOCABULARY_LIST } from '../constants';
import { WordItem } from '../types';
import { ArrowRight, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

const GameFillBlank: React.FC = () => {
  const [currentWord, setCurrentWord] = useState<WordItem | null>(null);
  const [options, setOptions] = useState<WordItem[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);

  const initGame = () => {
    // Pick a word
    const random = VOCABULARY_LIST[Math.floor(Math.random() * VOCABULARY_LIST.length)];
    setCurrentWord(random);
    
    // Generate options: 3 distractors + correct one
    const distractors = VOCABULARY_LIST
        .filter(w => w.id !== random.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
    
    const allOptions = [...distractors, random].sort(() => 0.5 - Math.random());
    setOptions(allOptions);
    setSelectedOption(null);
    setIsCorrect(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleSelect = (optionId: number) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(optionId);
    if (currentWord && optionId === currentWord.id) {
        setIsCorrect(true);
    }
  };

  if (!currentWord) return null;

  // Create sentence with blank
  const parts = currentWord.example.split(new RegExp(`(${currentWord.english})`, 'gi'));
  // If the regex split doesn't work (e.g. slight case mismatch not caught or punctuation attached), we can try a simpler replace
  const sentenceWithBlank = currentWord.example.replace(new RegExp(currentWord.english, 'gi'), '_______');

  return (
    <div className="flex flex-col items-center p-4 pb-32 min-h-screen bg-[#fffbf0]">
        <div className="flex justify-between items-center w-full max-w-3xl mb-8 mt-4">
            <h2 className="text-3xl font-black text-gray-800 flex items-center gap-3">
                <span className="text-indigo-500">✏️</span> Fill in
            </h2>
            <button onClick={initGame} className="p-3 bg-white border-2 border-gray-100 rounded-2xl text-gray-400 hover:text-indigo-500 hover:border-indigo-200">
                <RefreshCw size={24} strokeWidth={2.5} />
            </button>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border-b-[10px] border-indigo-100 w-full max-w-3xl text-center mb-12 relative mt-10">
            <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-8xl drop-shadow-sm">
                {currentWord.emoji}
            </div>
            
            <p className="text-3xl sm:text-4xl font-bold text-gray-700 leading-normal mt-10 mb-6">
                {sentenceWithBlank}
            </p>
            <p className="text-gray-400 font-bold text-lg bg-gray-50 inline-block px-4 py-2 rounded-xl">
                ({currentWord.chinese})
            </p>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-3xl">
            {options.map((option) => {
                const isSelected = selectedOption === option.id;
                const isTarget = currentWord.id === option.id;
                
                // Styles
                let containerClass = "bg-white border-gray-200 text-gray-600 hover:border-indigo-300 hover:text-indigo-600";
                if (selectedOption !== null) {
                    if (isTarget) containerClass = "bg-green-100 border-green-400 text-green-700 ring-4 ring-green-100";
                    else if (isSelected) containerClass = "bg-red-100 border-red-400 text-red-700 opacity-80";
                    else containerClass = "bg-gray-50 border-gray-100 text-gray-300 opacity-50";
                }

                return (
                    <button
                        key={option.id}
                        onClick={() => handleSelect(option.id)}
                        disabled={selectedOption !== null}
                        className={`p-6 rounded-3xl border-b-[6px] font-black text-2xl transition-all duration-200 flex items-center justify-between ${containerClass}`}
                    >
                        <span>{option.english}</span>
                        {selectedOption !== null && isTarget && <CheckCircle size={32} />}
                        {isSelected && !isTarget && <XCircle size={32} />}
                    </button>
                );
            })}
        </div>

        {/* Next Button */}
        <div className="mt-auto pt-10">
            {selectedOption !== null && (
                <button 
                    onClick={initGame} 
                    className="flex items-center gap-3 px-10 py-5 bg-indigo-500 text-white rounded-full font-black text-xl shadow-xl hover:bg-indigo-600 hover:scale-105 transition-all animate-bounce-short"
                >
                    Next Question <ArrowRight size={28} />
                </button>
            )}
        </div>
        
        <style>{`
            @keyframes bounceShort {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-5px); }
            }
            .animate-bounce-short {
                animation: bounceShort 1s infinite;
            }
        `}</style>
    </div>
  );
};

export default GameFillBlank;