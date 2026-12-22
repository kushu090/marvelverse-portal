import { Component } from '@angular/core';import { FormsModule } from '@angular/forms';import { RouterLink } from '@angular/router';import { MovieService } from '../../services/movie.service';
@Component({selector:'app-timeline',standalone:true,imports:[FormsModule,RouterLink],templateUrl:'./timeline.component.html'})
export class TimelineComponent {order:'release'|'story'='release';constructor(public movies:MovieService){}get items(){return this.movies.all().sort((a,b)=>this.order==='release'?a.year-b.year||a.id-b.id:a.storyOrder-b.storyOrder);}}
