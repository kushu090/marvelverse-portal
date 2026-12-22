import { Component,Input } from '@angular/core';import { RouterLink } from '@angular/router';import { MarvelMovie } from '../../models/movie.model';import { WatchlistService } from '../../services/watchlist.service';
@Component({selector:'app-movie-card',standalone:true,imports:[RouterLink],templateUrl:'./movie-card.component.html'})
export class MovieCardComponent {@Input({required:true}) movie!:MarvelMovie;constructor(public list:WatchlistService){} }
