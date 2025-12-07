export enum PageState {
  HOME = 'HOME',
  MATCHING = 'MATCHING',
  SPELLING = 'SPELLING',
  SENTENCE = 'SENTENCE',
  FILL_BLANK = 'FILL_BLANK',
  QUIZ = 'QUIZ'
}

export interface WordItem {
  id: number;
  english: string;
  chinese: string;
  phonetic: string;
  partOfSpeech?: string; // verb, noun, etc. implied
  example: string;
  category: 'outdoor' | 'general';
  emoji: string;
}
