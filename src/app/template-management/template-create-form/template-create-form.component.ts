import { Component, ElementRef, inject, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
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
  name: string;
  email: string;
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
  loginRole = Role;

  doctorList!: Array<{ id: number, full_name: string }>;
  // org selected doctors

  orgSelectedDoctors: Doctor[] = [];
  organizationList!: Array<{ id: number, full_name: string, doctors: [] }>;
  specialityList!: Array<{ id: number, name: string, doctors: [] }>;

  templatePermission: string[] = ['global', 'doctor', 'organisation', 'speciality'];
  selectedPermission: string = 'global';



  isShowAnotherDropdown: boolean = false;






  constructor(private conversationService: ConversationService, private router: Router,
    private toasterService: ToasterService,) { }
  ngOnInit(): void {
    this.intitializeTemplateForm();
    if (this.authService.loginRole === this.loginRole.ROLE_O) {
      this.templatePermission = ['doctor', 'speciality'];
    }
  }
  intitializeTemplateForm() {
    this.createTemplateForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      content: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      template_type: new FormControl('global', [Validators.required]), //
      organizations: new FormControl(),
      speciality: new FormControl(),
      visibility_to: new FormControl(),
    })
  }
  setPermission() {
    this.modalService.open(this.createTemplate, {
      panelClass: 'createTemplate',
      width: '800px',
      disableClose: true,
    })
  }
  onPermissionChange(event: MatRadioChange) {
    if (event.value === "doctor") {
      this.fetchDoctorList();
    } else if (event.value === 'organisation') {
      this.fetchOrganizationList();
      this.fetchDoctorList();
    } else if (event.value === 'speciality') {
      this.fetchSpecialityList();
      this.fetchDoctorList();

    }
    this.selectedPermission = event.value;

    this.createTemplateForm.patchValue({
      visibility_to: [],
      organizations: [],
      speciality: [],
    });

    this.createTemplateForm.get('visibility_to')?.clearValidators();
    this.createTemplateForm.get('organizations')?.clearValidators();
    this.createTemplateForm.get('speciality')?.clearValidators();

    // Apply validator only for the selected field
    if (this.selectedPermission === 'doctor') {
      this.createTemplateForm.get('visibility_to')?.setValidators([Validators.required]);
    } else if (this.selectedPermission === 'organisation') {
      this.createTemplateForm.get('organizations')?.setValidators([Validators.required]);
    } else if (this.selectedPermission === 'Speciality') {
      this.createTemplateForm.get('speciality')?.setValidators([Validators.required]);
    } else if (this.selectedPermission === 'global') {
      this.createTemplateForm.get('visibility_to')?.clearValidators();
      this.createTemplateForm.get('organizations')?.clearValidators();
      this.createTemplateForm.get('speciality')?.clearValidators();
    }


    this.createTemplateForm.get('visibility_to')?.updateValueAndValidity();
    this.createTemplateForm.get('organizations')?.updateValueAndValidity();
    this.createTemplateForm.get('speciality')?.updateValueAndValidity();
  }
  closeDialog() {
    this.createTemplateForm.reset();
    this.modalService.closeAll();
  }
  createTemplatePayload() {
    console.log(this.createTemplateForm.value, "createTemplateForm");
    const payload = {
      ...this.createTemplateForm.value,
      visibility_to: this.createTemplateForm.value.visibility_to.map((doctor: Doctor) => doctor.id),
      organizations: this.createTemplateForm.value.organizations.map((organization: Doctor) => organization.id),
      speciality: this.createTemplateForm.value.speciality.map((speciality: Doctor) => speciality.id),
    }

    console.log(payload, "payload")
    this.generateTemplate(payload);

  }

  private fetchSpecialityList() {
    this.doctorService.retrieveSpecialization({ search_key: '', search_column: '', page: 1, per_page: 9999 }).subscribe({
      next: (response: any) => {
        if (response) {
          this.specialityList = response.data.map((speciallityList: any) => {
            return {
              id: speciallityList.id,
              name: speciallityList.name,
              doctors: speciallityList.doctors.map((doctor: any) => {
                return {
                  id: doctor?.id,
                  name: doctor?.name,
                  email: doctor?.email
                }
              })
            }
          });
        }
      }
    });
  }


  private generateTemplate(payload: GENERATETEMPLATE) {
    if (payload) {
      this.templateService.createTemplate(payload).subscribe({
        next: (response: any) => {
          if (response && response.status === 200) {
            this.toasterService.showToaster({
              title: 'Success',
              message: response?.message,
            }, 'success-light');
            this.closeDialog();
            console.log(response, "response")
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
    this.orgSelectedDoctors = event.flatMap((obj: any) => obj.doctors || null);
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
        }
      }
    });
  }




}
