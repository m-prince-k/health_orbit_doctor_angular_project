import { CommonModule, DatePipe } from '@angular/common';
import { Component, ElementRef, inject, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup, AbstractControl, FormControl, FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatRadioChange } from '@angular/material/radio';
import { Router } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import { Role } from '../../../shared/enum/role';
import { AuthService } from '../../../shared/services/auth.service';
import { CommonService } from '../../../shared/services/common.service';
import { ConversationService } from '../../../shared/services/conversation.service';
import { ToasterService } from '../../../shared/services/toaster.service';
import { TemplateService } from '../../../template-management/template.service';
interface Doctor {
  id: number;
  name: string;
  email: string;
}
@Component({
  selector: 'app-admin-feedback-component',
  standalone: true,
  imports: [SharedModule, CommonModule, DatePipe],
  templateUrl: './admin-feedback-component.component.html',
  styleUrl: './admin-feedback-component.component.scss'
})
export class AdminFeedbackComponentComponent {
  tableColumn = [
    'sr.no',
    'Type',
    'Name',
    'Country',
    'Rating',
    'Comments',
    'Date',
  ];
  private readonly _formBuilder = inject(FormBuilder);


  // checked = false;
  // disabled = false;
  // modalService = inject(MatDialog);
  // @ViewChild('createTemplate', { static: true }) createTemplate!: TemplateRef<unknown>;
  // @ViewChild('changeToCommunity', { static: true }) changeToCommunity!: TemplateRef<unknown>;
  // @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>
  // Column definitions for the table
  private destroy$: Subject<void> = new Subject<void>();
  // doctorList!: Array<{ id: number, name: string }>;
  // organizationList!: Array<{ id: number, name: string, doctors: [] }>;
  // specialityList!: Array<{ id: number, name: string, doctors: [] }>;
  otpForm!: FormGroup;
  searchForm!: FormGroup;
  otpBox: string[] = new Array(6).fill('');
  // CommonService = inject(CommonService);
  // authService = inject(AuthService);
  // templateService = inject(TemplateService);
  conservationService = inject(ConversationService);

  // loginRole = Role;
  // otpControlArray: Array<AbstractControl> = [];

  // selectedDoctors: Doctor[] = [];

  // templatePermission: string[] = ['Public', 'Individual', 'Organisation', 'Speciality'];

  selectedPermission!: string;
  dataSource: any;

  templateListBackup: any;

  pageSize: number = 10;
  page!: number;
  totalItem!: number;
  selctedkey: string = '';
  toppings: FormGroup;


  constructor(private conversationService: ConversationService, private router: Router,
    private toasterService: ToasterService, private fb: FormBuilder) {
    this.toppings = this.fb.group({
      selectAll: "all",
      summary: "summary",
      optimize: "optimize"
    });
  }
  ngOnInit(): void {
    this.fetchfeedbackList();
    // this.searchForm = new FormGroup({
    //   search: new FormControl('')
    // });
    // this.searchForm.get('search')?.valueChanges
    //   .pipe(
    //     debounceTime(500),
    //     distinctUntilChanged()
    //   )
    //   .subscribe((searchKey: string) => {
    //     this.templateService.fetchTemplateSearched(searchKey || '').pipe(takeUntil(this.destroy$)).subscribe({
    //       next: (response: any) => {
    //         if (response && response?.status === 200) {
    //           this.dataSource = response?.data;
    //           this.totalItem = response?.meta?.total;
    //           this.page = response?.meta?.current_page;
    //           this.templateListBackup = this.dataSource;
    //           this.toasterService.showToaster({ title: 'Success', message: response?.message }, 'success-light',);

    //         }
    //       },
    //       error: (error: HttpErrorResponse) => {
    //         this.toasterService.showToaster({
    //           title: 'Error',
    //           message: error?.error?.message || error?.error || error?.error?.error
    //         }, 'error-light');
    //       }
    //     });
    //   });


    // if (this.authService.loginRole === this.loginRole.ROLE_O) {
    //   this.templatePermission = ['Individual', 'Speciality'];
    // }
  }


  onPageChange(event: any) {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.fetchfeedbackList();
  }
  // Sample methods for table actions

  // addToCommunity(element: any, i: number) {
  //   this.modalService.open(this.changeToCommunity, {
  //     panelClass: 'changeToCommunity',
  //     width: '450px',
  //     disableClose: true,
  //   })
  // }

  // addTemplate() {
  //   sessionStorage.removeItem('templateData');
  //   this.router.navigate(['/home/organisation/templatelist/template-form']);
  // }
  // onPermissionChange(event: MatRadioChange) {
  //   this.createTemplateForm.reset();
  //   this.selectedDoctors = [];
  //   this.selectedPermission = event.value;

  //   this.createTemplateForm.patchValue({
  //     Individual_doctors: null,
  //     organization: null,
  //     speciality: null,
  //     organizationDoctors: [],
  //     specialityDoctors: []

  //   });
  // }

  // closeDialog() {
  //   this.createTemplateForm.reset();
  //   this.onPermissionChange({ value: 'Public' } as MatRadioChange);
  //   this.modalService.closeAll();
  // }
  // onOrganizationsChange(selectedOrganizationIds: number[]): void {

  //   const organizationDoctorsControl = this.createTemplateForm.get('organizationDoctors');

  //   if (!organizationDoctorsControl) {
  //     console.error('Form control organizationDoctors is not defined.');
  //     return;
  //   }

  //   if (selectedOrganizationIds?.length > 0) {
  //     organizationDoctorsControl.enable();
  //     const selectedDoctors = this.organizationList
  //       .filter((org: { id: number; }) => selectedOrganizationIds.includes(org.id))
  //       .flatMap((org: { doctors: any; }) => org.doctors);
  //     const uniqueDoctors = Array.from(new Map(selectedDoctors.map(doc => [doc.id, doc])).values());
  //     this.selectedDoctors = uniqueDoctors;
  //   } else {
  //     organizationDoctorsControl.disable();
  //     this.selectedDoctors = [];
  //   }
  // }
  // onSpeciallityChange(selectedSpecialiizationIds: number[]): void {
  //   const specializationControl = this.createTemplateForm.get('specialityDoctors');

  //   if (!specializationControl) {
  //     console.error('Form control specialityDoctors is not defined.');
  //     return;
  //   }

  //   if (selectedSpecialiizationIds?.length > 0) {
  //     specializationControl.enable();
  //     const selectedDoctors = this.specialityList
  //       .filter((speciality: { id: number; }) => selectedSpecialiizationIds.includes(speciality.id))
  //       .flatMap((speciality: { doctors: any; }) => speciality.doctors);
  //     const uniqueDoctors = Array.from(new Map(selectedDoctors.map(doc => [doc.id, doc])).values());
  //     this.selectedDoctors = uniqueDoctors;
  //   } else {
  //     specializationControl.disable();
  //     this.selectedDoctors = [];
  //   }
  // }
  fetchfeedbackList() {
    this.selctedkey = this.toppings?.value;
    this.conservationService.adminFeedbackList(this.page, this.pageSize, this.selctedkey).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          this.dataSource = response?.data;
          this.totalItem = response?.meta?.total;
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
  // getSearchedData() {
  //   this.templateService.fetchTemplateList().pipe(takeUntil(this.destroy$)).subscribe({
  //     next: (response: any) => {
  //       if (response && response?.status === 200) {
  //         this.dataSource = response?.data;
  //         this.totalItem = response?.meta?.total;
  //         this.page = response?.meta?.current_page;
  //         this.templateListBackup = this.dataSource;
  //         this.toasterService.showToaster({ title: 'Success', message: response?.message }, 'success-light',);

  //       }
  //     },
  //     error: (error: HttpErrorResponse) => {
  //       this.toasterService.showToaster({
  //         title: 'Error',
  //         message: error?.error?.message || error?.error || error?.error?.error
  //       }, 'error-light');
  //     }
  //   });
  // }
  // toggleStatus(element: any) {
  //   let payload = { template_id: element.id, is_active: !element.is_active };

  //   this.templateService.setTemplateStatus(payload).subscribe({
  //     next: (response: any) => {
  //       if (response && response.status === 200) {
  //         element.is_active = !element.is_active;
  //         element.status = element.is_active ? 'Active' : 'In-active';

  //         this.toasterService.showToaster(
  //           {
  //             title: 'Success',
  //             message: response?.message,
  //           },
  //           'success-light'
  //         );
  //       }
  //     },
  //     error: (error: HttpErrorResponse) => {
  //       this.toasterService.showToaster(
  //         {
  //           title: 'Error',
  //           message: error.error.message || error.error,
  //         },
  //         'error-light'
  //       );
  //     }
  //   });
  // }
  // deleteTemplate(element: any): void {
  //   this.templateService.deleteTemplate(element).subscribe({
  //     next: (response: any) => {
  //       if (response && response.status === 200) {
  //         this.toasterService.showToaster(
  //           {
  //             title: 'Success',
  //             message: response?.message,
  //           },
  //           'success-light'
  //         );
  //         this.fetchtemplateList();
  //       }
  //     },
  //     error: (error: HttpErrorResponse) => {
  //       this.toasterService.showToaster(
  //         {
  //           title: 'Error',
  //           message: error.error.message || error.error,
  //         },
  //         'error-light'
  //       );
  //     }
  //   });
  // }
  editTemplate(templateId: string): void {
    this.router.navigate(['/home/organisation/templatelist/template-form/' + templateId]);
  }
  filterForSelctionType() {
    //   if (event.value === 'All') {
    //     this.dataSource = this.templateListBackup;
    //   } else {
    //     this.dataSource = this.templateListBackup.filter((template: any) => template.permission === event.value);
    //   }
  }
  toggleAllSelection() {
    const selectAllChecked = this.toppings.get('selectAll')?.value;
    this.toppings.patchValue({
      summary: selectAllChecked,
      optimize: selectAllChecked
    });
    this.fetchfeedbackList();
  }

  checkSelectAllState() {
    const summary = this.toppings.get('summary')?.value;
    const optimize = this.toppings.get('optimize')?.value;

    this.toppings.patchValue({
      selectAll: summary && optimize
    }, { emitEvent: false });
  }
}