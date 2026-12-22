import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PhaseExplorer } from './phase-explorer';

describe('PhaseExplorer', () => {
  let component: PhaseExplorer;
  let fixture: ComponentFixture<PhaseExplorer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PhaseExplorer],
    }).compileComponents();

    fixture = TestBed.createComponent(PhaseExplorer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
