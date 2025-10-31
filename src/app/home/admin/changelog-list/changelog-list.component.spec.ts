import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangelogListComponent } from './changelog-list.component';

describe('ChangelogListComponent', () => {
  let component: ChangelogListComponent;
  let fixture: ComponentFixture<ChangelogListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChangelogListComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ChangelogListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
