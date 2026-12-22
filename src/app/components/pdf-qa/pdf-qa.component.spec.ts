import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PdfQaComponent } from './pdf-qa.component';

describe('PdfQaComponent', () => {
  let component: PdfQaComponent;
  let fixture: ComponentFixture<PdfQaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PdfQaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PdfQaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
