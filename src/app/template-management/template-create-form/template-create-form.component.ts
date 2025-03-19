import { CommonService } from './../../shared/services/common.service';
import { ChangeDetectorRef, Component, DestroyRef, ElementRef, inject, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Role } from '../../shared/enum/role';
import { AuthService } from '../../shared/services/auth.service';
import { DoctorService } from '../../shared/services/doctor.service';
import { ToasterService } from '../../shared/services/toaster.service';
import { MatRadioChange } from '@angular/material/radio';
import { PermissionDropdownComponent } from '../../shared/components/permission-dropdown/permission-dropdown.component';
import { TemplateService } from '../template.service';
import { HttpErrorResponse } from '@angular/common/http';
import { GENERATETEMPLATE } from '../template.modal';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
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
  templatePermissionForm!: FormGroup;
  authService = inject(AuthService);
  doctorService = inject(DoctorService);
  templateService = inject(TemplateService);
  CommonService = inject(CommonService);
  cdRef = inject(ChangeDetectorRef);
  toasterService = inject(ToasterService);
  activedRoute = inject(ActivatedRoute);

  private destroyRef = inject(DestroyRef);

  loginRole = Role;

  doctorList!: Array<{ id: number, full_name: string }>;
  // org selected doctor

  orgSelectedDoctors: Doctor[] = [];
  organizationList!: Array<{ id: number, full_name: string, doctors: [] }>;
  specialityList!: Array<{ id: number, name: string, doctors: [] }>;

  templatePermission: string[] = ['Global', 'Organisation', 'Speciality', 'Doctor',];
  extensionPermission: string[] = ['Yes', "No"]
  selectedPermission: string = 'Global';



  isShowAnotherDropdown: boolean = false;
  template_Permission: any[] = [];
  patchTemplateAccess: string = '';
  patchTemplatePermission!: string;
  showEditPermissions: boolean = false;
  save_asDraft: boolean = false;
  template_id?: number;
  orgSelectedSpecialities: any = null;
  allOrgDoctors: any[] | undefined;
  templateOrganisation: any;



  // For Pre Select Dropdown option
  patchOraginationDropdown!: any;
  patchSpealDropdown!: any;
  patchDoctorDropdown!: any;

  isPermissionChanged: boolean = false;






  constructor(private router: Router,) { }

  ngOnInit(): void {
    this.intitializeTemplateForm();
    if (this.authService.loginRole === this.loginRole.ROLE_O) {
      this.templatePermission = ['Doctor', 'Speciality'];
    }

    this.template_id = +this.activedRoute.snapshot.paramMap.get('id')!;
    if(this.template_id){
      this.fetchTemplateBasedOnTemplateId(this.template_id)
    }
  }


  onOrganisationRemoved(selectedOrg: any) {
    // If no organizations are selected, reset all arrays
    if (!selectedOrg || selectedOrg.length === 0) {
      this.allOrgDoctors = [];
      this.orgSelectedDoctors = [];
      this.orgSelectedSpecialities = [];
      console.log("All selections cleared as no organization is selected.");
      this.templatePermissionForm.get('organisations')?.setValue([]);
      this.templatePermissionForm.get('specialities')?.setValue([]);
      this.templatePermissionForm.get('visibility_to')?.setValue([]);

      this.templatePermissionForm.get('organisations')?.setValidators(Validators.required);
      this.templatePermissionForm.updateValueAndValidity();
      return;
    }
  
    // Filter to keep only doctors from remaining selected organizations
    let remainingDoctors: any[] = [];
    let remainingSpecialities: any[] = [];
  
    selectedOrg.forEach((org: any) => {
      if (org.doctors && org.doctors.length > 0) {
        remainingDoctors.push(...org.doctors);
  
        org.doctors.forEach((doctor: any) => {
          if (doctor.specialities && doctor.specialities.length > 0) {
            const filteredSpecialities = doctor.specialities.filter((s: any) => s.name?.trim());
            remainingSpecialities.push(...filteredSpecialities);
          }
        });
      }
    });
  
    // Remove duplicates from specialities
    this.orgSelectedSpecialities = Array.from(
      new Set(remainingSpecialities.map((s: any) => JSON.stringify(s)))
    ).map((s: string) => JSON.parse(s));
  
    // Update doctors list
    this.allOrgDoctors = remainingDoctors;
    this.orgSelectedDoctors = [...this.allOrgDoctors];
  
    console.log(this.orgSelectedSpecialities, "Updated Specialities after removal");
    console.log(this.orgSelectedDoctors, "Updated Doctors after removal");
  }
  
  
  


  fetchTemplateBasedOnTemplateId(templateId:number){
    this.templateService.getTemplatePreview(templateId).pipe().subscribe((res: any) => {
      if (res && res.status === 200) {
        // this.CommonService.setTemplateData(res?.data);
        const templateData = res.data[0];
        this.createTemplateForm.patchValue({
          name:templateData?.name,
          description:templateData?.description,
          content:templateData?.content,
          is_web_extension:templateData?.is_web_extension ? 'Yes' :'No'
        });
        this.orgSelectedDoctors = [];
        this.orgSelectedSpecialities = [];
        this.templatePermissionForm.patchValue({
          template_type:this.capitalizeFirstLetter(templateData?.template_type),
          organisations:templateData?.template_access_records?.[0]?.organisations,
          specialities:templateData?.template_access_records?.[0]?.specialities,
          visibility_to:templateData?.template_access_records?.[0]?.visibility_to
        });

        this.patchTemplatePermission = this.capitalizeFirstLetter(templateData?.template_type);
        this.patchDoctorDropdown = templateData?.template_access_records?.[0]?.visibility_to || [];
        this.patchOraginationDropdown = templateData?.template_access_records?.[0]?.organisations || [];
        this.patchSpealDropdown = templateData?.template_access_records?.[0]?.specialities || []

        this.showEditPermissions = true;
        console.log(this.templatePermissionForm.value);

        this.toasterService.showToaster({ title: 'Success', message: res?.message }, 'success-light',);
      } else {
        this.toasterService.showToaster({ title: 'Error', message: "Failed to Fetching templates!" }, 'error-light');
      }
    });
  }

  intitializeTemplateForm() {
    this.createTemplateForm = new FormGroup({
      name: new FormControl('', [Validators.required]),
      content: new FormControl('', [Validators.required]),
      description: new FormControl('', [Validators.required]),
      is_web_extension: new FormControl('No')
    })

    this.templatePermissionForm = new FormGroup({
      template_type: new FormControl('Global'),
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
    });
  }


  toggleStatus(event: MatSlideToggleChange) {
    console.log(event)
  }


  setPermission() {
    this.fetchDoctorList();
    this.fetchSpecialityList();
    this.fetchOrganizationList();
    this.modalService.open(this.createTemplate, {
      panelClass: 'createTemplate',
      width: '800px',
      disableClose: true,
    })
    this.showEditPermissions = true;
    console.log(this.patchTemplatePermission, "patchTemplatePermission")
  }
  capitalizeFirstLetter(value: string): string {
    if (!value) return '';
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  }
  onPermissionChange(event: MatRadioChange) {
    // Reset the form state
    this.templatePermissionForm.get('visibility_to')?.clearValidators();
    this.templatePermissionForm.get('specialities')?.clearValidators();
    this.templatePermissionForm.get('organisations')?.clearValidators();

    this.orgSelectedSpecialities = [];
    this.orgSelectedDoctors = [];
    this.templatePermissionForm.patchValue({
      'visibility_to': [],
      'organisations': [],
      'specialities': []
    });

    this.isPermissionChanged = true;

    // Apply validators based on selection
    switch (event.value) {
      case "Doctor":
        this.templatePermissionForm.get('visibility_to')?.setValidators(Validators.required);
        break;
      case "Organisation":
        this.templatePermissionForm.get('organisations')?.setValidators(Validators.required);
        break;
      case "Speciality":
        this.templatePermissionForm.get('specialities')?.setValidators(Validators.required);
        break;
    }

    // Ensure validation state is updated
    this.templatePermissionForm.get('visibility_to')?.updateValueAndValidity();
    this.templatePermissionForm.get('specialities')?.updateValueAndValidity();
    this.templatePermissionForm.get('organisations')?.updateValueAndValidity();
  }

  closeDialog() {
    this.showEditPermissions = true;
    console.log(this.patchDoctorDropdown, this.patchOraginationDropdown, this.patchSpealDropdown, this.patchTemplatePermission);
    this.templatePermissionForm.patchValue({
      template_type:this.capitalizeFirstLetter(this.patchTemplatePermission),
      visibility_to:this.patchDoctorDropdown,
      organisations: this.patchOraginationDropdown,
      specialities: this.patchSpealDropdown,
    });
    console.log(this.templatePermissionForm.value)
    this.modalService.closeAll();
  }
  createTemplatePayload() {
    console.log(this.createTemplateForm.value, "createTemplateForm" , this.templatePermissionForm.value,"templatePermissionForm");
    if (this.createTemplateForm.invalid) {
      this.toasterService.showToaster({
        title: "Error",
        message: "Please fill the required fields",
      }, 'error-light');
      return;
    }
    const payload = {
      ...this.createTemplateForm.value,
      is_web_extension: this.createTemplateForm.value.is_web_extension === 'Yes' ? true : false,
      template_type: this.templatePermissionForm.value.template_type?.toLowerCase() || "draft",
      visibility_to: this.templatePermissionForm.value.visibility_to?.map((doctor: Doctor) => doctor.id),
      organisations: this.templatePermissionForm.value.organisations?.map((organisations: Doctor) => organisations.id),
      specialities: this.templatePermissionForm.value.specialities?.map((specialities: Doctor) => specialities.id),
    }
    if (this.save_asDraft) {
      payload.is_draft = true;
    }
    if (this.template_id) {
      payload.template_id = this.template_id;
      payload.template_type = this.templatePermissionForm.value.template_type?.toLowerCase()
      if (payload.template_type === "") {
        delete payload.template_type;
      }
    }

    this.generateTemplate(payload);

  }
  savePermissions() {
    this.showEditPermissions = true;
    this.patchTemplatePermission = this.templatePermissionForm.value.template_type;
    this.patchOraginationDropdown = this.templatePermissionForm.value.organisations;
    this.patchSpealDropdown = this.templatePermissionForm.value.specialities;
    this.patchDoctorDropdown = this.templatePermissionForm.value.visibility_to;
    console.log(this.templatePermissionForm.value, "while saving");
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
        }
      }
    });
  }


  private generateTemplate(payload: GENERATETEMPLATE) {
    if (payload) {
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
            this.template_id = undefined;
            this.showEditPermissions = false;
            this.save_asDraft = false;
            console.log(response, "response")
            sessionStorage.removeItem('templateData');
            this.createTemplateForm.reset();
            this.router.navigate(['/home/organisation/templatelist/template']);
          }
        },
        error: (error: HttpErrorResponse) => {
          this.toasterService.showToaster({
            title: "Error",
            message: error.error.message || error.error,
          }, 'error-light');
        }
      })
    }
  }


  onOrganisationSelected(event: any) {
    let allSpecialties: any[] = [];
    let allDoctors: any[] = [];

    event.forEach((org: any) => {
      if (org.doctors && org.doctors.length > 0) {
        // Extract all doctors
        allDoctors.push(...org.doctors);

        // Extract unique specialities from doctors, excluding empty names
        org.doctors.forEach((doctor: any) => {
          if (doctor.specialities && doctor.specialities.length > 0) {
            const filteredSpecialities = doctor.specialities.filter((s: any) => s.name?.trim());
            allSpecialties.push(...filteredSpecialities);
          } ``
        });
      }
    });

    // Remove duplicate specialities
    this.orgSelectedSpecialities = Array.from(
      new Set(allSpecialties.map((s: any) => JSON.stringify(s)))
    ).map((s: string) => JSON.parse(s));

    console.log(this.orgSelectedSpecialities, "aaaaaa");

    // Store all doctors for filtering later
    this.allOrgDoctors = allDoctors;

    // Reset selected doctors initially
    this.orgSelectedDoctors = this.allOrgDoctors;
  }


  isValueSelected(event: any) {

    // Extract specialties from all selected organizations
    let allSpecialties: any[] = [];
    let allDoctors: any[] = [];

    event.forEach((org: any) => {
      if (org.doctors && org.doctors.length > 0) {
        // Extract all doctors
        allDoctors.push(...org.doctors);

        // Extract unique specialities from doctors
        org.doctors.forEach((doctor: any) => {
          if (doctor.specialities && doctor.specialities.length > 0) {
            allSpecialties.push(...doctor.specialities);
          }
        });
      }
    });

    // Remove duplicate specialities
    this.orgSelectedSpecialities = Array.from(
      new Set(allSpecialties.map((s: any) => JSON.stringify(s)))
    ).map((s: string) => JSON.parse(s));

    // Store all doctors for filtering later
    this.allOrgDoctors = allDoctors;

    // Reset selected doctors initially
    this.orgSelectedDoctors = [];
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
        }

      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.showToaster({
          title: 'Error',
          message: error.error.message || error.error
        }, 'error-light');
      }
    });
  }


  fetchOrganizationList() {
    this.fetchList(1).subscribe({
      next: (response: any) => {
        if (response) {
          this.organizationList = response.data.filter((doctorList: any) => doctorList.role === Role.ROLE_O);
        }
      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.showToaster({
          title: 'Error',
          message: error.error.message || error.error
        }, 'error-light');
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
  naviagteTOtemplatelist() {
    this.router.navigate(['/home/organisation/templatelist/template']);
  }

  onSpecialityChanged(selectedSep: any) {
    this.orgSelectedDoctors = selectedSep?.flatMap((obj: any) => obj.doctors || null);
    console.log(this.orgSelectedDoctors, "onSpecialityChanged")
  }




  onSpecialityRemoved(selectedSep:any){
    console.log(selectedSep,"onSpecialityRemoved")
    if(selectedSep.length){
      this.orgSelectedDoctors = selectedSep?.flatMap((obj: any) => obj.doctors || null);
    }else{
      this.orgSelectedDoctors = [];
      this.templatePermissionForm.get('specialities')?.setValue(this.orgSelectedDoctors);
      this.templatePermissionForm.get('visibility_to')?.setValue([]);
      this.templatePermissionForm.get('specialities')?.setValidators(Validators.required);
      this.templatePermissionForm.updateValueAndValidity();
    }
  }
  onSpecialitySelected(selectedSpecialties: any[]) {
    console.log(selectedSpecialties, "Selected Specialties");

    // Filter doctors based on selected specialties
    this.orgSelectedDoctors = this.allOrgDoctors!.filter((doctor: any) =>
      doctor.specialities.some((specialty: any) =>
        selectedSpecialties.some((sel: any) => sel.id === specialty.id)
      )
    );


    console.log(this.orgSelectedDoctors, "Filtered Doctors");
  }

  onSpecialityRemovedSelected(selectedSpel: any) {
    console.log(selectedSpel, "onSpecialityRemovedSelected");
    console.log(this.allOrgDoctors, "onSpecialityRemovedSelected");

    // If no specialties are selected, return all doctors
    if (!selectedSpel || selectedSpel.length === 0) {
      this.orgSelectedDoctors = [...this.allOrgDoctors!]; // Return all doctors
      this.templatePermissionForm.get('visibility_to')?.setValue([]);
      this.templatePermissionForm.updateValueAndValidity();
      return;
    }
  
    // Filter doctors based on selected specialties
    this.orgSelectedDoctors = this.allOrgDoctors!.filter((doctor: any) =>
      doctor.specialities.some((specialty: any) =>
        selectedSpel.some((sel: any) => sel.id === specialty.id)
      )
    );
  }
  

}