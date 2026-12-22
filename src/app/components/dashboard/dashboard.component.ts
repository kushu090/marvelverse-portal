import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { MovieService } from '../../services/movie.service';
import { WatchlistService } from '../../services/watchlist.service';
import { MarvelMovie } from '../../models/movie.model';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, MovieCardComponent],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent {

  featured: MarvelMovie[] = [];
  heroPosters: string[] = [];

  phases = [1, 2, 3, 4, 5, 6];

  constructor(
    public movies: MovieService,
    public list: WatchlistService
  ) {
    this.featured = this.movies.all().slice(-7).reverse();

    this.heroPosters = this.movies
      .all()
      .map(movie => movie.poster)
      .filter((poster): poster is string => !!poster);
  }
}