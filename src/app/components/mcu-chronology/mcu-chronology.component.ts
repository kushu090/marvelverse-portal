import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { MovieService } from '../../services/movie.service';
import { WatchlistService } from '../../services/watchlist.service';

import { MarvelMovie } from '../../models/movie.model';
import { MCU_STORY_ORDER } from '../../data/mcu-chronology.data';

type TimelineOrder = 'release' | 'story';
type SagaFilter = 'All' | 'Infinity' | 'Multiverse';

@Component({
  selector: 'app-mcu-chronology',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './mcu-chronology.component.html',
  styleUrl: './mcu-chronology.component.css'
})
export class McuChronologyComponent {

  selectedOrder: TimelineOrder = 'release';
  selectedSaga: SagaFilter = 'All';
  selectedPhase = 0;

  readonly phases = [1, 2, 3, 4, 5, 6];

  constructor(
    public movieService: MovieService,
    public watchlistService: WatchlistService
  ) {}

  get movies(): MarvelMovie[] {

    let results = this.movieService.all();

    if (this.selectedSaga === 'Infinity') {
      results = results.filter(movie => movie.phase <= 3);
    }

    if (this.selectedSaga === 'Multiverse') {
      results = results.filter(movie => movie.phase >= 4);
    }

    if (this.selectedPhase > 0) {
      results = results.filter(
        movie => movie.phase === this.selectedPhase
      );
    }

    if (this.selectedOrder === 'release') {
      return results.sort(
        (a, b) => a.year - b.year || a.id - b.id
      );
    }

    return results.sort((a, b) => {
      const orderA = MCU_STORY_ORDER[a.title];
      const orderB = MCU_STORY_ORDER[b.title];

      if (orderA !== undefined && orderB !== undefined) {
        return orderA - orderB;
      }

      if (orderA !== undefined) return -1;
      if (orderB !== undefined) return 1;

      return a.year - b.year || a.id - b.id;
    });
  }

  get watchedCount(): number {
    return this.movies.filter(movie =>
      this.watchlistService.watched().includes(movie.id)
    ).length;
  }

  get progressPercentage(): number {
    return this.movies.length > 0
      ? Math.round(
          this.watchedCount / this.movies.length * 100
        )
      : 0;
  }

  toggleWatched(id: number): void {
    this.watchlistService.toggleWatched(id);
  }

  resetFilters(): void {
    this.selectedOrder = 'release';
    this.selectedSaga = 'All';
    this.selectedPhase = 0;
  }
}