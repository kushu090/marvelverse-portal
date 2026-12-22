import { Injectable, signal } from '@angular/core';
@Injectable({providedIn:'root'})
export class WatchlistService {
 private read(key:string):number[]{try{const v=JSON.parse(localStorage.getItem(key)||'[]');return Array.isArray(v)?v.filter(x=>Number.isInteger(x)):[];}catch{return [];}}
 favorites=signal<number[]>(this.read('mcu-favorites'));
 watched=signal<number[]>(this.read('mcu-watched'));
 toggleFavorite(id:number){this.toggle('mcu-favorites',this.favorites,id);}
 toggleWatched(id:number){this.toggle('mcu-watched',this.watched,id);}
 private toggle(key:string,state:ReturnType<typeof signal<number[]>>,id:number){const next=state().includes(id)?state().filter(x=>x!==id):[...state(),id];state.set(next);localStorage.setItem(key,JSON.stringify(next));}
}
