import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TranscriptThredComponent } from './transcript-thred.component';

describe('TranscriptThredComponent', () => {
  let component: TranscriptThredComponent;
  let fixture: ComponentFixture<TranscriptThredComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TranscriptThredComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(TranscriptThredComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
