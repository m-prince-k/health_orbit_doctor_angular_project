import { Component, ElementRef, EventEmitter, Input, forwardRef, Output, ViewChild, HostListener } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { ControlValueAccessor, FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-permission-dropdown',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './permission-dropdown.component.html',
  styleUrl: './permission-dropdown.component.scss',
  providers:[
    {
      provide:NG_VALUE_ACCESSOR,
      // useValue:forwardRef(()=>PermissionDropdownComponent),
      useExisting: forwardRef(() => PermissionDropdownComponent),

      multi:true
    }
  ]
})
export class PermissionDropdownComponent  implements ControlValueAccessor {
  writeValue(obj: any): void {
    throw new Error('Method not implemented.');
  }
  registerOnChange(fn: any): void {
    throw new Error('Method not implemented.');
  }
  registerOnTouched(fn: any): void {
    throw new Error('Method not implemented.');
  }
  setDisabledState?(isDisabled: boolean): void {
    throw new Error('Method not implemented.');
  }
  @Input() formGroup!: FormGroup;
  @Input() formControlName!: string;
  @Input() controlLabel!: string;
  @Input() placeholder!: string;
  @Input() dropdownOption!: any;
  @Input() searchByLabel!:string;
  control!: FormControl;

  @ViewChild('dropdownTriggerButton') dropdownTriggerButton!: ElementRef;
  @ViewChild('dropdownPanel') dropdownPanel!: ElementRef; 
  @Input() preSelectedValues:any;  // ✅ Add input for preselected values

  @Output() isValueSelected = new EventEmitter<Array<any>>();

  triggerButtonWidth!: string;
  isDropdownOpen: boolean = false;


  backupDropdownOption: any[] = [];
  selectedOptions: Set<any> = new Set();  // Store the full object
  isAllSelected: boolean = false;

  selectedValues: any[] = [];  // Store full objects instead of IDs



  @HostListener('document:click', ['$event'])
  onClickOutside(event: PointerEvent) {
    let target  = event.target as HTMLElement;

    if(!target.closest('.dropdownContent') && this.isDropdownOpen){
      this.closeDropdown();
    }else if (target.closest('.dropDownTrigger') && this.isDropdownOpen){
      this.closeDropdown();
    }
  }


  ngOnChanges() {
    if (this.dropdownOption) {
      this.dropdownOption = [...this.dropdownOption];
    }
    console.log(this.preSelectedValues,"preSelectedValues")
    if (this.preSelectedValues.length > 0) {
      this.setPreselectedValues();
    }
  }

  ngOnInit() {
    this.initControl();
    this.backupDropdownOption = [...this.dropdownOption];

    if (this.preSelectedValues.length > 0) {
      this.setPreselectedValues();
    }
  }

  initControl() {
    this.control = this.formGroup.get(this.formControlName) as FormControl;
  }

  toggleDropdown() {
    setTimeout(() => {
      this.isDropdownOpen = !this.isDropdownOpen;
      this.triggerButtonWidth = this.dropdownTriggerButton.nativeElement.offsetWidth + 'px';
    },0);
  }

  /**
   * ✅ Function to set preselected values
   */
  setPreselectedValues() {
    this.selectedOptions.clear();

    this.preSelectedValues.forEach((value:any) => {
      // Find matching object from dropdownOption
      const matchedOption = this.dropdownOption.find((option:any) => option.name === value);
      if (matchedOption) {
        this.selectedOptions.add(matchedOption);
      }
    });

    this.selectedValues = Array.from(this.selectedOptions);
    this.isAllSelected = this.selectedOptions.size === this.dropdownOption.length;

    this.updateFormControl();
  }

  /**
   * Select or deselect all options
   */
  selectAll() {
    if (this.isAllSelected) {
      this.selectedOptions.clear();
      this.isValueSelected.emit(Array.from(this.selectedOptions));
    } else {
      this.dropdownOption.forEach((option: any) => this.selectedOptions.add(option));
      if(this.selectedOptions.size > 0){
        this.isValueSelected.emit(Array.from(this.selectedOptions));
      }
    }
    this.isAllSelected = !this.isAllSelected;
    this.updateFormControl();
  }

  /**
   * Toggle selection for a single option
   */
  toggleSelection(option: any) {
    if (this.selectedOptions.has(option)) {
      this.selectedOptions.delete(option);
      this.isValueSelected.emit(Array.from(this.selectedOptions));
    } else {
      this.selectedOptions.add(option);
      if(this.selectedOptions.size > 0){
        this.isValueSelected.emit(Array.from(this.selectedOptions));
      }
    }
    this.isAllSelected = this.selectedOptions.size === this.dropdownOption.length;
    this.updateFormControl();
  }

  removeChip(option: any) {
    console.log(option)
    this.selectedOptions.delete(option);

    // Find and remove the option from selectedValues
    const index = this.selectedValues.findIndex(o => o.id === option.id);
    if (index !== -1) {
      this.selectedValues.splice(index, 1);
    }

    this.updateFormControl();
  }

  patchFormControlValue(value?: any) {
    if (!value) {
      value = this.control?.value;
    }
    if (Array.isArray(value)) {
      this.selectedOptions.clear();
      value.forEach(option => {
        const match = this.dropdownOption.find((o:any) => o.id === option.id);
        if (match) {
          this.selectedOptions.add(match);
        }
      });
      this.selectedValues = Array.from(this.selectedOptions);
      this.isAllSelected = this.selectedOptions.size === this.dropdownOption.length;
    }
  }


  /**
   * Search Filter
   */
  filterOption(event: any) {
    let value = event.target.value.trim().toLowerCase();
    this.dropdownOption = value
      ? this.backupDropdownOption.filter(option => (option.full_name || option.name).toLowerCase().includes(value) )
      : [...this.backupDropdownOption];
  }
  updateFormControl() {
    this.control.setValue(Array.from(this.selectedOptions));
    this.selectedValues = Array.from(this.selectedOptions);
  }

  closeDropdown() {
    this.isDropdownOpen = false;
  }
  
}
