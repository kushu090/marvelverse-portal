import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { MarvelCharacter } from '../../models/character.model';
import { MarvelMovie } from '../../models/movie.model';

import { CharacterService } from '../../services/character.service';
import { MovieService } from '../../services/movie.service';

import { MovieCardComponent } from '../movie-card/movie-card.component';

@Component({
  selector: 'app-character-details',
  standalone: true,
  imports: [RouterLink, MovieCardComponent],
  templateUrl: './character-details.component.html',
  styleUrl: './character-details.component.css'
})
export class CharacterDetailsComponent implements OnInit {

  character: MarvelCharacter | undefined;
  appearances: MarvelMovie[] = [];

  constructor(
    private route: ActivatedRoute,
    private characterService: CharacterService,
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {

      const id = params.get('id') ?? '';

      this.character = this.characterService.getCharacterById(id);

      this.appearances = this.character
        ? this.movieService.all().filter(movie =>
            movie.characters.includes(this.character!.name)
          )
        : [];
    });
  }
}