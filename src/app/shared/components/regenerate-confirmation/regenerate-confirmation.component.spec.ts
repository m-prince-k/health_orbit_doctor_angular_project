import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegenerateConfirmationComponent } from './regenerate-confirmation.component';

describe('RegenerateConfirmationComponent', () => {
  let component: RegenerateConfirmationComponent;
  let fixture: ComponentFixture<RegenerateConfirmationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegenerateConfirmationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegenerateConfirmationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
