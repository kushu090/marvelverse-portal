import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { MovieService } from '../../services/movie.service';
import { MarvelMovie } from '../../models/movie.model';
import { MovieCardComponent } from '../movie-card/movie-card.component';

type MovieStatus = 'All' | 'Released' | 'Upcoming';

type SortOption =
  | 'newest'
  | 'oldest'
  | 'title-asc'
  | 'title-desc'
  | 'phase';

@Component({
  selector: 'app-advanced-search',
  standalone: true,
  imports: [
    FormsModule,
    MovieCardComponent
  ],
  templateUrl: './advanced-search.component.html',
  styleUrl: './advanced-search.component.css'
})
export class AdvancedSearchComponent {

  // Search input
  searchTerm: string = '';

  // Filter selections
  selectedPhase: number = 0;
  selectedYear: number = 0;
  selectedDirector: string = 'All';
  selectedStatus: MovieStatus = 'All';

  // Sorting
  sortBy: SortOption = 'newest';

  // Available MCU phases
  readonly phases: number[] = [1, 2, 3, 4, 5, 6];

  // All locally seeded movies
  readonly allMovies: MarvelMovie[];

  constructor(
    private movieService: MovieService
  ) {
    this.allMovies = this.movieService.all();
  }

  /**
   * Get unique release years.
   * Sorted from newest to oldest.
   */
  get years(): number[] {
    return [
      ...new Set(
        this.allMovies.map((movie: MarvelMovie) => movie.year)
      )
    ].sort((a: number, b: number) => b - a);
  }

  /**
   * Get unique directors.
   */
  get directors(): string[] {
    return [
      ...new Set(
        this.allMovies.map(
          (movie: MarvelMovie) => movie.director
        )
      )
    ].sort((a: string, b: string) => a.localeCompare(b));
  }

  /**
   * Filter and sort movies.
   * Automatically recalculated when filters change.
   */
  get filteredMovies(): MarvelMovie[] {

    const query = this.searchTerm.trim().toLowerCase();

    const results: MarvelMovie[] = this.allMovies.filter(
      (movie: MarvelMovie) => {

        // Search by movie title, director or character
        const matchesSearch: boolean =
          query.length === 0 ||
          movie.title.toLowerCase().includes(query) ||
          movie.director.toLowerCase().includes(query) ||
          movie.characters.some((character: string) =>
            character.toLowerCase().includes(query)
          );

        // Filter by MCU phase
        const matchesPhase: boolean =
          this.selectedPhase === 0 ||
          movie.phase === this.selectedPhase;

        // Filter by release year
        const matchesYear: boolean =
          this.selectedYear === 0 ||
          movie.year === this.selectedYear;

        // Filter by director
        const matchesDirector: boolean =
          this.selectedDirector === 'All' ||
          movie.director === this.selectedDirector;

        // Filter by release status
        const matchesStatus: boolean =
          this.selectedStatus === 'All' ||
          movie.status === this.selectedStatus;

        return (
          matchesSearch &&
          matchesPhase &&
          matchesYear &&
          matchesDirector &&
          matchesStatus
        );
      }
    );

    // Sort the filtered results
    return results.sort(
      (a: MarvelMovie, b: MarvelMovie): number => {

        switch (this.sortBy) {

          case 'newest':
            return b.year - a.year || b.id - a.id;

          case 'oldest':
            return a.year - b.year || a.id - b.id;

          case 'title-asc':
            return a.title.localeCompare(b.title);

          case 'title-desc':
            return b.title.localeCompare(a.title);

          case 'phase':
            return a.phase - b.phase || a.id - b.id;

          default:
            return 0;
        }
      }
    );
  }

  /**
   * Total number of MCU movies in seed data.
   */
  get totalMovies(): number {
    return this.allMovies.length;
  }

  /**
   * Number of movies matching current filters.
   */
  get filteredCount(): number {
    return this.filteredMovies.length;
  }

  /**
   * Reset all filters to their defaults.
   */
  resetFilters(): void {
    this.searchTerm = '';
    this.selectedPhase = 0;
    this.selectedYear = 0;
    this.selectedDirector = 'All';
    this.selectedStatus = 'All';
    this.sortBy = 'newest';
  }
}