import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { WatchlistService } from '../../services/watchlist.service';
import { MarvelMovie } from '../../models/movie.model';
import { MovieTrailerComponent } from '../movie-trailer/movie-trailer.component';
import { RelatedMoviesComponent } from '../related-movies/related-movies.component';
import { OnInit } from '@angular/core';
import { MovieReviewsComponent }
  from '../movie-reviews/movie-reviews.component';
@Component({
  selector: 'app-movie-details',
  standalone: true,
  imports: [RouterLink,  MovieTrailerComponent, RelatedMoviesComponent, MovieReviewsComponent],
  templateUrl: './movie-details.component.html'
})
export class MovieDetailsComponent implements OnInit {

  movie: MarvelMovie | undefined;

  constructor(
    private route: ActivatedRoute,
    private movies: MovieService,
    public list: WatchlistService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.movie = this.movies.byId(id);
    });
  }
}