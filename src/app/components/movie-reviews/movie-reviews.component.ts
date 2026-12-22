import {
  Component,
  Input,
  OnChanges
} from '@angular/core';

import { DatePipe } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { MovieReviewService } from '../../services/movie-review.service';
import { MovieReview } from '../../models/movie-review.model';

@Component({
  selector: 'app-movie-reviews',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './movie-reviews.component.html',
  styleUrl: './movie-reviews.component.css'
})
export class MovieReviewsComponent implements OnChanges {

  @Input({ required: true })
  movieId!: number;

  @Input()
  movieTitle = '';

  selectedRating = 0;
  reviewText = '';

  error = '';
  success = '';

  readonly stars = [1, 2, 3, 4, 5];

  constructor(public reviewService: MovieReviewService) {}

  ngOnChanges(): void {
    this.loadMyReview();
  }

  get reviews(): MovieReview[] {
    return this.reviewService.getReviewsByMovie(this.movieId);
  }

  get averageRating(): number {
    return this.reviewService.getAverageRating(this.movieId);
  }

  get myReview(): MovieReview | undefined {
    return this.reviewService.getMyReview(this.movieId);
  }

  get reviewCount(): number {
    return this.reviews.length;
  }

  setRating(rating: number): void {
    this.selectedRating = rating;
    this.error = '';
  }

  loadMyReview(): void {
    const existing = this.myReview;

    this.selectedRating = existing?.rating ?? 0;
    this.reviewText = existing?.review ?? '';

    this.error = '';
    this.success = '';
  }

  submitReview(): void {
    this.error = '';
    this.success = '';

    if (this.selectedRating < 1) {
      this.error = 'Please select a star rating.';
      return;
    }

    if (!this.reviewText.trim()) {
      this.error = 'Please write your review.';
      return;
    }

    if (this.reviewText.trim().length > 1000) {
      this.error = 'Review cannot exceed 1000 characters.';
      return;
    }

    const saved = this.reviewService.saveReview(
      this.movieId,
      this.selectedRating,
      this.reviewText
    );

    if (saved) {
      this.success = 'Your review has been saved successfully.';
    } else {
      this.error = 'Unable to save review. Please sign in.';
    }
  }

  deleteReview(): void {
    this.reviewService.deleteMyReview(this.movieId);

    this.selectedRating = 0;
    this.reviewText = '';

    this.error = '';
    this.success = 'Your review has been deleted.';
  }
}