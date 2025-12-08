import React, { useState, useEffect } from 'react';
import { VOCABULARY_LIST } from '../constants';
import { WordItem } from '../types';
import { ArrowRight, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

const GameFillBlank: React.FC = () => {
  const [deck, setDeck] = useState<WordItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [options, setOptions] = useState<WordItem[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Initialize game with full shuffled vocabulary list (25 items)
  const initGame = () => {
    const shuffled = [...VOCABULARY_LIST].sort(() => 0.5 - Math.random());
    setDeck(shuffled);
    setCurrentIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
  };

  useEffect(() => {
    initGame();
  }, []);

  // Prepare round when index or deck changes
  useEffect(() => {
    if (deck.length === 0 || currentIndex >= deck.length) return;

    const currentWord = deck[currentIndex];
    
    // Generate options: 3 distractors + correct one
    const distractors = VOCABULARY_LIST
        .filter(w => w.id !== currentWord.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
    
    const allOptions = [...distractors, currentWord].sort(() => 0.5 - Math.random());
    setOptions(allOptions);
    setSelectedOption(null);
  }, [currentIndex, deck]);

  const handleSelect = (optionId: number) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(optionId);
    
    const currentWord = deck[currentIndex];
    if (currentWord && optionId === currentWord.id) {
        setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < deck.length - 1) {
        setCurrentIndex(prev => prev + 1);
    } else {
        setShowResult(true);
    }
  };

  if (showResult) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] p-6 text-center bg-[#fffbf0]">
            <div className="text-9xl mb-6">{score >= 20 ? '🏆' : score >= 13 ? '👍' : '🌱'}</div>
            <h2 className="text-4xl font-black text-indigo-800 mb-4">Complete!</h2>
            <p className="text-2xl text-gray-600 mb-10 font-bold">You got <span className="text-indigo-600 text-5xl">{score}</span> / {deck.length}</p>
            <button onClick={initGame} className="flex items-center gap-3 px-10 py-5 bg-indigo-500 text-white rounded-[2rem] font-black text-xl hover:bg-indigo-600 shadow-xl hover:scale-105 transition-all">
                <RefreshCw size={28} /> Play Again
            </button>
        </div>
    );
  }

  if (deck.length === 0) return null;

  const currentWord = deck[currentIndex];
  // Create sentence with blank
  // We use regex to replace the english word with a blank line
  const sentenceWithBlank = currentWord.example.replace(new RegExp(currentWord.english, 'gi'), '_______');

  return (
    <div className="flex flex-col items-center p-4 pb-32 min-h-screen bg-[#fffbf0]">
        <div className="flex justify-between items-center w-full max-w-3xl mb-8 mt-4">
            <h2 className="text-3xl font-black text-gray-800 flex items-center gap-3">
                <span className="text-indigo-500">✏️</span> Fill in
            </h2>
            <span className="bg-white border-2 border-indigo-50 text-indigo-500 px-6 py-2 rounded-full text-lg font-black shadow-sm">
              {currentIndex + 1} / {deck.length}
            </span>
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
                    onClick={handleNext} 
                    className="flex items-center gap-3 px-10 py-5 bg-indigo-500 text-white rounded-full font-black text-xl shadow-xl hover:bg-indigo-600 hover:scale-105 transition-all animate-bounce-short"
                >
                    {currentIndex < deck.length - 1 ? 'Next Question' : 'Finish'} <ArrowRight size={28} />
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