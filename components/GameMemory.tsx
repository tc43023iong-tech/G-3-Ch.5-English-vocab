import React, { useState, useEffect } from 'react';
import { VOCABULARY_LIST } from '../constants';
import { WordItem } from '../types';
import { RefreshCw } from 'lucide-react';

interface Card {
  id: string; // unique instance id
  wordId: number;
  content: string; // Text to display
  type: 'english' | 'chinese';
  isFlipped: boolean;
  isMatched: boolean;
}

const GameMemory: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<Card[]>([]);
  const [moves, setMoves] = useState(0);

  const initGame = () => {
    // Pick 6 random pairs for a 3x4 grid
    const subset = [...VOCABULARY_LIST].sort(() => 0.5 - Math.random()).slice(0, 6);
    
    let deck: Card[] = [];
    subset.forEach(word => {
        deck.push({ id: `eng-${word.id}`, wordId: word.id, content: word.english, type: 'english', isFlipped: false, isMatched: false });
        deck.push({ id: `chi-${word.id}`, wordId: word.id, content: word.chinese, type: 'chinese', isFlipped: false, isMatched: false });
    });

    // Shuffle deck
    deck.sort(() => 0.5 - Math.random());
    setCards(deck);
    setFlippedCards([]);
    setMoves(0);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (clickedCard: Card) => {
    if (clickedCard.isFlipped || clickedCard.isMatched || flippedCards.length >= 2) return;

    const newCards = cards.map(c => c.id === clickedCard.id ? { ...c, isFlipped: true } : c);
    setCards(newCards);
    
    const newFlipped = [...flippedCards, clickedCard];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
        setMoves(m => m + 1);
        checkForMatch(newFlipped, newCards);
    }
  };

  const checkForMatch = (currentFlipped: Card[], currentCards: Card[]) => {
      const [card1, card2] = currentFlipped;
      if (card1.wordId === card2.wordId) {
          // Match
          setTimeout(() => {
            setCards(prev => prev.map(c => 
                (c.id === card1.id || c.id === card2.id) 
                ? { ...c, isMatched: true, isFlipped: true } 
                : c
            ));
            setFlippedCards([]);
          }, 500);
      } else {
          // No match
          setTimeout(() => {
            setCards(prev => prev.map(c => 
                (c.id === card1.id || c.id === card2.id) 
                ? { ...c, isFlipped: false } 
                : c
            ));
            setFlippedCards([]);
          }, 1000);
      }
  };

  return (
    <div className="flex flex-col items-center p-4 min-h-screen">
      <div className="flex justify-between items-center w-full max-w-lg mb-6">
        <h2 className="text-2xl font-bold text-indigo-700">🧠 Memory</h2>
        <div className="flex items-center gap-4">
            <span className="text-indigo-600 font-bold bg-indigo-100 px-3 py-1 rounded-lg">Moves: {moves}</span>
            <button onClick={initGame} className="p-2 bg-gray-200 rounded-full hover:bg-gray-300">
                <RefreshCw size={20} />
            </button>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 w-full max-w-2xl">
        {cards.map((card) => (
            <div 
                key={card.id} 
                onClick={() => handleCardClick(card)}
                className={`aspect-[3/4] cursor-pointer perspective-1000`}
            >
                <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${card.isFlipped ? 'rotate-y-180' : ''}`}>
                    {/* Back of card (Face Down) */}
                    <div className={`absolute w-full h-full bg-indigo-500 rounded-xl backface-hidden flex items-center justify-center border-4 border-white shadow-md
                        ${card.isFlipped ? 'invisible' : 'visible'}
                    `}>
                        <span className="text-3xl opacity-50">?</span>
                    </div>

                    {/* Front of card (Face Up) */}
                    <div className={`absolute w-full h-full bg-white rounded-xl backface-hidden rotate-y-180 flex items-center justify-center p-2 text-center shadow-lg border-2
                        ${card.isMatched ? 'border-green-400 bg-green-50' : 'border-indigo-200'}
                    `}>
                        <span className={`font-bold ${card.type === 'english' ? 'text-sm sm:text-base' : 'text-lg sm:text-xl'} text-indigo-900`}>
                            {card.content}
                        </span>
                    </div>
                </div>
            </div>
        ))}
      </div>
      
      <style>{`
        .rotate-y-180 { transform: rotateY(180deg); }
        .perspective-1000 { perspective: 1000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
      `}</style>
    </div>
  );
};

export default GameMemory;