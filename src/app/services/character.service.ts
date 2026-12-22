import { Injectable } from '@angular/core';

import { MarvelCharacter } from '../models/character.model';
import { MARVEL_CHARACTERS } from '../data/marvel-characters.data';

@Injectable({
  providedIn: 'root'
})
export class CharacterService {

  private readonly characters = MARVEL_CHARACTERS;

  getAllCharacters(): MarvelCharacter[] {
    return [...this.characters];
  }

  getCharacterById(id: string): MarvelCharacter | undefined {
    return this.characters.find(character => character.id === id);
  }

  getCharacterByName(name: string): MarvelCharacter | undefined {
    return this.characters.find(character =>
      character.name.toLowerCase() === name.toLowerCase()
    );
  }
}