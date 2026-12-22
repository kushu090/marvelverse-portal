import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

import { InfinityStone } from '../../models/infinity-stone.model';
import { INFINITY_STONES } from '../../data/infinity-stones.data';

import { MovieService } from '../../services/movie.service';
import { MarvelMovie } from '../../models/movie.model';

@Component({
  selector: 'app-infinity-stones',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './infinity-stones.component.html',
  styleUrl: './infinity-stones.component.css'
})
export class InfinityStonesComponent implements OnInit {

  readonly stones: InfinityStone[] = INFINITY_STONES;

  selectedStone: InfinityStone = this.stones[0];

  exploredStoneIds: string[] = [];

  private readonly STORAGE_KEY = 'marvelverse_explored_stones';

  constructor(
    private movieService: MovieService
  ) {}

  ngOnInit(): void {
    this.loadExploredStones();
  }

  selectStone(stone: InfinityStone): void {
    this.selectedStone = stone;

    if (!this.exploredStoneIds.includes(stone.id)) {
      this.exploredStoneIds = [
        ...this.exploredStoneIds,
        stone.id
      ];

      localStorage.setItem(
        this.STORAGE_KEY,
        JSON.stringify(this.exploredStoneIds)
      );
    }
  }

  private loadExploredStones(): void {
    try {
      const stored = JSON.parse(
        localStorage.getItem(this.STORAGE_KEY) || '[]'
      );

      this.exploredStoneIds = Array.isArray(stored)
        ? stored.filter((id: unknown): id is string =>
            typeof id === 'string' &&
            this.stones.some(stone => stone.id === id)
          )
        : [];
    } catch {
      this.exploredStoneIds = [];
    }
  }

  get exploredCount(): number {
    return this.exploredStoneIds.length;
  }

  get progressPercentage(): number {
    return Math.round(
      (this.exploredCount / this.stones.length) * 100
    );
  }

  getMovie(title: string): MarvelMovie | undefined {
    return this.movieService.all().find(movie =>
      movie.title.toLowerCase() === title.toLowerCase()
    );
  }

  resetProgress(): void {
    this.exploredStoneIds = [];
    localStorage.removeItem(this.STORAGE_KEY);
  }
}