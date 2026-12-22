import {
  Component,
  OnDestroy
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  MarvelQuizCategory,
  MarvelQuizQuestion,
  MarvelQuizResult,
  MarvelQuizAnswer
} from '../../models/marvel-quiz.model';

import { MARVEL_QUIZ_QUESTIONS } from '../../data/marvel-quiz.data';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-marvel-trivia-arena',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './marvel-trivia-arena.component.html',
  styleUrl: './marvel-trivia-arena.component.css'
})
export class MarvelTriviaArenaComponent implements OnDestroy {

  readonly categories: MarvelQuizCategory[] = [
    'Iron Man',
    'Avengers',
    'Infinity Saga',
    'Multiverse Saga',
    'Characters',
    'Infinity Stones'
  ];

  readonly QUESTION_TIME = 20;

  selectedCategory: MarvelQuizCategory | null = null;

  questions: MarvelQuizQuestion[] = [];
  answers: MarvelQuizAnswer[] = [];

  currentQuestionIndex = 0;
  timeLeft = this.QUESTION_TIME;

  quizStarted = false;
  quizCompleted = false;

  selectedAnswer: number | null = null;
  answerSubmitted = false;

  private timerId: ReturnType<typeof setInterval> | null = null;

  private readonly STORAGE_KEY = 'marvelverse_quiz_results';

  constructor(public authService: AuthService) {}

  get username(): string {
    return this.authService.getCurrentUser() || 'Marvel Fan';
  }

  get currentQuestion(): MarvelQuizQuestion | undefined {
    return this.questions[this.currentQuestionIndex];
  }

  get progressPercentage(): number {
    if (this.questions.length === 0) {
      return 0;
    }

    return Math.round(
      (this.currentQuestionIndex / this.questions.length) * 100
    );
  }

  get score(): number {
    return this.answers.filter(answer => answer.isCorrect).length;
  }

  get percentage(): number {
    if (this.questions.length === 0) {
      return 0;
    }

    return Math.round(
      (this.score / this.questions.length) * 100
    );
  }

  get results(): MarvelQuizResult[] {
    try {
      const stored = JSON.parse(
        localStorage.getItem(this.STORAGE_KEY) || '[]'
      );

      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  }

  get myResults(): MarvelQuizResult[] {
    return this.results.filter(result =>
      result.username.toLowerCase() === this.username.toLowerCase()
    );
  }

  get leaderboard(): MarvelQuizResult[] {
    return [...this.results]
      .sort((a, b) =>
        b.percentage - a.percentage ||
        b.score - a.score ||
        a.completedAt.localeCompare(b.completedAt)
      )
      .slice(0, 10);
  }

  startQuiz(category: MarvelQuizCategory): void {
    this.stopTimer();

    this.selectedCategory = category;

    this.questions = MARVEL_QUIZ_QUESTIONS.filter(
      question => question.category === category
    );

    this.answers = [];
    this.currentQuestionIndex = 0;
    this.timeLeft = this.QUESTION_TIME;

    this.selectedAnswer = null;
    this.answerSubmitted = false;

    this.quizStarted = true;
    this.quizCompleted = false;

    this.startTimer();
  }

  selectAnswer(index: number): void {
    if (this.answerSubmitted || this.quizCompleted) {
      return;
    }

    this.selectedAnswer = index;
  }

  submitAnswer(): void {
    if (this.answerSubmitted || !this.currentQuestion) {
      return;
    }

    this.stopTimer();

    const correct =
      this.selectedAnswer === this.currentQuestion.correctAnswer;

    this.answers.push({
      question: this.currentQuestion,
      selectedAnswer: this.selectedAnswer,
      isCorrect: correct
    });

    this.answerSubmitted = true;
  }

  nextQuestion(): void {
    if (!this.answerSubmitted) {
      return;
    }

    if (this.currentQuestionIndex < this.questions.length - 1) {

      this.currentQuestionIndex++;
      this.selectedAnswer = null;
      this.answerSubmitted = false;

      this.timeLeft = this.QUESTION_TIME;

      this.startTimer();

    } else {
      this.finishQuiz();
    }
  }

  private startTimer(): void {
    this.stopTimer();

    this.timerId = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
      }

      if (this.timeLeft === 0) {
        this.submitAnswer();
      }
    }, 1000);
  }

  private stopTimer(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private finishQuiz(): void {
    this.stopTimer();

    this.quizStarted = false;
    this.quizCompleted = true;

    if (!this.selectedCategory) {
      return;
    }

    const result: MarvelQuizResult = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      username: this.username,
      category: this.selectedCategory,
      score: this.score,
      totalQuestions: this.questions.length,
      percentage: this.percentage,
      completedAt: new Date().toISOString()
    };

    const updatedResults = [...this.results, result];

    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(updatedResults)
    );
  }

  restartQuiz(): void {
    if (this.selectedCategory) {
      this.startQuiz(this.selectedCategory);
    }
  }

  backToCategories(): void {
    this.stopTimer();

    this.quizStarted = false;
    this.quizCompleted = false;

    this.selectedCategory = null;
    this.questions = [];
    this.answers = [];
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }
}