import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MarvelAchievementsComponent } from './marvel-achievements.component';

describe('MarvelAchievementsComponent', () => {
  let component: MarvelAchievementsComponent;
  let fixture: ComponentFixture<MarvelAchievementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MarvelAchievementsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MarvelAchievementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
