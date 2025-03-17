import { Component, ElementRef, EventEmitter, Input, forwardRef, Output, ViewChild, HostListener, ChangeDetectionStrategy } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { FormControl, FormGroup, ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-permission-dropdown',
  standalone: true,
  imports: [SharedModule, MatSelectModule, FormsModule],
  templateUrl: './permission-dropdown.component.html',
  styleUrl: './permission-dropdown.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PermissionDropdownComponent),
      multi: true
    }
  ]
})
export class PermissionDropdownComponent implements ControlValueAccessor {
  @Input() formGroup!: FormGroup;
  @Input() formControlName!: string;
  @Input() controlLabel!: string;
  @Input() placeholder!: string;
  @Input() dropdownOption!: any;
  @Input() searchByLabel!: string;
  @Input() isRequired!: boolean;
  @Input() preSelectedValues: any;
  @Input() isShowHint!: boolean;
  @Input() hintMessage!: string;

  @Output() isValueSelected = new EventEmitter<Array<any>>();

  control!: FormControl;
  selectedOptions: Set<any> = new Set();
  selectedValues: any[] = [];
  isAllSelected: boolean = false;
  isDropdownOpen: boolean = false;
  backupDropdownOption: any[] = [];
  searchKey: string = '';

  @ViewChild('dropdownTriggerButton') dropdownTriggerButton!: ElementRef;
  @ViewChild('dropdownPanel') dropdownPanel!: ElementRef;

  onChange: any = () => { };
  onTouched: any = () => { };
  triggerButtonWidth: string = '';
  orgSelectedDoctors: any;

  writeValue(value: any): void {
    if (value) {
      this.selectedOptions = new Set(value);
      this.selectedValues = Array.from(this.selectedOptions);
    } else {
      this.selectedOptions.clear();
      this.selectedValues = [];
    }
  }
  @HostListener('document:click', ['$event'])
  onClickOutside(event: PointerEvent) {
    let target = event.target as HTMLElement;

    if (!target.closest('.dropdownContent') && this.isDropdownOpen) {
      this.closeDropdown();
    } else if (target.closest('.dropDownTrigger') && this.isDropdownOpen) {
      this.closeDropdown();
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    if (isDisabled) {
      this.control.disable();
    } else {
      this.control.enable();
    }
  }


  ngOnChanges() {
    this.initControl();
    this.dropdownOption = this.dropdownOption;
    this.backupDropdownOption = this.dropdownOption;

    console.log(this.preSelectedValues, "this.preSelectedValues")
    if (this.preSelectedValues && this.preSelectedValues.length > 0 && this.dropdownOption) {
      this.setPreselectedValues();
    }
  }

  ngOnInit() {
    this.initControl();
    this.backupDropdownOption = [...this.dropdownOption];
  }

  initControl() {
    this.control = this.formGroup.get(this.formControlName) as FormControl;
  }

  toggleDropdown() {
    setTimeout(() => {
      this.isDropdownOpen = !this.isDropdownOpen;
      this.triggerButtonWidth = this.dropdownTriggerButton.nativeElement.offsetWidth + 'px';
    }, 0);
  }

  setPreselectedValues() {
    this.selectedOptions.clear();

    this.preSelectedValues.forEach((value: string) => {
      const matchedOption = this.dropdownOption.find((option: any) => ((option.full_name as string) || (option.name as string)).toLowerCase() === value.toLowerCase());
      console.log(matchedOption, "matchOptions")
      if (matchedOption) {
        this.selectedOptions.add(matchedOption);
        this.isValueSelected.emit(Array.from(this.selectedOptions))
      }
    });

    this.selectedValues = Array.from(this.selectedOptions);
    this.isAllSelected = this.selectedOptions.size === this.dropdownOption?.length;
    this.updateFormControl();
  }

  selectAll() {
    if (this.isAllSelected) {
      this.selectedOptions.clear();
      this.isValueSelected.emit([]);
    } else {
      this.dropdownOption.forEach((option: any) => this.selectedOptions.add(option));
      this.isValueSelected.emit(Array.from(this.selectedOptions));
    }
    this.isAllSelected = !this.isAllSelected;
    this.updateFormControl();
  }

  toggleSelection(option: any) {
    if (this.selectedOptions.has(option)) {
      this.selectedOptions.delete(option);
      this.isValueSelected.emit(Array.from(this.selectedOptions));
    } else {
      this.selectedOptions.add(option);
      this.dropdownOption = this.backupDropdownOption;
      if (this.selectedOptions.size > 0) {
        this.isValueSelected.emit(Array.from(this.selectedOptions));
      }
    }
    this.isAllSelected = this.selectedOptions.size === this.dropdownOption?.length;
    this.updateFormControl();
  }

  removeChip(option: any) {
    this.selectedOptions.delete(option);
    this.selectedValues = Array.from(this.selectedOptions);
    this.updateFormControl();
  }
  // removeChip(option: any) {
  //   console.log("Before Removing:", JSON.stringify(this.selectedOptions));

  //   // Remove the speciality from selectedOptions
  //   this.selectedOptions = new Set(Array.from(this.selectedOptions)?.filter((item: any) => item.id !== option.id));

  //   console.log("After Removing:", JSON.stringify(this.selectedOptions));

  //   // Update orgSelectedDoctors: Remove doctors only if they are not present in other selected specialities
  //   this.orgSelectedDoctors = this.orgSelectedDoctors.filter((doctor: any) => {
  //     return Array.from(this.selectedOptions).some((speciality: any) =>
  //       speciality.doctors.some((d: any) => d.id === doctor.id)
  //     );
  //   });

  //   console.log("Updated orgSelectedDoctors:", JSON.stringify(this.orgSelectedDoctors));

  //   // Emit the updated selection
  //   this.isValueSelected.emit(Array.from(this.selectedOptions));

  //   this.updateFormControl();
  // }
  filterOption(event: any) {
    this.searchKey = event.target.value;
    let value = event.target.value.trim().toLowerCase();
    this.dropdownOption = value
      ? this.backupDropdownOption.filter(option => (option.full_name || option.name).toLowerCase().includes(value))
      : [...this.backupDropdownOption];
  }

  updateFormControl() {
    const value = Array.from(this.selectedOptions);
    this.control.setValue(value);
    this.onChange(value);
    this.onTouched();
  }

  closeDropdown() {
    this.isDropdownOpen = false;
  }
  patchFormControlValue(value?: any) {
    if (!value) {
      value = this.control?.value;
    }
    if (Array.isArray(value)) {
      this.selectedOptions.clear();
      value.forEach(option => {
        const match = this.dropdownOption.find((o: any) => o.id === option.id);
        if (match) {
          this.selectedOptions.add(match);
        }
      });
      this.selectedValues = Array.from(this.selectedOptions);
      this.isAllSelected = this.selectedOptions.size === this.dropdownOption?.length;
    }
  }
}