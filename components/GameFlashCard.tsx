import React, { useState } from 'react';
import { VOCABULARY_LIST } from '../constants';
import { ChevronLeft, ChevronRight, RotateCw, Volume2 } from 'lucide-react';

const GameFlashCard: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const word = VOCABULARY_LIST[currentIndex];

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % VOCABULARY_LIST.length);
    }, 200);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + VOCABULARY_LIST.length) % VOCABULARY_LIST.length);
    }, 200);
  };

  const speak = (e: React.MouseEvent) => {
    e.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(word.english);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 pb-20">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6 flex items-center gap-2">
        <span className="text-3xl">📇</span> Flashcards
      </h2>

      <div className="w-full max-w-md aspect-[4/5] relative cursor-pointer group" onClick={() => setIsFlipped(!isFlipped)}>
        <div className={`card-flip w-full h-full transition-all duration-500 ${isFlipped ? 'flipped' : ''}`}>
          <div className="card-inner shadow-2xl rounded-3xl">
            {/* Front */}
            <div className="card-front bg-white rounded-3xl border-2 border-indigo-100 p-8">
              <span className="absolute top-6 right-6 text-gray-300 font-bold text-4xl opacity-20">{currentIndex + 1}</span>
              <img 
                 src={`https://picsum.photos/seed/${word.id + 'grade3'}/400/300`} 
                 alt="illustration" 
                 className="w-48 h-48 object-cover rounded-2xl mb-6 shadow-md"
               />
              <h3 className="text-3xl font-extrabold text-gray-800 text-center mb-4">{word.english}</h3>
              <p className="text-gray-400 font-mono text-lg">{word.phonetic}</p>
              
              <button 
                onClick={speak}
                className="mt-8 p-4 bg-indigo-100 text-indigo-600 rounded-full hover:bg-indigo-200 hover:scale-110 transition-all shadow-sm"
              >
                <Volume2 size={32} />
              </button>
              <p className="mt-8 text-sm text-gray-400 font-medium animate-pulse">Tap to flip</p>
            </div>

            {/* Back */}
            <div className="card-back bg-indigo-600 rounded-3xl p-8 text-white">
              <h3 className="text-4xl font-bold mb-6">{word.chinese}</h3>
              <div className="w-full h-px bg-indigo-400 my-4"></div>
              <p className="text-xl italic opacity-90">"{word.example}"</p>
              <button className="mt-auto flex items-center gap-2 text-indigo-200 border border-indigo-400 px-4 py-2 rounded-full text-sm">
                <RotateCw size={16} /> Flip Back
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-8 mt-8">
        <button onClick={prevCard} className="p-4 bg-white text-indigo-600 rounded-full shadow-lg hover:bg-indigo-50 active:scale-95 transition-all">
          <ChevronLeft size={32} />
        </button>
        <span className="text-lg font-bold text-indigo-900 bg-white px-6 py-2 rounded-full shadow-sm">
          {currentIndex + 1} / {VOCABULARY_LIST.length}
        </span>
        <button onClick={nextCard} className="p-4 bg-white text-indigo-600 rounded-full shadow-lg hover:bg-indigo-50 active:scale-95 transition-all">
          <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );
};

export default GameFlashCard;