import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataNodeComponent } from './data-node.component';

describe('DataNodeComponent', () => {
  let component: DataNodeComponent;
  let fixture: ComponentFixture<DataNodeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataNodeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataNodeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
