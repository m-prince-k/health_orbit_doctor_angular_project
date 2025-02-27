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
  loginRole = Role;
 
 doctorList!: Array<{ id: number, name: string }>;
  organizationList!: Array<{ id: number, name: string,doctors:[] }>;
  specialityList!: Array<{ id: number, name: string,doctors:[] }>;
selectedDoctors: Doctor[] = [];

templatePermission:string[] = ['Public','Individual', 'Organisation', 'Speciality'];
 
selectedPermission:string='Public';
 
 
 
 
  constructor(private conversationService: ConversationService,private router:Router,
      private toasterService: ToasterService,) { }
  ngOnInit(): void {
    this.intitializeTemplateForm();
    // this.intitializeOtpForm();
    this.fetchDoctorList();
    this.fetchOrganizationList();
    this.fetchSpecialityList();
 
 
    if(this.authService.loginRole === this.loginRole.ROLE_O){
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
        TemplateName: new FormControl('', [Validators.required]),
        TemplateInstruction: new FormControl('', [Validators.required]),
        TemplateDescription: new FormControl('', [Validators.required]),
        permission: new FormControl('Public', [Validators.required]), //
           organization: new FormControl(null, [Validators.required]),
             organizationDoctors:new FormControl({ value: [], disabled: true },),
             specialityDoctors:new FormControl({ value: [], disabled: true },),
              speciality: new FormControl(null, [Validators.required]),
                 Individual_doctors: new FormControl(null, [Validators.required]),
                 public: new FormControl([], [Validators.required])
      })
}
setPermission(){
    this.modalService.open(this.createTemplate, {
      panelClass: 'createTemplate',
      width: '800px',
      disableClose: true,
    })
}
onPermissionChange(event: MatRadioChange) {
   this.selectedDoctors = [];
  this.selectedPermission = event.value;
 
  this.createTemplateForm.patchValue({
    Individual_doctors: null,
    organization: null,
    speciality: null,
    organizationDoctors: [],
    specialityDoctors: []
 
  });
 
  this.createTemplateForm.get('Individual_doctors')?.clearValidators();
  this.createTemplateForm.get('organization')?.clearValidators();
  this.createTemplateForm.get('speciality')?.clearValidators();
 
  // Apply validator only for the selected field
  if (this.selectedPermission === 'Individual') {
    this.createTemplateForm.get('Individual_doctors')?.setValidators([Validators.required]);
    this.createTemplateForm.get('organizationDoctors')?.disable();
     this.createTemplateForm.get('specialityDoctors')?.disable();
  } else if (this.selectedPermission === 'Organisation') {
    this.createTemplateForm.get('specialityDoctors')?.disable();
    this.createTemplateForm.get('organization')?.setValidators([Validators.required]);
  } else if (this.selectedPermission === 'Speciality') {
    this.createTemplateForm.get('speciality')?.setValidators([Validators.required]);
    this.createTemplateForm.get('organizationDoctors')?.disable();
  }else if (this.selectedPermission === 'Public') {
    this.createTemplateForm.get('organizationDoctors')?.disable();
    this.createTemplateForm.get('specialityDoctors')?.disable();
     this.createTemplateForm.get('Individual_doctors')?.clearValidators();
  this.createTemplateForm.get('organization')?.clearValidators();
  this.createTemplateForm.get('speciality')?.clearValidators();
  }
 
 
  this.createTemplateForm.get('Individual_doctors')?.updateValueAndValidity();
  this.createTemplateForm.get('organization')?.updateValueAndValidity();
  this.createTemplateForm.get('speciality')?.updateValueAndValidity();
    this.createTemplateForm.get('organizationDoctors')?.updateValueAndValidity();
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
  if(this.selectedPermission==="Public"){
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
  if(this.authService.loginRole === this.loginRole.ROLE_O || this.authService.loginRole === this.loginRole.ROLE_A){
 const payload=this.createTemplateForm.value;
 if (this.selectedPermission === 'Individual') {
    payload.Individual_doctors = this.createTemplateForm.value.Individual_doctors;
  } else if (this.selectedPermission === 'Organisation') {
    payload.organization = this.createTemplateForm.value.organization;
  } else if (this.selectedPermission === 'Speciality') {
    payload.speciality = this.createTemplateForm.value.speciality;
  }else {
    payload.permission = 'Public';
 
  }}else{
    delete payload.permission;
    delete payload.speciality;
    delete payload.organization;
    delete payload.Individual_doctors;
 
  }
  //  this.conversationService.getResultBasedOnTaskId(payload).subscribe({
  //     next: (response: any) => {
  //       if (response) {
  //         this.toasterService.showToaster(
  //           {
  //             title: 'Success',
  //             message: "Hold on transcript is generating  completed successfully",
  //           },
  //           'success-light'
  //         );
  //       }
  //     },
  //     error: (error: HttpErrorResponse) => {
  //       // this.commonService.hideLoader();
  //       this.toasterService.showToaster(
  //         {
  //           title: 'Error',
  //           message: error.error.message,
  //         },
  //         'error-light'
  //       );
  //     },
      
  //   })
 console.log(payload);
 this.closeDialog();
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
          this.doctorList = response.data.map((doctorList: any) => {
            return {
              id: doctorList?.id,
              name: doctorList?.full_name
            }
          });
        }
      }
    });
  }
 
  fetchOrganizationList() {
    this.fetchList(1).subscribe({
      next: (response: any) => {
        if (response) {
          ;
          this.organizationList = response.data.map((organizationList: any) => {
          return {
              id: organizationList.id,
              name: organizationList.full_name,
              doctors: organizationList.doctors.map((doctor: any) => {
                return {
                  id: doctor?.id,
                  name: doctor?.full_name,
                  email: doctor?.email
                }
              })
            }
          });
        }
      }
    });
  }
 
  fetchSpecialityList() {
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
}
