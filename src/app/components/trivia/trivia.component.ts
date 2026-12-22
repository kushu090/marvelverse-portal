import { Component } from '@angular/core';import { QuizQuestion } from '../../models/movie.model';
@Component({selector:'app-trivia',standalone:true,templateUrl:'./trivia.component.html'})
export class TriviaComponent {questions:QuizQuestion[]=[
 {question:'Which movie launched the MCU in 2008?',options:['Thor','Iron Man','The Avengers','Captain Marvel'],answer:1},
 {question:'Who directed Guardians of the Galaxy?',options:['James Gunn','Jon Watts','Ryan Coogler','Sam Raimi'],answer:0},
 {question:'Which phase contains Avengers: Endgame?',options:['Phase 1','Phase 2','Phase 3','Phase 5'],answer:2},
 {question:'Who is known as the Sorcerer Supreme in the MCU?',options:['Scott Lang','Stephen Strange','Tony Stark','Peter Quill'],answer:1},
 {question:'Which movie introduced Shang-Chi?',options:['Eternals','Shang-Chi and the Legend of the Ten Rings','The Marvels','Black Widow'],answer:1}];
 index=0;answers:number[]=[];get finished(){return this.index>=this.questions.length;}get score(){return this.answers.filter((a,i)=>a===this.questions[i].answer).length;}choose(i:number){if(!this.finished){this.answers.push(i);this.index++;}}reset(){this.index=0;this.answers=[];}}
