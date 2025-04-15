import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminFeedbackComponentComponent } from './admin-feedback-component.component';

describe('AdminFeedbackComponentComponent', () => {
  let component: AdminFeedbackComponentComponent;
  let fixture: ComponentFixture<AdminFeedbackComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminFeedbackComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminFeedbackComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
