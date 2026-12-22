import { ComponentFixture, TestBed } from '@angular/core/testing';

import { McuChronologyComponent } from './mcu-chronology.component';

describe('McuChronologyComponent', () => {
  let component: McuChronologyComponent;
  let fixture: ComponentFixture<McuChronologyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [McuChronologyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(McuChronologyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
