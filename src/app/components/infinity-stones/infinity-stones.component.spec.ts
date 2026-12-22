import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfinityStonesComponent } from './infinity-stones.component';

describe('InfinityStonesComponent', () => {
  let component: InfinityStonesComponent;
  let fixture: ComponentFixture<InfinityStonesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfinityStonesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfinityStonesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
