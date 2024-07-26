import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrTranscriptComponent } from './dr-transcript.component';

describe('DrTranscriptComponent', () => {
  let component: DrTranscriptComponent;
  let fixture: ComponentFixture<DrTranscriptComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DrTranscriptComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(DrTranscriptComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
