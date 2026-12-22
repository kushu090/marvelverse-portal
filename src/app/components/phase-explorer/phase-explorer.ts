import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie.service';
import { MarvelMovie } from '../../models/movie.model';

@Component({
  selector: 'app-phase-explorer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './phase-explorer.html',
  styleUrl: './phase-explorer.css'
})
export class PhaseExplorer implements OnInit {

  phases = [1, 2, 3, 4, 5, 6];

  selectedPhase = 1;

  movies: MarvelMovie[] = [];

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  selectPhase(phase: number): void {
    this.selectedPhase = phase;
    this.loadMovies();
  }

  loadMovies(): void {
    this.movies = this.movieService.getMoviesByPhase(
      this.selectedPhase
    );
  }
}
