import {
  Component,
  computed,
  EventEmitter,
  Inject,
  inject,
  Input,
  model,
  Output,
  Signal,
  signal,
} from '@angular/core';
import {
  userOptions,
  optionValue,
  conversationOptions,
} from '../../constant/options.modal';
import { ConversationService } from '../../services/conversation.service';
import {
  FormControl,
  FormGroup,
  FormsModule,
  NgModel,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  finalize,
  map,
  Observable,
  of,
  switchMap,
} from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { SharedModule } from '../../shared.module';
import { MatMenuModule } from '@angular/material/menu';
import {
  MatAutocompleteModule,
  MatAutocompleteSelectedEvent,
} from '@angular/material/autocomplete';
import { AsyncPipe, CommonModule, TitleCasePipe } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';
import { EncryptionService } from '../../services/encryption-service';
import { MatInputModule } from '@angular/material/input';
import {
  MatDatepickerInputEvent,
  MatDatepickerModule,
} from '@angular/material/datepicker';
import { MaxLengthDirective } from '../../directives/max-length.directive';
import { InitialsPipe } from '../../pipe/initials.pipe';
import {
  idValidator,
  nameValidatorWithSpace,
} from '../../Validators/Validators';
import { MatChipInputEvent, MatChipsModule } from '@angular/material/chips';
import { LiveAnnouncer } from '@angular/cdk/a11y';
import { SearchDropdownComponent } from '../search-dropdown/search-dropdown.component';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { PatientFormComponent } from '../patient-form/patient-form.component';
import { AddPaitent, ProcessStatus } from '../../enum/addPatient';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-suggestion-box',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatMenuModule,
    MatAutocompleteModule,
    AsyncPipe,
    MatSelectModule,
    TitleCasePipe,
    MatInputModule,
    MatDatepickerModule,
    MaxLengthDirective,
    InitialsPipe,
    MatChipsModule,
    SearchDropdownComponent,
    PatientFormComponent,
  ],
  templateUrl: './suggestion-box.component.html',
  styleUrl: './suggestion-box.component.scss',
})
export class SuggestionBoxComponent {
  @Input() isShowResult = false;
  isAddNewPatient = false;
  @Input() isUserFound = false;
  @Input() isShowForm = false;
  @Input() userOption!: string;
  searchForm!: FormGroup;
  userFoundDetails: any;
  existingPatient!: any;
  age!: number;

  isLoading: boolean = false;

  minDate!: Date | null;
  maxDate!: Date | null;
  bloodGroup = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  symtomsArray = [
    'Acid and chemical burns',
    'Allergies',
    'Animal and human bites',
    'Ankle problems',
    'Back problems',
    'Blisters',
    'Bowel incontinence',
    'Breast pain',
    'Breast swelling in men',
    'Breathlessness and cancer',
    'Burns and scalds',
    'Calf problems',
    'Cancer related fatigue',
    'Catarrh',
    'Chronic pain',
    'Constipation',
    'Cold sore',
    'Cough',
    'Cuts and grazes',
    'Chest pain',
    'Dehydration',
    'Diarrhoea',
    'Dizziness (lightheadedness)',
    'Dry mouth',
    'Earache',
    'Eating and digestion with cancer',
    'Elbow problems',
    'Farting',
    'Feeling of something in your throat (Globus)',
    'Fever in adults',
    'Fever in children',
    'Flu',
    'Foot problems',
    'Genital symptoms',
    'Hair loss and cancer',
    'Hay fever',
    'Headaches',
    'Hearing loss',
    'Hip problems',
    'Indigestion',
    'Insect bites and stings',
    'Itchy bottom',
    'Itching',
    'Knee problems',
    'Living well with COPD',
    'Living with chronic pain',
    'Migraine',
    'Mouth ulcer',
    'Neck problems',
    'Nipple discharge',
    'Nipple inversion (inside out nipple)',
    'Nosebleed',
    'Pain and cancer',
    'Skin rashes in children',
    'Shortness of breath',
    'Shoulder problems',
    'Skin rashes in children',
    'Soft tissue injury advice',
    'Sore throat',
    'Stomach ache and abdominal pain',
    'Sunburn',
    'Swollen glands',
    'Testicular lumps and swellings',
    'Thigh problems',
    'Tick bites',
    'Tinnitus',
    'Toothache',
    'Urinary incontinence',
    'Urinary incontinence in women',
    'Urinary tract infection (UTI)',
    'Urinary tract infection (UTI) in children',
    'Vaginal discharge',
    'Vertigo',
    'Vomiting in adults',
    'Vomiting in children and babies',
    'Warts and verrucas',
    'Warts and verrucas',
    'Wrist, hand and finger problems',
  ];
  @Output() emitoption: EventEmitter<string | null> = new EventEmitter();
  @Output() close: EventEmitter<boolean> = new EventEmitter(false);

  patientData = [
    {
      patientName: 'Corbin Carroll',
      patientId: 'GP-0162-HPRSC',
      patientDetails: 'Male, 32 Yrs, California',
    },
    {
      patientName: 'Corbin Carroll',
      patientId: 'GP-0181-HPRSC',
      patientDetails: 'Male, 32 Yrs, California',
    },
    {
      patientName: 'Corbin Carroll',
      patientId: 'GP-0111-HPRSC',
      patientDetails: 'Male, 32 Yrs, California',
    },
    {
      patientName: 'Corbin Carroll',
      patientId: 'GP-0126-HPRSC',
      patientDetails: 'Male, 32 Yrs, California',
    },
  ];

  filteredResult: any = [];

  patientId!: string;

  optionsList = [
    {
      label: 'Start New Consultation',
      value: 'Start New Consultation',
    },
    // {
    //   label: 'Add symptoms',
    //   value: 'Add symptoms'
    // }, {
    //   label: 'Add appointment detail',
    //   value: 'Add appointment detail'
    // },
    // {
    //   label:'Add Insurance policy',
    //   value:'Add Insurance policy'
    // }
  ];

  existingUserOptionsList = [
    {
      label: 'No! Start New Consultation',
      value: 'Start New Consultation',
    },
    // {
    //   label: 'Yes! Start the Followup Session',
    //   value: 'Follow up Conversation'
    // },
  ];

  addPatientForm!: FormGroup;
  dobPlaceHolder!: string;
  @Input() patientFormStatus!: string;
  @Input() processStatus!: string;

  private patientCache: { [key: string]: any[] } = {};
  private cachedResults: any[] = [];

  conversationService = inject(ConversationService);
  router = inject(Router);
  encryptionService = inject(EncryptionService);
  toasterService = inject(ToastrService);
  constructor(@Inject(MAT_DATE_LOCALE) private mat_date_locale: string) {
    this.minDate = new Date(1900, 0, 1);
    this.maxDate = new Date();
    this.switchPlaceholder();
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

  ngOnInit() {
    this.initForm();
    if (this.userOption === 'Start Consultation') {
      this.fetchPatient('');
    }
    this.searchForm
      .get('searchControl')
      ?.valueChanges.pipe(
        debounceTime(100), // Reduced debounce time for faster response
        distinctUntilChanged(), // Ensure API is only called when the search term changes
        switchMap((searchValue: string) => {
          if (searchValue) {
            this.isLoading = true; // Show loader when API call starts
            return this.searchPatients(searchValue).pipe(
              finalize(() => (this.isLoading = false)) // Hide loader after API call
            );
          } else {
            // When input is empty, restore results from cache or backup
            this.isShowResult = false;
            this.isAddNewPatient = false;
            this.filteredResult = [];
            return of(this.filteredResult); // No need for an API call
          }
        })
      )
      .subscribe();
  }

  onKeydown(event: KeyboardEvent) {
    // Check if the pressed key is 'Enter'
    if (event.key === 'Enter') {
      event.preventDefault(); // Prevent the default 'Enter' behavior (form submission, etc.)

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

  isSearchingForName(value: string): void {
    const namePattern = /^[a-zA-Z\s]*$/;
    if (namePattern.test(value)) {
      this.addPatientForm.get('patientName')?.setValue(value);
      this.addPatientForm.get('patientId')?.setValue('');
    } else {
      this.addPatientForm.get('patientName')?.setValue('');
      this.addPatientForm.get('patientId')?.setValue(value);
    }
  }

  isInvalidInput(control: string, validby: string): boolean {
    return !!(
      this.addPatientForm.get(control)?.hasError(validby) &&
      this.addPatientForm.get(control)?.touched
    );
  }

  initForm() {
    this.searchForm = new FormGroup({
      searchControl: new FormControl(''),
    });
    // this.addPatientForm = new FormGroup({
    //   patientName: new FormControl('', [Validators.required, nameValidatorWithSpace(), Validators.minLength(3), Validators.maxLength(25)]),
    //   patientId: new FormControl('', [Validators.required, idValidator(), Validators.minLength(3), Validators.maxLength(25)]),
    //   gender: new FormControl('', [Validators.required]),
    //   age: new FormControl({ value: '', disabled: true }, []),
    //   height: new FormControl('', [Validators.required]),
    //   weight: new FormControl('', [Validators.required]),
    //   dob: new FormControl('', [Validators.required]),
    //   patientType: new FormControl('', [Validators.required]),
    //   bloodGroup: new FormControl('', [Validators.required]),
    //   symptoms: new FormControl('', [Validators.required]),
    //   searchSymptoms: new FormControl(''),
    // })
  }

  // onDateChange(event: MatDatepickerInputEvent<Date>): void {
  //   const selectedDate = event.value;
  //   if (selectedDate) {
  //     this.age = this.calculateAge(selectedDate);
  //   }
  // }

  // calculateAge(birthDate: Date): number {
  //   const today = new Date();
  //   let age = today.getFullYear() - birthDate.getFullYear();
  //   const monthDifference = today.getMonth() - birthDate.getMonth();
  //   if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
  //     age--;
  //   }
  //   return age;
  // }

  submitPatientDetails(patientDetails: any) {
    if (patientDetails) {
      this.emitoption.emit(conversationOptions.Start_New_Conversation);
      this.conversationService.conversationType.set(
        conversationOptions.Start_New_Conversation
      );
      this.conversationService.patientDetails$.set({ ...patientDetails });
    }
  }

  searchPatients(searchValue: string) {
    return new Observable((observer) => {
      const backupResult = this.filteredResult;

      if (searchValue) {
        // Check if the result is in the cache
        if (this.patientCache[searchValue]) {
          this.filteredResult = this.patientCache[searchValue];
          observer.next(); // Emit the cached result
          setTimeout(() => (this.isLoading = false), 1000);
        } else {
          // If not in cache, call the API
          this.fetchPatient(searchValue).subscribe({
            next: (response: any) => {
              // Store the result in the cache
              this.patientCache[searchValue] = response?.data || [];
              this.filteredResult = this.patientCache[searchValue];
              observer.next(); // Emit the new result
            },
            error: (error: HttpErrorResponse) => {
              this.filteredResult = [];
              observer.error(error);
            },
            complete: () => {
              setTimeout(() => (this.isLoading = false), 1000);
            },
          });
        }
      } else {
        // Reset to the backup result when input is cleared
        this.filteredResult = backupResult;
        observer.next();
        setTimeout(() => (this.isLoading = false), 1000);
      }
    });
  }

  fetchPatient(searchValue: string) {
    return this.conversationService
      .searchPatient({ search_key: searchValue })
      .pipe(
        map((response: any) => {
          if (response) {
            const lastConsultationId = this.encryptionService.encrypt(
              response?.data?.lastconsultation_id
            );
            localStorage.setItem('last_consultation_id', lastConsultationId);

            if (!response?.data?.length) {
              this.isAddNewPatient = true;
              this.isShowResult = true;
            } else {
              this.isShowResult = true;
            }
          }
          setTimeout(() => (this.isLoading = false), 1000);
          return response;
        }),
        catchError((error: HttpErrorResponse) => {
          this.isShowResult = true;
          return of({ data: [] }); // Return an empty result on error
        })
      );
  }

  showExistingPatient(patientDetails: any) {
    console.log(patientDetails, 'patientDetails');
    this.isUserFound = false;
    this.isShowResult = false;
    this.existingPatient = patientDetails;
    this.conversationService.patientId$.set(this.existingPatient.patient_id);
    this.conversationService.existingPatientDetails$.set(this.existingPatient);
    const consultationPayload = {
      patient_id: patientDetails?.patient_id,
      uuid: patientDetails?.uuid,
      name: patientDetails?.name,
      gender: patientDetails?.gender,
      age: patientDetails?.age,
      location: '',
      doctor_id: +localStorage.getItem('doctorId')!,
      time_slot: '',
      height: patientDetails?.height,
      weight: patientDetails?.weight,
      symptoms: '',
      patient_type: '',
      blood: patientDetails?.bloodGroup,
      avatar: null,
      current_medication: null,
      policy_enrolled: false,
      assign_to: null,
      session_type: 1,
      disableValidation: 0
    }
    this.conversationService.startConsultation(consultationPayload).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          localStorage.removeItem('last_consultation_id');
          const last_consultation_id = this.encryptionService.encrypt(response.data?.consultation_model_id);
          localStorage.setItem('last_consultation_id', last_consultation_id);
          const patientId = patientDetails?.uuid ? patientDetails?.uuid : this.encryptionService.getDecryptedData('patientId');
          const encryptSession = this.encryptionService.encrypt(conversationOptions.Start_New_Conversation);
          localStorage.setItem('session_type', encryptSession);
          this.conversationService.selectedLangugae.set('en');
          this.router.navigate([`/doctor/new-consultation/${patientId}`]);
        }
      },
      error: (error) => {
        this.toasterService.error(error?.error?.message);
      },
      complete: () => {

      }
    })
  }

  startConsultation(patientDetails: any, sessionType: number) {
    const payload = {
      patient_id: patientDetails?.patient_id,
      uuid: patientDetails?.uuid,
      name: patientDetails?.name,
      gender: patientDetails?.gender,
      age: patientDetails?.age,
      location: '',
      doctor_id: +localStorage.getItem('doctorId')!,
      time_slot: '',
      height: patientDetails?.height,
      weight: patientDetails?.weight,
      symptoms: '',
      patient_type: '',
      blood: patientDetails?.bloodGroup,
      avatar: null,
      current_medication: null,
      policy_enrolled: false,
      assign_to: null,
      session_type: sessionType,
      disableValidation: 0,
    };
    this.conversationService.startConsultation(payload).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          localStorage.removeItem('last_consultation_id');
          const last_consultation_id = this.encryptionService.encrypt(
            response.data?.consultation_model_id
          );
          localStorage.setItem('last_consultation_id', last_consultation_id);
          const patientId = patientDetails?.uuid
            ? patientDetails?.uuid
            : this.encryptionService.getDecryptedData('patientId');
          const encryptSession = this.encryptionService.encrypt(
            sessionType === 1
              ? conversationOptions.Start_New_Conversation
              : conversationOptions.Follow_Up_Conversation
          );
          localStorage.setItem('session_type', encryptSession);
          this.conversationService.selectedLangugae.set('en');
          if (sessionType === 1) {
            this.router.navigate([`/doctor/new-consultation/${patientId}`]);
          } else {
            this.router.navigate([`/doctor/home/${patientId}`]);
          }
        }
      },
      error: (error) => {
        this.toasterService.error(error?.error?.message);
      },
      complete: () => {},
    });
  }

  searchPatient(event: any) {
    const patientId: string = event.target.value;
    if (patientId) {
      this.patientId = patientId;
      this.conversationService.patientId$.set(this.patientId);
      this.filteredResult = this.patientData.filter((patientData: any) => {
        if (
          (patientData.patientId as string)
            .toLocaleLowerCase()
            .includes(patientId.toLowerCase())
        ) {
          return patientData;
        }
      });
      if (this.filteredResult.length) {
        this.isShowResult = true;
      } else {
        this.isAddNewPatient = true;
        this.isShowResult = true;
      }
    } else {
      this.isShowResult = false;
      this.isAddNewPatient = false;
    }
  }
  chooseOption(option: string) {
    if (option === conversationOptions.Start_New_Conversation) {
      this.isShowResult = true;
      this.isUserFound = false;
      this.filteredResult = [];
      this.emitoption.emit(conversationOptions.Start_New_Conversation);
      this.conversationService.conversationType.set(
        conversationOptions.Start_New_Conversation
      );
    } else {
      this.emitoption.emit(option);
      this.conversationService.conversationType.set(
        conversationOptions.Follow_Up_Conversation
      );
    }
  }

  closeSuggestionBox() {
    this.close.emit(false);
  }

  backtoSearch() {
    this.isUserFound = false;
    this.isShowResult = true;
  }

  clearAll() {
    this.addPatientForm.reset();
  }

  showAddForm() {
    this.isShowForm = true;
    this.isUserFound = false;
    this.patientFormStatus = AddPaitent.ADD_PATIENT;
    this.processStatus = ProcessStatus.START_CONSULTATION;
  }

  // hasAnyValue(): boolean {
  //   return Object.values(this.addPatientForm.controls).some(control => control.value);
  // }

  checkHeight(event: any) {}
}
