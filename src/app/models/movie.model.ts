export interface MarvelMovie {
  id: number;
  title: string;
  phase: number;
  year: number;
  director: string;
  characters: string[];
  synopsis: string;
  status: 'Released' | 'Upcoming';
  storyOrder: number;
  poster?: string;
  trailerUrl?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: number;
}