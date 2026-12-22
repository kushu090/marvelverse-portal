import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarvelTriviaArenaComponent } from './marvel-trivia-arena.component';

describe('MarvelTriviaArenaComponent', () => {
  let component: MarvelTriviaArenaComponent;
  let fixture: ComponentFixture<MarvelTriviaArenaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarvelTriviaArenaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarvelTriviaArenaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
