import { CommonService } from './../../shared/services/common.service';
import { Component, ElementRef, inject, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { FormGroup, AbstractControl, FormControl, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { SharedModule } from '../../shared/shared.module';
import { AuthService } from '../../shared/services/auth.service';
import { Role, RoleCode } from '../../shared/enum/role';
import { MatRadioChange } from '@angular/material/radio';
import { ConversationService } from '../../shared/services/conversation.service';
import { ToasterService } from '../../shared/services/toaster.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject, takeUntil } from 'rxjs';
import { TemplateService } from '../template.service';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
interface Doctor {
  id: number;
  name: string;
  email: string;
}
@Component({
  selector: 'app-template-list',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './template-list.component.html',
  styleUrl: './template-list.component.scss'
})
export class TemplateListComponent {

  tableColumn = [
    'sr.no',
    'Template Name',
    'Created By',
    'Created At',
    'Permission',
    'Template Specialty',
    'Organization',
    'Status',
    'Visibility',
    'Action',
  ];

  checked = false;
  disabled = false;
  modalService = inject(MatDialog);
  @ViewChild('createTemplate', { static: true }) createTemplate!: TemplateRef<unknown>;
  @ViewChild('changeToCommunity', { static: true }) changeToCommunity!: TemplateRef<unknown>;
  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>
  // Column definitions for the table
  private destroy$: Subject<void> = new Subject<void>();
  doctorList!: Array<{ id: number, name: string }>;
  organizationList!: Array<{ id: number, name: string, doctors: [] }>;
  specialityList!: Array<{ id: number, name: string, doctors: [] }>;
  createTemplateForm!: FormGroup;
  otpForm!: FormGroup;
  searchForm!: FormGroup;
  otpBox: string[] = new Array(6).fill('');
  CommonService = inject(CommonService);
  authService = inject(AuthService);
  templateService = inject(TemplateService);
  commonService = inject(CommonService);


  loginRole = Role;
  otpControlArray: Array<AbstractControl> = [];

  selectedDoctors: Doctor[] = [];

  templatePermission: string[] = ['Public', 'Individual', 'Organisation', 'Speciality'];

  selectedPermission!: string;
  dataSource: any;

  templateListBackup: any;

  pageSize!: number;
  page!: number;
  totalItem!: number;


  constructor(private conversationService: ConversationService, private router: Router,
    private toasterService: ToasterService,) { }
  ngOnInit(): void {
    this.intitializeTemplateForm();
    this.intitializeOtpForm();
    this.fetchtemplateList();
    this.searchForm = new FormGroup({
      search: new FormControl('')
    });
    this.searchForm.get('search')?.valueChanges
      .pipe(
        debounceTime(500),
        distinctUntilChanged()
      )
      .subscribe((searchKey: string) => {
        this.templateService.fetchTemplateSearched(searchKey || '').pipe(takeUntil(this.destroy$)).subscribe({
          next: (response: any) => {
            if (response && response?.status === 200) {
              this.dataSource = response?.data;
              this.totalItem = response?.meta?.total;
              this.pageSize = response?.meta?.per_page;
              this.page = response?.meta?.current_page;
              this.templateListBackup = this.dataSource;
              this.toasterService.showToaster({ title: 'Success', message: response?.message }, 'success-light',);

            }
          },
          error: (error: HttpErrorResponse) => {
            this.toasterService.showToaster({
              title: 'Error',
              message: error?.error?.message || error?.error || error?.error?.error
            }, 'error-light');
          }
        });
      });


    if (this.authService.loginRole === this.loginRole.ROLE_O) {
      this.templatePermission = ['Individual', 'Speciality'];
    }
  }


  onPageChange(event: any) {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.fetchtemplateList();
  }
  // Sample methods for table actions

  addToCommunity(element: any, i: number) {
    console.log('Start New Session:', element);
    this.modalService.open(this.changeToCommunity, {
      panelClass: 'changeToCommunity',
      width: '450px',
      disableClose: true,
    })
  }

  addTemplate() {
    // this.modalService.open(this.createTemplate, {
    //   panelClass: 'createTemplate',
    //   width: '1120px',
    //   disableClose: true,
    // })
    sessionStorage.removeItem('templateData');
    this.router.navigate(['/home/organisation/templatelist/template-form']);
  }
  intitializeTemplateForm() {
    this.createTemplateForm = new FormGroup({
      TemplateName: new FormControl('', [Validators.required]),
      TemplateInstruction: new FormControl('', [Validators.required]),
      TemplateDescription: new FormControl('', [Validators.required]),
      permission: new FormControl('Public', [Validators.required]), //
      organization: new FormControl(null, [Validators.required]),
      organizationDoctors: new FormControl({ value: [], disabled: true },),
      specialityDoctors: new FormControl({ value: [], disabled: true },),
      speciality: new FormControl(null, [Validators.required]),
      Individual_doctors: new FormControl(null, [Validators.required]),
      //  public: new FormControl([], [Validators.required])
    });
    this.searchForm = new FormGroup({
      search: new FormControl('')
    })
  }

  onPermissionChange(event: MatRadioChange) {
    this.createTemplateForm.reset();
    this.selectedDoctors = [];
    this.selectedPermission = event.value;

    this.createTemplateForm.patchValue({
      Individual_doctors: null,
      organization: null,
      speciality: null,
      organizationDoctors: [],
      specialityDoctors: []

    });

    // this.createTemplateForm.get('Individual_doctors')?.clearValidators();
    // this.createTemplateForm.get('organization')?.clearValidators();
    // this.createTemplateForm.get('speciality')?.clearValidators();

    // Apply validator only for the selected field
    // if (this.selectedPermission === 'Individual') {
    //   this.createTemplateForm.get('Individual_doctors')?.setValidators([Validators.required]);
    //   this.createTemplateForm.get('organizationDoctors')?.disable();
    //   this.createTemplateForm.get('specialityDoctors')?.disable();
    // } else if (this.selectedPermission === 'Organisation') {
    //   this.createTemplateForm.get('specialityDoctors')?.disable();
    //   this.createTemplateForm.get('organization')?.setValidators([Validators.required]);
    // } else if (this.selectedPermission === 'Speciality') {
    //   this.createTemplateForm.get('speciality')?.setValidators([Validators.required]);
    //   this.createTemplateForm.get('organizationDoctors')?.disable();
    // } else if (this.selectedPermission === 'Public') {
    //   this.createTemplateForm.get('organizationDoctors')?.disable();
    //   this.createTemplateForm.get('specialityDoctors')?.disable();
    //   this.createTemplateForm.get('Individual_doctors')?.clearValidators();
    //   this.createTemplateForm.get('organization')?.clearValidators();
    //   this.createTemplateForm.get('speciality')?.clearValidators();
    // }


    // this.createTemplateForm.get('Individual_doctors')?.updateValueAndValidity();
    // this.createTemplateForm.get('organization')?.updateValueAndValidity();
    // this.createTemplateForm.get('speciality')?.updateValueAndValidity();
    // this.createTemplateForm.get('organizationDoctors')?.updateValueAndValidity();
  }


  onKeydown(event: KeyboardEvent) {
    // Check if the pressed key is 'Enter'
    if (event.key === 'Enter') {
      event.preventDefault();  // Prevent the default 'Enter' behavior (form submission, etc.)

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
  intitializeOtpForm() {
    this.otpForm = new FormGroup({
      otp0: new FormControl('', [Validators.required]),
      otp1: new FormControl('', [Validators.required]),
      otp2: new FormControl('', [Validators.required]),
      otp3: new FormControl('', [Validators.required]),
      otp4: new FormControl('', [Validators.required]),
      otp5: new FormControl('', [Validators.required])
    });
    this.otpControlArray = Object.keys(this.otpForm.controls).map(key => this.otpForm.controls[key]);
  }
  onKeyDown(event: KeyboardEvent, index: number) {
    if (event.key === 'Backspace' && !this.otpControlArray[index].value) {
      const prevInput = this.otpInputs.toArray()[index - 1];
      if (prevInput) {
        this.otpControlArray[index - 1].setValue('');
        prevInput.nativeElement.focus();
      }
    }
  }

  onInput(event: Event, index: number) {
    const nextInput = this.otpInputs.toArray()[index + 1];
    if (nextInput) {
      nextInput.nativeElement.focus();
    }
  }


  onPaste(event: ClipboardEvent, index: number) {
    event.preventDefault();
    const clipboardData = event.clipboardData?.getData('text');
    if (clipboardData && clipboardData?.length === this.otpControlArray?.length) {
      clipboardData.split('').forEach((char, index) => {
        if (this.otpControlArray[index]) {
          this.otpControlArray[index].setValue(char);
        }
      });
      this.otpInputs.last.nativeElement.focus();
    }
  }

  generateTemplate() {
    if (this.selectedPermission === "Public") {
      this.createTemplateForm.get('Individual_doctors')?.clearValidators();
      this.createTemplateForm.get('organization')?.clearValidators();
      this.createTemplateForm.get('speciality')?.clearValidators();
      this.createTemplateForm.get('Individual_doctors')?.updateValueAndValidity();
      this.createTemplateForm.get('organization')?.updateValueAndValidity();
      this.createTemplateForm.get('speciality')?.updateValueAndValidity();
      this.createTemplateForm.get('permission')?.setValue("Public");
    }
    if (this.createTemplateForm.invalid) {
      console.log("fill all deatils...");
      return;
    }
    let payload = { ...this.createTemplateForm.value };
    if (this.authService.loginRole === this.loginRole.ROLE_O || this.authService.loginRole === this.loginRole.ROLE_A) {
      const payload = this.createTemplateForm.value;
      if (this.selectedPermission === 'Individual') {
        payload.Individual_doctors = this.createTemplateForm.value.Individual_doctors;
      } else if (this.selectedPermission === 'Organisation') {
        payload.organization = this.createTemplateForm.value.organization;
      } else if (this.selectedPermission === 'Speciality') {
        payload.speciality = this.createTemplateForm.value.speciality;
      } else {
        payload.permission = 'Public';

      }
    } else {
      delete payload.permission;
      delete payload.speciality;
      delete payload.organization;
      delete payload.Individual_doctors;

    }
    console.log(payload);
    this.closeDialog();
  }
  closeDialog() {
    this.createTemplateForm.reset();
    this.onPermissionChange({ value: 'Public' } as MatRadioChange);
    this.modalService.closeAll();
  }
  onOrganizationsChange(selectedOrganizationIds: number[]): void {

    const organizationDoctorsControl = this.createTemplateForm.get('organizationDoctors');

    if (!organizationDoctorsControl) {
      console.error('Form control organizationDoctors is not defined.');
      return;
    }

    if (selectedOrganizationIds?.length > 0) {
      organizationDoctorsControl.enable();
      const selectedDoctors = this.organizationList
        .filter((org: { id: number; }) => selectedOrganizationIds.includes(org.id))
        .flatMap((org: { doctors: any; }) => org.doctors);
      const uniqueDoctors = Array.from(new Map(selectedDoctors.map(doc => [doc.id, doc])).values());
      this.selectedDoctors = uniqueDoctors;
    } else {
      organizationDoctorsControl.disable();
      this.selectedDoctors = [];
    }
  }
  onSpeciallityChange(selectedSpecialiizationIds: number[]): void {
    const specializationControl = this.createTemplateForm.get('specialityDoctors');

    if (!specializationControl) {
      console.error('Form control specialityDoctors is not defined.');
      return;
    }

    if (selectedSpecialiizationIds?.length > 0) {
      specializationControl.enable();
      const selectedDoctors = this.specialityList
        .filter((speciality: { id: number; }) => selectedSpecialiizationIds.includes(speciality.id))
        .flatMap((speciality: { doctors: any; }) => speciality.doctors);
      const uniqueDoctors = Array.from(new Map(selectedDoctors.map(doc => [doc.id, doc])).values());
      this.selectedDoctors = uniqueDoctors;
    } else {
      specializationControl.disable();
      this.selectedDoctors = [];
    }
  }
  fetchtemplateList() {
    this.templateService.fetchTemplateList(this.page, 10).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          this.dataSource = response?.data;
          this.totalItem = response?.meta?.total;
          this.pageSize = response?.meta?.per_page;
          this.page = response?.meta?.current_page;
          this.templateListBackup = this.dataSource;
          this.toasterService.showToaster({ title: 'Success', message: response?.message }, 'success-light',);

        }
      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.showToaster({
          title: 'Error',
          message: error?.error?.message || error?.error || error?.error?.error
        }, 'error-light');
      }
    });
  }
  getSearchedData() {
    this.templateService.fetchTemplateList().pipe(takeUntil(this.destroy$)).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          this.dataSource = response?.data;
          this.totalItem = response?.meta?.total;
          this.pageSize = response?.meta?.per_page;
          this.page = response?.meta?.current_page;
          this.templateListBackup = this.dataSource;
          this.toasterService.showToaster({ title: 'Success', message: response?.message }, 'success-light',);

        }
      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.showToaster({
          title: 'Error',
          message: error?.error?.message || error?.error || error?.error?.error
        }, 'error-light');
      }
    });
  }
  toggleStatus(element: any) {
    console.log(element)
    let payload = { template_id: element.id, is_active: !element.is_active };

    this.templateService.setTemplateStatus(payload).subscribe({
      next: (response: any) => {
        if (response && response.status === 200) {
          element.is_active = !element.is_active;
          element.status = element.is_active ? 'Active' : 'In-active';

          this.toasterService.showToaster(
            {
              title: 'Success',
              message: response?.message,
            },
            'success-light'
          );
        }
      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.showToaster(
          {
            title: 'Error',
            message: error.error.message || error.error,
          },
          'error-light'
        );
      }
    });
  }
  deleteTemplate(element: any): void {
    this.templateService.deleteTemplate(element).subscribe({
      next: (response: any) => {
        if (response && response.status === 200) {
          this.toasterService.showToaster(
            {
              title: 'Success',
              message: response?.message,
            },
            'success-light'
          );
          this.fetchtemplateList();
        }
      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.showToaster(
          {
            title: 'Error',
            message: error.error.message || error.error,
          },
          'error-light'
        );
      }
    });
  }
  editTemplate(element: any): void {
    this.templateService.getTemplatePreview(element).pipe(takeUntil(this.destroy$)).subscribe((res: any) => {
      if (res && res.status === 200) {
        // this.CommonService.setTemplateData(res?.data);
        const templateData = res.data[0];
        sessionStorage.setItem('templateData', JSON.stringify(templateData));
        this.router.navigate(['/home/organisation/templatelist/template-form']);
        this.toasterService.showToaster({ title: 'Success', message: res?.message }, 'success-light',);
      } else {
        this.toasterService.showToaster({ title: 'Error', message: "Failed to Fetching templates!" }, 'error-light');
      }
    });
  }
}