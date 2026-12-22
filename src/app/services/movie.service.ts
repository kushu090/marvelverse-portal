import { Injectable } from '@angular/core';
import { MARVEL_MOVIES } from '../data/marvel-movies.data';
import { MarvelMovie } from '../models/movie.model';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  readonly movies: MarvelMovie[] = MARVEL_MOVIES;

  all(): MarvelMovie[] {
    return [...this.movies];
  }

  byId(id: number): MarvelMovie | undefined {
    return this.movies.find(movie => movie.id === id);
  }

  byPhase(phase: number): MarvelMovie[] {
    return this.movies.filter(movie => movie.phase === phase);
  }

  characters(): string[] {
    return [...new Set(
      this.movies.flatMap(movie => movie.characters)
    )].sort();
  }

  search(term: string): MarvelMovie[] {
    const query = term.trim().toLowerCase();

    return this.movies.filter(movie =>
      movie.title.toLowerCase().includes(query) ||
      movie.characters.some(character =>
        character.toLowerCase().includes(query)
      )
    );
  }
  getRelatedMovies(
  movie: MarvelMovie,
  limit: number = 6
): MarvelMovie[] {

  return this.all()
    .filter(candidate => candidate.id !== movie.id)
    .map(candidate => {

      let score = 0;

      // Shared characters have highest priority.
      const sharedCharacters = candidate.characters.filter(
        character => movie.characters.includes(character)
      );

      score += sharedCharacters.length * 5;

      // Movies belonging to the same phase.
      if (candidate.phase === movie.phase) {
        score += 3;
      }

      // Movies directed by the same director.
      if (candidate.director === movie.director) {
        score += 2;
      }

      return {
        movie: candidate,
        score
      };
    })
    .filter(result => result.score > 0)
    .sort((a, b) =>
      b.score - a.score ||
      a.movie.id - b.movie.id
    )
    .slice(0, Math.max(0, limit))
    .map(result => result.movie);
}
}