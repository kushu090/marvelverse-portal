export type MarvelQuizCategory =
  | 'Iron Man'
  | 'Avengers'
  | 'Infinity Saga'
  | 'Multiverse Saga'
  | 'Characters'
  | 'Infinity Stones';

export interface MarvelQuizQuestion {
  id: number;
  category: MarvelQuizCategory;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface MarvelQuizResult {
  id: string;
  username: string;
  category: MarvelQuizCategory;
  score: number;
  totalQuestions: number;
  percentage: number;
  completedAt: string;
}

export interface MarvelQuizAnswer {
  question: MarvelQuizQuestion;
  selectedAnswer: number | null;
  isCorrect: boolean;
}