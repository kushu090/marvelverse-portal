import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { MovieService } from '../../services/movie.service';
import { MarvelMovie } from '../../models/movie.model';

@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './characters.component.html',
  styleUrl: './characters.css'
})
export class CharactersComponent {

  search = '';

  private customImages: Record<string, string> = {
    'Iron Man': 'iron-man.jpg',
    'Captain America': 'captionamerica.jpg',
    'Black Widow': 'bw.jpg',
    'Bucky Barnes': 'winter.jpg',
    'Doctor Strange': 'strange.jpg',
    'Spider-Man': 'smtm.jpg',
    'Black Panther': 'bp.jpg',
    'Scarlet Witch': 'scarlettw.jpg',
    'Star-Lord': 'starlord.jpg',
    'Ms. Marvel': 'msmarvel.jpg',
    'Mister Fantastic': 'fanta.jpg',
    'Ant-Man':'antman.jpg',
    'Avengers':'avengers.jpg',
    'Betty Ross':'br.jpg',
    'Captain Marvel':'marvel.jpg',
    'Deadpool':'dp.jpg',
    'Doctor Doom':'doom.jpg',
    'Hope van Dyne':'hope.jpg',
    'Hulk':'hulk.jpg',
    'Invisible Woman':'invisible.jpg',
    'Red Hulk':'rhulk.jpg',
    'Pepper Potts':'ppots.jpg',
    'Nick Fury':'nkfury.jpg',
    'Namor':'nemo.jpg',
    'Shang-Chi':'shangchii.jpg',
    'Thor':'thunder.jpg',
    'War Machine':'warmachine.jpg',
    'Yelena Belova':'whitewidow.jpg',

  };

  constructor(public movies: MovieService) {}

  get characters(): string[] {
    return this.movies.characters().filter(character =>
      character.toLowerCase().includes(
        this.search.trim().toLowerCase()
      )
    );
  }

  appearances(character: string): MarvelMovie[] {
    return this.movies.all().filter(movie =>
      movie.characters.includes(character)
    );
  }

  getCharacterImage(character: string): string {

    const filename = this.customImages[character] ??
      character
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') + '.jpg';

    return `/images/characters/${filename}`;
  }
  getCharacterId(characterName: string): string {
  return characterName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    const fallback = '/images/characters/default-character.jpg';

    if (!image.src.endsWith(fallback)) {
      image.src = fallback;
    }
  }
}