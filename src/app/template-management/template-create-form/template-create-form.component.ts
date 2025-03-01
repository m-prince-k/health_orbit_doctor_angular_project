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
interface Doctor {
  id: number;
  name: string;
  email: string;
}
@Component({
  selector: 'app-template-create-form',
  standalone: true,
  imports: [SharedModule],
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
  organizationList!: Array<{ id: number, full_name: string, doctors: [] }>;
  specialityList!: Array<{ id: number, name: string, doctors: [] }>;
  selectedDoctors: any[] = [];

  templatePermission: string[] = ['Global', 'Doctor', 'Organisation', 'Speciality'];

  selectedPermission: string = 'Global';




  constructor(private conversationService: ConversationService, private router: Router,
    private toasterService: ToasterService,) { }
  ngOnInit(): void {
    this.intitializeTemplateForm();
    this.fetchDoctorList();


    if (this.authService.loginRole === this.loginRole.ROLE_O) {
      this.templatePermission = ['Individual', 'Speciality'];
    }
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
  intitializeTemplateForm() {
    this.createTemplateForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      content: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      template_type: new FormControl('Global', [Validators.required]), //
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
    if(event.value === "Individual"){
      this.fetchDoctorList();
    }else if(event.value === 'Organisation'){
      this.fetchOrganizationList();
    }
    this.selectedDoctors = [];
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
    if (this.selectedPermission === 'Individual') {
      this.createTemplateForm.get('visibility_to')?.setValidators([Validators.required]);
    } else if (this.selectedPermission === 'Organisation') {
      this.createTemplateForm.get('organizations')?.setValidators([Validators.required]);
    } else if (this.selectedPermission === 'Speciality') {
      this.createTemplateForm.get('speciality')?.setValidators([Validators.required]);
    } else if (this.selectedPermission === 'Public') {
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
  onOrganizationsChange(selectedOrganizationIds: number[]): void {

    const organizationDoctorsControl = this.createTemplateForm.get('visibility_to');

    if (!organizationDoctorsControl) {
      console.error('Form control organizationDoctors is not defined.');
      return;
    }

    if (selectedOrganizationIds.length > 0) {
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

    if (selectedSpecialiizationIds.length > 0) {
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
  generateTemplate() {
    if (this.selectedPermission === "Public") {
      this.createTemplateForm.get('visibility_to')?.clearValidators();
      this.createTemplateForm.get('organizations')?.clearValidators();
      this.createTemplateForm.get('speciality')?.clearValidators();
      this.createTemplateForm.get('visibility_to')?.updateValueAndValidity();
      this.createTemplateForm.get('organizations')?.updateValueAndValidity();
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
        payload.visibility_to = this.createTemplateForm.value.visibility_to || [];
      } else if (this.selectedPermission === 'Organisation') {
        payload.organizations = this.createTemplateForm.value.organizations || [];
      } else if (this.selectedPermission === 'Speciality') {
        payload.speciality = this.createTemplateForm.value.speciality || [];
      } else {
        payload.permission = 'Public';

      }
    } else {
      delete payload.permission;
      delete payload.speciality;
      delete payload.organizations;
      delete payload.visibility_to;

    }
    console.log(payload);
    this.closeDialog();
    this.templateService.createTemplate(payload).subscribe({
      next:(response:any)=>{
        if(response){
          console.log(response,"response")
        }
      },
      error:(error:HttpErrorResponse)=>{

      },
      complete:()=>{

      }
    })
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
          console.log(this.doctorList,"dsflkkl")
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
