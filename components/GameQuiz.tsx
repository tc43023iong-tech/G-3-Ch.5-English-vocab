import React, { useState } from 'react';
import { VOCABULARY_LIST } from '../constants';
import { Check, X, RefreshCw } from 'lucide-react';

const GameQuiz: React.FC = () => {
  const [score, setScore] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  
  // Prepare quiz deck (shuffled words) - removed slice(0,10) to include all words
  const [quizDeck, setQuizDeck] = useState(() => [...VOCABULARY_LIST].sort(() => 0.5 - Math.random()));

  // Generate options for current question
  const currentQuestion = quizDeck[currentIndex];
  
  // Generate 3 wrong answers + 1 right answer
  const [options, setOptions] = useState<any[]>([]);

  React.useEffect(() => {
     if (!currentQuestion) return;
     const wrong = VOCABULARY_LIST
        .filter(w => w.id !== currentQuestion.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
     
     const allOptions = [...wrong, currentQuestion].sort(() => 0.5 - Math.random());
     setOptions(allOptions);
     setSelectedOption(null);
  }, [currentIndex, quizDeck]);

  const handleOptionClick = (wordId: number) => {
    if (selectedOption !== null) return; // Prevent double click
    
    setSelectedOption(wordId);
    if (wordId === currentQuestion.id) {
        setScore(s => s + 1);
    } 

    setTimeout(() => {
        if (currentIndex < quizDeck.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            setShowResult(true);
        }
    }, 1200);
  };

  const restart = () => {
    setQuizDeck([...VOCABULARY_LIST].sort(() => 0.5 - Math.random()));
    setCurrentIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
  };

  if (showResult) {
      return (
          <div className="flex flex-col items-center justify-center min-h-[70vh] p-6 text-center">
              <div className="text-9xl mb-6">{score >= quizDeck.length * 0.8 ? '🏆' : score >= quizDeck.length * 0.5 ? '👍' : '🌱'}</div>
              <h2 className="text-4xl font-black text-indigo-800 mb-4">Quiz Complete!</h2>
              <p className="text-2xl text-gray-600 mb-10 font-bold">You got <span className="text-indigo-600 text-5xl">{score}</span> / {quizDeck.length}</p>
              <button onClick={restart} className="flex items-center gap-3 px-10 py-5 bg-indigo-500 text-white rounded-[2rem] font-black text-xl hover:bg-indigo-600 shadow-xl hover:scale-105 transition-all">
                  <RefreshCw size={28} /> Try Again
              </button>
          </div>
      );
  }

  return (
    <div className="flex flex-col items-center p-4 min-h-screen max-w-3xl mx-auto">
      <div className="w-full flex justify-between items-center mb-8 mt-4">
          <h2 className="text-3xl font-black text-indigo-800 tracking-tight">⚡ Speed Quiz</h2>
          <span className="bg-white border-2 border-indigo-50 text-indigo-500 px-6 py-2 rounded-full text-lg font-black shadow-sm">
              {currentIndex + 1} / {quizDeck.length}
          </span>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-xl p-10 w-full text-center border-b-[10px] border-indigo-50 mb-10 relative mt-4">
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-indigo-100 text-indigo-600 px-6 py-2 rounded-full text-sm font-black uppercase tracking-widest border-4 border-white">
              Translate
          </div>
          <h3 className="text-5xl font-black text-gray-800 mb-3 leading-tight">{currentQuestion.english}</h3>
          <p className="text-gray-400 font-mono font-bold bg-gray-50 inline-block px-4 py-2 text-xl rounded-xl">{currentQuestion.phonetic}</p>
      </div>

      <div className="grid grid-cols-1 gap-4 w-full">
          {options.map((option) => {
              const isSelected = selectedOption === option.id;
              const isCorrect = option.id === currentQuestion.id;
              
              let btnClass = "bg-white border-b-[6px] border-gray-200 text-gray-600 hover:border-indigo-200 hover:-translate-y-1";
              if (selectedOption !== null) {
                  if (isCorrect) btnClass = "bg-green-100 border-b-[6px] border-green-400 text-green-700";
                  else if (isSelected) btnClass = "bg-red-100 border-b-[6px] border-red-400 text-red-700";
                  else btnClass = "bg-gray-50 border-gray-100 text-gray-300 opacity-50"; 
              }

              return (
                  <button
                    key={option.id}
                    onClick={() => handleOptionClick(option.id)}
                    className={`p-6 rounded-3xl text-3xl font-black transition-all duration-200 flex justify-between items-center ${btnClass}`}
                    disabled={selectedOption !== null}
                  >
                      <span>{option.chinese}</span>
                      {selectedOption !== null && isCorrect && <Check size={36} />}
                      {isSelected && !isCorrect && <X size={36} />}
                  </button>
              );
          })}
      </div>
    </div>
  );
};

export default GameQuiz;