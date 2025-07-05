import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { By } from '@angular/platform-browser';

import { CodesComponent } from './codes.component';

describe('CodesComponent', () => {
  let component: CodesComponent;
  let fixture: ComponentFixture<CodesComponent>;

  const mockCodeData = [
    {
      id: 1,
      Code: 'ICD10-001',
      Name: 'Hypertension',
      Description: 'Essential hypertension without complications'
    },
    {
      id: 2,
      Code: 'ICD10-002',
      Name: 'Diabetes Type 2',
      Description: 'Type 2 diabetes mellitus without complications'
    }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CodesComponent,
        NoopAnimationsModule,
        MatTableModule,
        MatSortModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CodesComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Component Initialization', () => {
    it('should initialize with default values', () => {
      expect(component.codeValue).toEqual([]);
      expect(component.codeType).toBeUndefined();
      expect(component.tableColumn).toEqual(['Code', 'Name', 'Description']);
    });

    it('should set input properties correctly', () => {
      component.codeValue = mockCodeData;
      component.codeType = 'ICD10';
      
      expect(component.codeValue).toEqual(mockCodeData);
      expect(component.codeType).toBe('ICD10');
    });
  });

  describe('ngOnChanges Lifecycle', () => {
    it('should update codeValue when codeValue input changes', () => {
      const changes = {
        codeValue: {
          currentValue: mockCodeData,
          previousValue: [],
          firstChange: true,
          isFirstChange: () => true
        }
      };

      component.ngOnChanges(changes);
      expect(component.codeValue).toEqual(mockCodeData);
    });

    it('should not update codeValue when other inputs change', () => {
      const originalValue = component.codeValue;
      const changes = {
        codeType: {
          currentValue: 'ICD10',
          previousValue: undefined,
          firstChange: true,
          isFirstChange: () => true
        }
      };

      component.ngOnChanges(changes);
      expect(component.codeValue).toEqual(originalValue);
    });

    it('should handle empty changes object', () => {
      expect(() => component.ngOnChanges({})).not.toThrow();
    });
  });

  describe('Template Rendering', () => {
    it('should display table when codeValue has data', () => {
      component.codeValue = mockCodeData;
      fixture.detectChanges();

      const table = fixture.debugElement.query(By.css('table'));
      expect(table).toBeTruthy();
    });

    it('should display "No Codes Available" message when codeValue is empty', () => {
      component.codeValue = [];
      fixture.detectChanges();

      const noDataMessage = fixture.debugElement.query(By.css('.loader p'));
      expect(noDataMessage.nativeElement.textContent).toContain('No Codes Available');
    });

    it('should display "No Codes Available" message when codeValue is null', () => {
      component.codeValue = null;
      fixture.detectChanges();

      const noDataMessage = fixture.debugElement.query(By.css('.loader p'));
      expect(noDataMessage.nativeElement.textContent).toContain('No Codes Available');
    });

    it('should display "No Codes Available" message when codeValue is undefined', () => {
      component.codeValue = undefined;
      fixture.detectChanges();

      const noDataMessage = fixture.debugElement.query(By.css('.loader p'));
      expect(noDataMessage.nativeElement.textContent).toContain('No Codes Available');
    });

    it('should render table headers correctly', () => {
      component.codeValue = mockCodeData;
      fixture.detectChanges();

      const headerCells = fixture.debugElement.queryAll(By.css('th'));
      expect(headerCells.length).toBe(3);
      expect(headerCells[0].nativeElement.textContent.trim()).toBe('Code');
      expect(headerCells[1].nativeElement.textContent.trim()).toBe('Name');
      expect(headerCells[2].nativeElement.textContent.trim()).toBe('Justification');
    });

    it('should render table data correctly', () => {
      component.codeValue = mockCodeData;
      fixture.detectChanges();

      const dataCells = fixture.debugElement.queryAll(By.css('td'));
      expect(dataCells.length).toBe(6); // 2 rows * 3 columns

      // Check first row data
      expect(dataCells[0].nativeElement.textContent.trim()).toBe('ICD10-001');
      expect(dataCells[1].nativeElement.textContent.trim()).toBe('Hypertension');
      expect(dataCells[2].nativeElement.textContent.trim()).toBe('Essential hypertension without complications');

      // Check second row data
      expect(dataCells[3].nativeElement.textContent.trim()).toBe('ICD10-002');
      expect(dataCells[4].nativeElement.textContent.trim()).toBe('Diabetes Type 2');
      expect(dataCells[5].nativeElement.textContent.trim()).toBe('Type 2 diabetes mellitus without complications');
    });

    it('should set row IDs correctly', () => {
      component.codeValue = mockCodeData;
      fixture.detectChanges();

      const tableRows = fixture.debugElement.queryAll(By.css('tr[mat-row]'));
      expect(tableRows[0].nativeElement.id).toBe('1');
      expect(tableRows[1].nativeElement.id).toBe('2');
    });
  });

  describe('Edge Cases', () => {
    it('should handle codeValue with missing properties', () => {
      const incompleteData = [
        { id: 1, Code: 'TEST-001' }, // Missing Name and Description
        { id: 2, Name: 'Test Name' } // Missing Code and Description
      ];

      component.codeValue = incompleteData;
      fixture.detectChanges();

      const table = fixture.debugElement.query(By.css('table'));
      expect(table).toBeTruthy();
    });

    it('should handle empty array in codeValue', () => {
      component.codeValue = [];
      fixture.detectChanges();

      const table = fixture.debugElement.query(By.css('table'));
      const noDataMessage = fixture.debugElement.query(By.css('.loader p'));
      
      expect(table).toBeFalsy();
      expect(noDataMessage.nativeElement.textContent).toContain('No Codes Available');
    });

    it('should handle very large datasets', () => {
      const largeDataset = Array.from({ length: 1000 }, (_, index) => ({
        id: index + 1,
        Code: `CODE-${index + 1}`,
        Name: `Name ${index + 1}`,
        Description: `Description ${index + 1}`
      }));

      component.codeValue = largeDataset;
      fixture.detectChanges();

      const table = fixture.debugElement.query(By.css('table'));
      expect(table).toBeTruthy();
    });
  });

  describe('Component Structure', () => {
    it('should have correct CSS classes', () => {
      component.codeValue = mockCodeData;
      fixture.detectChanges();

      const tableWrapper = fixture.debugElement.query(By.css('.tableWrapper'));
      const codeTable = fixture.debugElement.query(By.css('.codeTable'));
      
      expect(tableWrapper).toBeTruthy();
      expect(codeTable).toBeTruthy();
    });

    it('should have correct Material table attributes', () => {
      component.codeValue = mockCodeData;
      fixture.detectChanges();

      const table = fixture.debugElement.query(By.css('table'));
      expect(table.nativeElement.getAttribute('mat-table')).toBeDefined();
      expect(table.nativeElement.getAttribute('matsort')).toBeDefined();
    });
  });
});
