import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PermissionDropdownComponent } from './permission-dropdown.component';

describe('PermissionDropdownComponent', () => {
  let component: PermissionDropdownComponent;
  let fixture: ComponentFixture<PermissionDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PermissionDropdownComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PermissionDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
