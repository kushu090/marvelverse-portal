import {
  Component,
  Input,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { MarvelMovie } from '../../models/movie.model';
import { MovieService } from '../../services/movie.service';
import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  selector: 'app-related-movies',
  standalone: true,
  imports: [MovieCardComponent],
  templateUrl: './related-movies.component.html',
  styleUrl: './related-movies.component.css'
})
export class RelatedMoviesComponent implements OnChanges {

  @Input({ required: true })
  movie!: MarvelMovie;

  relatedMovies: MarvelMovie[] = [];

  constructor(
    private movieService: MovieService
  ) {}

  ngOnChanges(changes: SimpleChanges): void {

    if (changes['movie'] && this.movie) {
      this.relatedMovies =
        this.movieService.getRelatedMovies(this.movie, 6);
    }
  }
}