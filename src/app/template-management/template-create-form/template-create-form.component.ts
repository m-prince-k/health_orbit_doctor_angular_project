import { CommonService } from './../../shared/services/common.service';
import { ChangeDetectorRef, Component, ElementRef, inject, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Role } from '../../shared/enum/role';
import { AuthService } from '../../shared/services/auth.service';
import { ConversationService } from '../../shared/services/conversation.service';
import { DoctorService } from '../../shared/services/doctor.service';
import { ToasterService } from '../../shared/services/toaster.service';
import { MatRadioChange } from '@angular/material/radio';
import { PermissionDropdownComponent } from '../../shared/components/permission-dropdown/permission-dropdown.component';
import { TemplateService } from '../template.service';
import { HttpErrorResponse } from '@angular/common/http';
import { GENERATETEMPLATE } from '../template.modal';
interface Doctor {
  id: number;
  full_name: string;
  email: string;
  name: string;
}
@Component({
  selector: 'app-template-create-form',
  standalone: true,
  imports: [SharedModule, PermissionDropdownComponent],
  templateUrl: './template-create-form.component.html',
  styleUrl: './template-create-form.component.scss'
})
export class TemplateCreateFormComponent {

  modalService = inject(MatDialog);
  @ViewChild('createTemplate', { static: true }) createTemplate!: TemplateRef<unknown>;
  @ViewChild('changeToCommunity', { static: true }) changeToCommunity!: TemplateRef<unknown>;

  createTemplateForm!: FormGroup;
  authService = inject(AuthService);
  doctorService = inject(DoctorService);
  templateService = inject(TemplateService);
  CommonService = inject(CommonService);
  loginRole = Role;

  doctorList!: Array<{ id: number, full_name: string }>;
  // org selected doctors

  orgSelectedDoctors: Doctor[] = [];
  organizationList!: Array<{ id: number, full_name: string, doctors: [] }>;
  specialityList!: Array<{ id: number, name: string, doctors: [] }>;

  templatePermission: string[] = ['Global', 'Doctor', 'Organisation', 'Speciality'];
  selectedPermission: string = 'Global';



  isShowAnotherDropdown: boolean = false;
  template_Permission: string = '';
  patchTemplateAccess: string = '';
  patchDoctors: string = '';
  showEditPermissions: boolean = false;
  save_asDraft: boolean = false;
  template_id?: number;
  ;






  constructor(private conversationService: ConversationService, private router: Router, private cdRef: ChangeDetectorRef,
    private toasterService: ToasterService,) { }
  ngOnInit(): void {
    this.intitializeTemplateForm();
    if (this.authService.loginRole === this.loginRole.ROLE_O) {
      this.templatePermission = ['Doctor', 'Speciality'];
    }
    const storedData = sessionStorage.getItem('templateData');
    if (storedData) {
      const data = JSON.parse(storedData);
      this.showEditPermissions = true;
      this.patchTemplateForm(data);
      this.template_id = data?.id;
      this.template_Permission = data?.template_type || "";
      this.patchTemplateAccess = data?.template_access_records?.[0]?.specialities || data?.template_access_records?.[0]?.organisations || "";
      this.patchDoctors = data?.template_access_records?.[0]?.visibility_to || "";
    }
    // });
  }
  intitializeTemplateForm() {
    this.createTemplateForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      content: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      template_type: new FormControl(''),
      organisations: new FormControl(),
      specialities: new FormControl(),
      visibility_to: new FormControl(),
    })
  }
  patchTemplateForm(data: any) {
    this.createTemplateForm.patchValue({
      name: data.name || '',
      content: data.content || '',
      description: data.description || '',
      // template_type: data.template_type || '',
      // organisations: data.template_access_records?.[0]?.organisations || null,
      // specialities: data.template_access_records?.[0]?.specialities || null,
      // visibility_to: data.template_access_records?.[0]?.visibility_type || null
    });
  }


  setPermission() {
    this.createTemplateForm.patchValue({
      template_type: '',
      visibility_to: [],
      organisations: [],
      specialities: []
    });

    this.createTemplateForm.get('template_type')?.setValue('global');
    this.modalService.open(this.createTemplate, {
      panelClass: 'createTemplate',
      width: '800px',
      disableClose: true,
    })
  }
  onPermissionChange(event: MatRadioChange) {
    if (event.value === "Doctor") {
      this.fetchDoctorList();
    } else if (event.value === 'Organisation') {
      this.fetchOrganizationList();
      this.fetchDoctorList();
    } else if (event.value === 'Speciality') {
      this.fetchSpecialityList();
      this.fetchDoctorList();

    }
    this.selectedPermission = event.value;

    this.createTemplateForm.patchValue({
      visibility_to: [],
      organisations: [],
      speciality: [],
    });

    this.createTemplateForm.get('visibility_to')?.clearValidators();
    this.createTemplateForm.get('Organisations')?.clearValidators();
    this.createTemplateForm.get('Speciality')?.clearValidators();

    // Apply validator only for the selected field
    if (this.selectedPermission === 'Doctor') {
      this.createTemplateForm.get('visibility_to')?.setValidators([Validators.required]);
    } else if (this.selectedPermission === 'Organisation') {
      this.createTemplateForm.get('organisations')?.setValidators([Validators.required]);
    } else if (this.selectedPermission === 'Speciality') {
      this.createTemplateForm.get('Speciality')?.setValidators([Validators.required]);
    } else if (this.selectedPermission === 'Global') {
      this.createTemplateForm.get('visibility_to')?.clearValidators();
      this.createTemplateForm.get('organisations')?.clearValidators();
      this.createTemplateForm.get('Speciality')?.clearValidators();
    }
    this.createTemplateForm.get('visibility_to')?.updateValueAndValidity();
    this.createTemplateForm.get('organisations')?.updateValueAndValidity();
    this.createTemplateForm.get('Speciality')?.updateValueAndValidity();
  }
  closeDialog() {
    this.modalService.closeAll();
  }
  createTemplatePayload() {
    console.log(this.createTemplateForm.value, "createTemplateForm");
    if (this.createTemplateForm.invalid) {
      this.toasterService.showToaster({
        title: "Error",
        message: "Please fill the required fields",
      }, 'error-light');
      return;
    }
    const payload = {
      ...this.createTemplateForm.value,
      template_type: this.createTemplateForm.value.template_type?.toLowerCase()
        || "draft",
      visibility_to: this.createTemplateForm.value.visibility_to?.map((doctor: Doctor) => doctor.id),
      organisations: this.createTemplateForm.value.organisations?.map((organisations: Doctor) => organisations.id),
      specialities: this.createTemplateForm.value.specialities?.map((specialities: Doctor) => specialities.id),
    }
    if (this.save_asDraft) {
      payload.is_draft = true;
    }
    if (this.template_id) {
      payload.template_id = this.template_id;
      ;
      payload.template_type = this.createTemplateForm.value.template_type?.toLowerCase()
      if (payload.template_type === "") {
        delete payload.template_type;
      }
    }
    this.generateTemplate(payload);

  }
  savePermissions() {
    this.showEditPermissions = true;
    this.template_Permission = this.createTemplateForm.value.template_type;
    // this.patchTemplateAccess= this.createTemplateForm.value.specialities?.map((specialities: Doctor) => specialities.name) || this.createTemplateForm.value.organisations?.map((organisations: Doctor) => organisations.full_name) || "",
    // this.patchDoctors= this.createTemplateForm.value.visibility_to?.map((doctor: Doctor) => doctor.name ? doctor.full_name: "")|| "";
    this.patchTemplateAccess = this.createTemplateForm.value.specialities?.length
      ? this.createTemplateForm.value.specialities.map((speciality: Doctor) => speciality.name)
      : this.createTemplateForm.value.organisations?.map((organisation: Doctor) => organisation.full_name) || [];

    this.patchDoctors = this.createTemplateForm.value.visibility_to?.map((doctor: Doctor) =>
      doctor.full_name ? doctor.full_name : doctor.name) || [];

    this.closeDialog();

  }
  private fetchSpecialityList() {
    const payload = { search_key: '', search_column: '', page: 1, per_page: 9999 }
    this.doctorService.retrieveSpecialization(payload).subscribe({
      next: (response: any) => {
        if (response) {
          this.specialityList = response.data?.map((speciallityList: any) => {
            return {
              id: speciallityList.id,
              name: speciallityList.name,
              doctors: speciallityList.doctors?.map((doctor: any) => {
                return {
                  id: doctor?.id,
                  name: doctor?.name,
                  email: doctor?.email
                }
              })
            }
          });
          this.cdRef.detectChanges();

        }
      }
    });
  }


  private generateTemplate(payload: GENERATETEMPLATE) {
    if (payload) {
      // this.templateService.createTemplate(payload).subscribe({
      const apiCall = payload?.template_id
        ? this.templateService.editTemplate(payload)
        : this.templateService.createTemplate(payload);
      apiCall.subscribe({
        next: (response: any) => {
          if (response && response.status === 200) {
            this.toasterService.showToaster({
              title: 'Success',
              message: response?.message,
            }, 'success-light');
            // this.closeDialog();
            this.template_id=undefined;
            this.showEditPermissions=false;
            this.save_asDraft=false;
            console.log(response, "response")
            sessionStorage.removeItem('templateData');
            this.createTemplateForm.reset();

          }
        },
        error: (error: HttpErrorResponse) => {
          this.toasterService.showToaster({
            title: "Error",
            message: error.error.message || error.error,
          }, 'error-light');
        },
        complete: () => {

        }
      })
    }
  }


  isValueSelected(event: any) {
    console.log(event, "event");
    this.isShowAnotherDropdown = event;
    this.orgSelectedDoctors = event?.flatMap((obj: any) => obj.doctors || null);
    console.log(this.orgSelectedDoctors, "orgSelectedDoctors")
  }
  private fetchList(roleId: number) {
    const payload = {
      search_key: "",
      search_column: "",
      page: 1,
      per_page: 9999,
      role_id: roleId
    };

    return this.doctorService.retrieveDoctorHistory(payload);
  }

  fetchDoctorList() {
    this.fetchList(2).subscribe({
      next: (response: any) => {
        if (response) {
          this.doctorList = response.data.filter((doctorList: any) => doctorList.role === Role.ROLE_D);
          this.cdRef.detectChanges();
          console.log(this.doctorList, "dsflkkl")
        }

      }
    });
  }


  fetchOrganizationList() {
    this.fetchList(1).subscribe({
      next: (response: any) => {
        if (response) {
          this.organizationList = response.data.filter((doctorList: any) => doctorList.role === Role.ROLE_O);
          this.cdRef.detectChanges();
        }
      }
    });
  }

  editPermission() {
    this.setPermission()
  }
  saveAsDraft() {
    this.save_asDraft = true;
    this.createTemplatePayload();
  }

}
