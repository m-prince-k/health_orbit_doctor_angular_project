import { Component, EventEmitter, inject, Inject, Input, Output } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDatepickerInputEvent, MatDatepickerModule } from '@angular/material/datepicker';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { nameValidatorWithSpace, idValidator, capitalizeValidator } from '../../Validators/Validators';
import { MaxLengthDirective } from '../../directives/max-length.directive';
import { SearchDropdownComponent } from '../search-dropdown/search-dropdown.component';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AddPaitent, ProcessStatus } from '../../enum/addPatient';
import { debounceTime } from 'rxjs';
import { PatientFormService } from './patient-form.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { ConversationService } from '../../services/conversation.service';
import { EncryptionService } from '../../services/encryption-service';
import { ComponentType, conversationOptions } from '../../constant/options.modal';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ToasterService } from '../../services/toaster.service';



@Component({
    selector: 'app-patient-form',
    imports: [SearchDropdownComponent, MaxLengthDirective, SharedModule],
    templateUrl: './patient-form.component.html',
    styleUrl: './patient-form.component.scss'
})
export class PatientFormComponent {

  minDate!: Date | null;
  maxDate!: Date | null;
  dobPlaceHolder: string = 'YYYY/MM/DD';
  age!: number;
  addPatientForm!: FormGroup;
  editForm!: FormGroup;
  addPatient!: FormGroup;
  bloodGroup = [
    "A+",
    "A-",
    "B+",
    "B-",
    "AB+",
    "AB-",
    "O+",
    "O-",
  ];



  patientStatus = AddPaitent;
  flowProcessStatus = ProcessStatus;
  editFormValue!: any;
  @Input() formStatus!: string;
  @Input() processStatus!: string;
  @Input() patientDetails!: any;



  @Input({ required: true }) componentType!: ComponentType;

  @Output() emitPatientDetails = new EventEmitter();
  @Output() refereshPatientList = new EventEmitter<boolean>(false);
  @Output() emitThreadOption = new EventEmitter();

  patientService = inject(PatientFormService);
  router = inject(Router);
  conversationService = inject(ConversationService);
  encryptionService = inject(EncryptionService);
  toasterService = inject(ToasterService);
  dialougeService = inject(MatDialog);
  isExistingPatient = false;
  responseMessage!: string;


  constructor(@Inject(MAT_DATE_LOCALE) private mat_date_locale: string) {
    this.minDate = new Date(1900, 0, 1);
    this.maxDate = new Date();
    // this.switchPlaceholder();
  }

  ngOnInit() {
    this.initForm();
    this.setFormValidation(this.formStatus);
    this.patchDetailsForEdit();
    // this.addPatientForm.get('patientId')?.valueChanges.pipe(debounceTime(1000)).subscribe({
    //   next: (value: string) => {
    //     if (value) {
    //       this.fetchExistingPatient(value);
    //     }
    //   }
    // })
  }


  fetchExistingPatient(value: string) {
    this.patientService.checkExistingPatient(value).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          this.isExistingPatient = true;
          this.responseMessage = response?.message;
        }
      },
      error: (error: HttpErrorResponse) => {
        if (error) {

        }
      },
      complete: () => { }
    })
  }



  setFormValidation(formStatus: string) {
    if (formStatus) {
      switch (formStatus) {
        case AddPaitent.ADD_PATIENT:
          this.addPatientForm.get('name')?.setValidators([Validators.required, Validators.minLength(3), Validators.maxLength(25)]);
          // this.addPatientForm.get('patient_id')?.setValidators([Validators.required, idValidator(), Validators.minLength(3), Validators.maxLength(25)]);
          this.addPatientForm.updateValueAndValidity();
          break;
        case AddPaitent.PATIENT_DETAILS:
          this.addPatientForm.get('gender')?.setValidators([Validators.required]);
          this.addPatientForm.get('age')?.setValidators([Validators.required]);
          this.addPatientForm.get('height')?.setValidators([Validators.required]);
          this.addPatientForm.get('weight')?.setValidators([Validators.required]);
          this.addPatientForm.get('date')?.setValidators([Validators.required]);
          this.addPatientForm.get('blood')?.setValidators([Validators.required]);
          this.addPatientForm.updateValueAndValidity();
          break;
        case AddPaitent.CONSULTATION:
          this.addPatientForm.get('patient_type')?.setValidators([Validators.required]);
          this.addPatientForm.get('symptoms')?.setValidators([Validators.required]);
          this.addPatientForm.updateValueAndValidity();
          break;
        default:
          break;
      }
    }
  }

  patchDetailsForEdit() {
    if (this.componentType === 'Form') {
      if (this.processStatus === this.flowProcessStatus.EDIT_PATIENT && this.patientDetails) {
        const payload = {
          name: this.patientDetails?.name,
          gender: this.patientDetails?.gender || '',
          height: this.patientDetails?.height || '',
          weight: this.patientDetails?.weight || '',
          date: this.patientDetails?.date || '',
          blood: this.patientDetails?.blood || '',
          patient_id: this.patientDetails?.patient_id || '',
          age: this.patientDetails?.age || '',
          id: this.patientDetails?.id || ''
        }
        this.addPatientForm.patchValue(payload);
        this.age = this.patientDetails?.age || 0;
      } else if (this.processStatus === ProcessStatus.START_CONSULTATION && this.formStatus === AddPaitent.PATIENT_DETAILS) {
        this.addPatientForm.get('name')?.setValue(this.conversationService.patientDetails$()?.name);
        this.addPatientForm.get('patient_id')?.setValue(this.conversationService.patientDetails$()?.patient_id);
      }
    } else {
      if (this.patientDetails) {
        this.editForm.patchValue({
          patient_id: this.patientDetails?.patient_id || '',
          gender: this.patientDetails?.gender || '',
          height: this.patientDetails?.height || '',
          weight: this.patientDetails?.weight || '',
          date: this.patientDetails?.date || '',
          blood: this.patientDetails?.blood || '',
          age: this.patientDetails?.age || '',
          id: this.patientDetails?.id || '',
          name: this.patientDetails?.name || ''
        });
      }
      this.age = this.patientDetails?.age || 0;
    }
  }

  handlePatientEdit() {
    this.patientService.updateExistingPatient({ ...this.addPatientForm.value, id: this.patientDetails?.id, age: this.age || 0 }).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          this.refereshPatientList.emit(true)
        }
      },
      error: (error: HttpErrorResponse) => {
        if (error) {
        }
      }
    })
  }


  sendCreatePayload() {
    if(this.addPatient.invalid){
      this.addPatient.markAllAsTouched();
      this.addPatient.markAsDirty();
      return;
    }
    if (this.isExistingPatient) {
      this.router.navigateByUrl('doctor/home/' + this.addPatientForm.get('patient_id')?.value);
    } else {
      const payload = {
        name: this.addPatient.get('patientName')?.value,
        patient_id: this.addPatient.get('patient_id')?.value || null
      }
      this.patientService.addNewPatient(payload).pipe().subscribe({
        next: (response: any) => {
          if (response) {
            if (response?.data?.is_existing) {
              this.isExistingPatient = true;
              this.responseMessage = response?.message;
              return;
            }else{
                this.refereshPatientList.emit(true);
            }
          }}});
        }
  }

  addNewPatientValidation() {

    switch (this.processStatus) {
      case ProcessStatus.START_CONSULTATION:
        this.handleAddPatientWithThread();
        break;
      case ProcessStatus.ADD_NEW_PATIENT:
        this.handleAddNewPatient();
        break;
      case ProcessStatus.EDIT_PATIENT:
        this.handlePatientEdit();
        break;
    }
  }


  handleAddPatientWithThread() {
    if (this.processStatus === ProcessStatus.START_CONSULTATION && this.formStatus === AddPaitent.ADD_PATIENT) {
      if (this.isExistingPatient) {
        this.router.navigateByUrl('doctor/home/' + this.addPatientForm.get('patient_id')?.value);
      } else {
        const payload = {
          name: this.addPatientForm.get('name')?.value,
          patient_id: this.addPatientForm.get('patient_id')?.value || null
        }
        this.patientService.addNewPatient(payload).pipe().subscribe({
          next: (response: any) => {
            if (response) {
              if (response?.data?.is_existing) {
                this.isExistingPatient = true;
                this.responseMessage = response?.message;
                return;
              } else {
                // this.router.navigateByUrl('/doctor/patient-list')
                this.conversationService.patientDetails$.update(({ ...prevValue }) => {
                  return {
                    ...prevValue, ...response?.data, name: this.addPatientForm.get('name')?.value,
                    patient_id: this.addPatientForm.get('patient_id')?.value,
                    id: response?.data?.id
                  }
                });
                this.conversationService.startConsultation({ ...this.conversationService.patientDetails$(), session_type: 1 }).subscribe({
                  next: (response: any) => {
                    if (response && response?.status === 200) {
                      localStorage.removeItem('last_consultation_id');
                      const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
                      localStorage.setItem('last_consultation_id', last_consultation_id);
                      const patientId = this.conversationService.patientDetails$()?.uuid ? this.conversationService.patientDetails$()?.uuid : this.encryptionService.getDecryptedData('patientId');
                      const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
                      localStorage.setItem('session_type', encryptSession);
                      this.conversationService.selectedLangugae.set('en');
                      this.router.navigate([`/doctor/new-consultation/${patientId}`]);
                    }
                  },
                  error: (error) => {
                    this.toasterService.showToaster({
                      title: 'Error',
                      message: error?.error?.message || error.error
                    }, 'error-light')
                  },
                  complete: () => {
                    this.addPatientForm.reset();
                  }
                });
                // this.emitThreadOption.emit(conversationOptions.Start_New_Conversation);
              }
            }
          },
          error: (error: HttpErrorResponse) => {
            if (error?.status === 422) {
              this.isExistingPatient = true;
              this.responseMessage = error?.error?.message || error.error;
            }
          }
        })
      }
    } else if (this.processStatus === ProcessStatus.START_CONSULTATION && this.formStatus === AddPaitent.CONSULTATION) {

      if (this.addPatientForm.valid) {
        const payload = { ...this.conversationService.patientDetails$(), age: this.age || 0, symptoms: (this.addPatientForm.get('symptoms')?.value as Array<string>).join(""), patient_type: this.addPatientForm.get('patient_type')?.value, name: this.conversationService.patientDetails$()?.name, patient_id: this.conversationService.patientDetails$()?.patient_id, session_type: 1 };
        this.conversationService.addPatient(payload).subscribe({
          next: (response: any) => {
            if (response && response?.status === 200) {
              localStorage.removeItem('last_consultation_id');
              const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
              localStorage.setItem('last_consultation_id', last_consultation_id);
              const patientId = this.conversationService.patientDetails$()?.patient_id ? this.conversationService.patientDetails$()?.patient_id : this.encryptionService.getDecryptedData('patientId');
              const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
              localStorage.setItem('session_type', encryptSession);
              this.conversationService.selectedLangugae.set('en');
              this.router.navigate([`/doctor/home/${patientId}`]);
            }
          },
          error: (error) => {
            this.toasterService.showToaster({
              title: 'Error',
              message: error?.error?.message || error.error
            }, 'error-light')
          },
          complete: () => {
            this.addPatientForm.reset();

          }
        });
      }
    } else if (this.processStatus === ProcessStatus.START_CONSULTATION && this.formStatus === AddPaitent.PATIENT_DETAILS) {
      this.conversationService.patientDetails$.update((prevavlue) => prevavlue = { ...prevavlue, ...this.addPatientForm.value, isEdited: true, age: this.age });
      this.patientService.updateExistingPatient({ ...this.addPatientForm.value, age: this.age, id: this.conversationService.patientDetails$()?.id }).subscribe({
        next: (response: any) => {
          if (response && response?.status === 200) {
            // this.refereshPatientList.emit(true)
            this.conversationService.startstep.update((prevValue) => prevValue + 1);
          }
        },
        error: (error: HttpErrorResponse) => {
          if (error) {
          }
        }
      })
    }
  }




  handleAddNewPatient() {
    if (this.formStatus === AddPaitent.ADD_PATIENT) {
      if (this.isExistingPatient) {
        this.router.navigateByUrl('doctor/home/' + this.addPatientForm.get('patient_id')?.value);
      } else {
        const payload = {
          name: this.addPatientForm.get('name')?.value,
          patient_id: this.addPatientForm.get('patient_id')?.value
        }
        this.patientService.addNewPatient(payload).pipe().subscribe({
          next: (response: any) => {
            if (response) {
              if (response?.data?.is_existing) {
                this.isExistingPatient = true;
                this.responseMessage = response?.message;
                return;
              } else {
                this.router.navigateByUrl('/doctor/new-consultation/' + response?.data?.uuid);
              }
            }
          },
          error: (error: HttpErrorResponse) => {
            if (error?.status === 422) {
              this.isExistingPatient = true;
              this.responseMessage = error?.error?.message || error.error;
            }
          }
        })
      }
    } else if (this.formStatus === AddPaitent.CONSULTATION) {
      if (this.addPatientForm.valid) {
        const payload = { ...this.patientDetails, age: this.age || 0, symptoms: (this.addPatientForm.get('symptoms')?.value as Array<string>).join(""), patient_type: this.addPatientForm.get('patient_type')?.value };
        this.conversationService.addPatient(payload).subscribe({
          next: (response: any) => {
            if (response && response?.status === 200) {
              localStorage.removeItem('last_consultation_id');
              const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
              localStorage.setItem('last_consultation_id', last_consultation_id);
              const patientId = this.patientDetails?.patient_id ? this.patientDetails?.patient_id : this.encryptionService.getDecryptedData('patientId');
              const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
              localStorage.setItem('session_type', encryptSession);
              this.conversationService.selectedLangugae.set('en');
              this.router.navigate([`/doctor/home/${patientId}`]);
            }
          },
          error: (error) => {
            this.toasterService.showToaster({
              title: 'Error',
              message: error?.error?.message || error.error
            }, 'error-light')
          },
          complete: () => {
            this.addPatientForm.reset();

          }
        });
      }
    }

  }


  initForm() {
    if (this.componentType === 'Form') {
      this.addPatientForm = new FormGroup({
        name: new FormControl('', [Validators.required,capitalizeValidator()]),
        patient_id: new FormControl(),
        gender: new FormControl(),
        age: new FormControl({ value: '', disabled: true }),
        height: new FormControl(),
        weight: new FormControl(),
        date: new FormControl(),
        patient_type: new FormControl(),
        blood: new FormControl(),
        symptoms: new FormControl(),
      })
    } else if (this.componentType === 'AddPatientModalForm') {
      this.addPatient = new FormGroup({
        patientName: new FormControl('', [Validators.required ,capitalizeValidator()]),
        patient_id:new FormControl(),
      })
    } else {
      this.editForm = new FormGroup({
        patient_id: new FormControl(''),
        name: new FormControl('', [Validators.required,capitalizeValidator()]),
        gender: new FormControl(''),
        age: new FormControl({ value: '', disabled: true }),
        height: new FormControl(''),
        weight: new FormControl(''),
        date: new FormControl(),
        blood: new FormControl(''),
      });
    }
  }


  hasAnyValue(): boolean {
    return Object.values(this.addPatientForm.controls).some(control => control.value);
  }

  isInvalidInput(control: string, validby: string, formName:FormGroup): boolean {
    return !!(formName.get(control)?.hasError(validby) && formName.get(control)?.touched)
  }


  switchPlaceholder() {
    switch (this.mat_date_locale) {
      case 'en-US':
        this.dobPlaceHolder = 'MM/DD/YYYY';
        return;
      case 'en-GB':
        this.dobPlaceHolder = 'DD/MM/YYYY';
        return;
      case 'jp-JP':
      default:
        this.dobPlaceHolder = 'YYYY/MM/DD';
    }
  }


  onKeydown(event: KeyboardEvent) {
    // Check if the pressed key is 'Enter'
    if (event.key === 'Enter') {
      event.preventDefault();  // Prevent the default 'Enter' behavior (form submission, etc.)

      // Get all focusable elements in the form (inputs, selects, buttons, etc.)
      const form = (event.target as HTMLElement).closest('form');
      const focusableElements = form?.querySelectorAll(
        'input, select, textarea, button, [tabindex]:not([tabindex="-1"])'
      );

      if (focusableElements) {
        // Convert NodeList to an array
        const focusable = Array.prototype.slice.call(focusableElements);

        // Find the current index of the focused element
        const index = focusable.indexOf(event.target);

        // Move to the next focusable element, if available
        const nextElement = focusable[index + 1];
        if (nextElement) {
          nextElement.focus();
        }
      }
    }
  }


  calculateAge(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();
    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }


  onDateChange(event: MatDatepickerInputEvent<Date>): void {
    const selectedDate = event.value;
    if (selectedDate) {
      this.age = this.calculateAge(selectedDate);
    }
  }

  sendEditPayload() {
    if(this.editForm.invalid){
      this.editForm.markAllAsTouched();
      this.editForm.markAsDirty();
      return;
    }
    this.editFormValue = { ...this.editForm.value, age: this.age || 0, id: this.patientDetails?.id };
    this.emitPatientDetails.emit(this.editFormValue);
  }


}