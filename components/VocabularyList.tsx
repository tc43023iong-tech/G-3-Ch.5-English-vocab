import React from 'react';
import { VOCABULARY_LIST } from '../constants';

const VocabularyList: React.FC = () => {
  return (
    <div className="pb-32 pt-8 px-4 max-w-6xl mx-auto bg-[#fffbf0] min-h-screen">
      <header className="text-center mb-10 relative">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-32 bg-yellow-200 blur-3xl opacity-30 rounded-full z-0"></div>
        <h1 className="relative z-10 text-4xl font-black text-orange-500 mb-2 tracking-tight drop-shadow-sm">
           Grade 3 Ch.5
        </h1>
        <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-orange-100 relative z-10">
          <span className="text-2xl">🌳</span>
          <p className="text-lg text-gray-600 font-bold">Outdoor Fun</p>
          <span className="text-2xl">🏃</span>
        </div>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {VOCABULARY_LIST.map((word, index) => {
           // Cycle through pastel colors
           const colors = [
             'bg-pink-50 border-pink-200 hover:border-pink-300',
             'bg-blue-50 border-blue-200 hover:border-blue-300',
             'bg-green-50 border-green-200 hover:border-green-300',
             'bg-yellow-50 border-yellow-200 hover:border-yellow-300',
             'bg-purple-50 border-purple-200 hover:border-purple-300'
           ];
           const colorClass = colors[index % colors.length];

           return (
            <div 
              key={word.id} 
              className={`relative rounded-3xl p-6 shadow-sm border-b-[6px] transition-all transform hover:-translate-y-2 hover:shadow-xl group ${colorClass}`}
            >
              {/* Category Badge */}
              <div className="absolute top-4 left-4">
                <span className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-sm ${word.category === 'outdoor' ? 'bg-green-200 text-green-700' : 'bg-orange-200 text-orange-700'}`}>
                  {word.category}
                </span>
              </div>
              
              <div className="flex flex-col items-center mt-6">
                <div className="text-7xl mb-4 transform group-hover:scale-110 transition-transform duration-300 drop-shadow-md">
                  {word.emoji}
                </div>
                
                <h3 className="text-2xl font-black text-gray-800 mb-1 text-center leading-tight">{word.english}</h3>
                <p className="text-sm text-gray-500 font-bold font-mono mb-3 bg-white/50 px-3 py-1 rounded-lg">{word.phonetic}</p>
                <h4 className="text-xl font-bold text-gray-600 mb-4">{word.chinese}</h4>
              </div>

              <div className="bg-white/80 rounded-2xl p-4 text-center border border-white/50">
                <p className="text-md text-gray-700 font-medium leading-relaxed">
                  <span className="text-orange-400 mr-2">●</span>
                  {word.example}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VocabularyList;