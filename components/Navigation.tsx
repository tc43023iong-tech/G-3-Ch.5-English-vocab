import React from 'react';
import { PageState } from '../types';
import { BookOpen, Puzzle, Type, HelpCircle, MessageSquarePlus, Edit3 } from 'lucide-react';

interface NavigationProps {
  currentPage: PageState;
  setPage: (page: PageState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, setPage }) => {
  const navItems = [
    { id: PageState.HOME, icon: BookOpen, label: "Learn", color: "text-pink-500" },
    { id: PageState.MATCHING, icon: Puzzle, label: "Match", color: "text-blue-500" },
    { id: PageState.SPELLING, icon: Type, label: "Spell", color: "text-yellow-500" },
    { id: PageState.SENTENCE, icon: MessageSquarePlus, label: "Build", color: "text-green-500" },
    { id: PageState.FILL_BLANK, icon: Edit3, label: "Fill", color: "text-indigo-500" },
    { id: PageState.QUIZ, icon: HelpCircle, label: "Quiz", color: "text-purple-500" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t-2 border-orange-100 shadow-2xl pb-safe z-50 rounded-t-3xl">
      <div className="flex justify-around items-center max-w-4xl mx-auto px-1 py-3">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={`flex flex-col items-center p-2 rounded-2xl transition-all duration-300 ${
              currentPage === item.id
                ? 'bg-orange-50 transform -translate-y-2 shadow-sm scale-110'
                : 'hover:bg-gray-50'
            }`}
          >
            <div className={`${currentPage === item.id ? item.color : 'text-gray-400'}`}>
              <item.icon size={24} strokeWidth={currentPage === item.id ? 3 : 2.5} />
            </div>
            <span className={`text-[9px] font-black mt-1 tracking-wide ${currentPage === item.id ? 'text-gray-800' : 'text-gray-400'}`}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Navigation;