import { Injectable, signal } from '@angular/core';
import { MovieReview } from '../models/movie-review.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class MovieReviewService {

  private readonly STORAGE_KEY = 'marvelverse_movie_reviews';

  private readonly reviewState = signal<MovieReview[]>(
    this.loadReviews()
  );

  readonly reviews = this.reviewState.asReadonly();

  constructor(private authService: AuthService) {}

  private loadReviews(): MovieReview[] {
    try {
      const data = JSON.parse(
        localStorage.getItem(this.STORAGE_KEY) || '[]'
      );

      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  private saveReviews(reviews: MovieReview[]): void {
    localStorage.setItem(
      this.STORAGE_KEY,
      JSON.stringify(reviews)
    );

    this.reviewState.set(reviews);
  }

  getReviewsByMovie(movieId: number): MovieReview[] {
    return this.reviews()
      .filter(review => review.movieId === movieId)
      .sort((a, b) =>
        b.updatedAt.localeCompare(a.updatedAt)
      );
  }

  getMyReview(movieId: number): MovieReview | undefined {
    const username = this.authService.getCurrentUser()
      .trim()
      .toLowerCase();

    if (!username) {
      return undefined;
    }

    return this.reviews().find(review =>
      review.movieId === movieId &&
      review.username.toLowerCase() === username
    );
  }

  saveReview(
    movieId: number,
    rating: number,
    reviewText: string
  ): boolean {

    const username = this.authService.getCurrentUser().trim();

    if (
      !username ||
      !Number.isInteger(movieId) ||
      movieId <= 0 ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5 ||
      !reviewText.trim() ||
      reviewText.trim().length > 1000
    ) {
      return false;
    }

    const existing = this.getMyReview(movieId);
    const now = new Date().toISOString();

    let updated: MovieReview[];

    if (existing) {

      updated = this.reviews().map(item =>
        item.id === existing.id
          ? {
              ...item,
              rating,
              review: reviewText.trim(),
              updatedAt: now
            }
          : item
      );

    } else {

      const newReview: MovieReview = {
        id: crypto.randomUUID(),
        movieId,
        username,
        rating,
        review: reviewText.trim(),
        createdAt: now,
        updatedAt: now
      };

      updated = [...this.reviews(), newReview];
    }

    this.saveReviews(updated);

    return true;
  }

  deleteMyReview(movieId: number): void {
    const review = this.getMyReview(movieId);

    if (!review) {
      return;
    }

    this.saveReviews(
      this.reviews().filter(item => item.id !== review.id)
    );
  }

  getAverageRating(movieId: number): number {
    const reviews = this.getReviewsByMovie(movieId);

    if (!reviews.length) {
      return 0;
    }

    const total = reviews.reduce(
      (sum, review) => sum + review.rating,
      0
    );

    return Math.round((total / reviews.length) * 10) / 10;
  }
}