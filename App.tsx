import React, { useState } from 'react';
import { PageState } from './types';
import Navigation from './components/Navigation';
import VocabularyList from './components/VocabularyList';
import GameMatching from './components/GameMatching';
import GameSpelling from './components/GameSpelling';
import GameQuiz from './components/GameQuiz';
import GameSentenceBuilder from './components/GameSentenceBuilder';
import GameFillBlank from './components/GameFillBlank';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageState>(PageState.HOME);

  const renderContent = () => {
    switch (currentPage) {
      case PageState.HOME:
        return <VocabularyList />;
      case PageState.MATCHING:
        return <GameMatching />;
      case PageState.SPELLING:
        return <GameSpelling />;
      case PageState.SENTENCE:
        return <GameSentenceBuilder />;
      case PageState.FILL_BLANK:
        return <GameFillBlank />;
      case PageState.QUIZ:
        return <GameQuiz />;
      default:
        return <VocabularyList />;
    }
  };

  return (
    <div className="min-h-screen bg-[#fffbf0] font-sans text-gray-800 selection:bg-orange-200">
      <main className="w-full">
        {renderContent()}
      </main>
      <Navigation currentPage={currentPage} setPage={setCurrentPage} />
    </div>
  );
};

export default App;