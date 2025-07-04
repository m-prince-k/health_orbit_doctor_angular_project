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
import { CommonModule, DatePipe } from '@angular/common';
interface Doctor {
  id: number;
  name: string;
  email: string;
}
@Component({
  selector: 'app-template-list',
  imports: [SharedModule, CommonModule, DatePipe],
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
    'Active',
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

  pageSize: number = 10;
  page!: number;
  totalItem!: number;


  constructor(private conversationService: ConversationService, private router: Router,
    private toasterService: ToasterService,) { }
  ngOnInit(): void {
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


  previewTemplate(templateUrl:string){
    window.open(templateUrl, '_blank');
  }


  switichStatus(templateId: number, status: string) {
    this.templateService.changeTemplateStatus(templateId, { status: status }).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          this.toasterService.showToaster({
            title: 'Success',
            message: response?.message
          }, 'success-light');
          console.log(response);
          this.fetchtemplateList();
        }
      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.showToaster({
          title: 'Error',
          message: error.error.message || error.error || error.message
        },'error-light');
      }
    })
  }

  onPageChange(event: any) {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.fetchtemplateList();
  }
  // Sample methods for table actions

  addToCommunity(element: any, i: number) {
    this.modalService.open(this.changeToCommunity, {
      panelClass: 'changeToCommunity',
      width: '450px',
      disableClose: true,
    })
  }

  addTemplate() {
    sessionStorage.removeItem('templateData');
    this.router.navigate(['/home/organisation/templatelist/template-form']);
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
    this.templateService.fetchTemplateList(this.page, this.pageSize).pipe(takeUntil(this.destroy$)).subscribe({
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
  getSearchedData() {
    this.templateService.fetchTemplateList().pipe(takeUntil(this.destroy$)).subscribe({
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
  editTemplate(templateId: string): void {
    this.router.navigate(['/home/organisation/templatelist/template-form/' + templateId]);
  }
}