import { Component, Inject, Optional, inject, OnInit } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {
  CreateDoctorPayload,
  CreateUserPayload,
  GenericResponse,
  Specialization,
} from '../../../shared/modal/payload.modal';
import { DoctorService } from '../../../shared/services/doctor.service';
import {
  emailValidator,
  mustMatch,
  passStrenValidator,
  spaceNotAllowed,
} from '../../../shared/Validators/Validators';
import { ToasterService } from '../../../shared/services/toaster.service';
import { catchError, of } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { Router } from '@angular/router';
import { TitleCasePipe } from '@angular/common';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { AuthService } from '../../../shared/services/auth.service';

@Component({
    selector: 'app-create-doctor',
    imports: [SharedModule],
    templateUrl: './create-doctor.component.html',
    styleUrl: './create-doctor.component.scss'
})
export class CreateDoctorComponent implements OnInit {
  createDoctorForm!: FormGroup;
  doctorService = inject(DoctorService);
  toasterService = inject(ToasterService);
  modalService = inject(MatDialog);
  authService = inject(AuthService);
  private dialogRef = inject(MatDialogRef<CreateDoctorComponent>, {
    optional: true,
  });
  listingPayload = {
    search_key: '',
    search_column: '',
    page: 1,
    per_page: 9999,
  };
  pagination: any = {
    search_key: '',
    search_column: '',
    page: 1,
    role_id: 1,
  };
  specializationData: Array<Specialization> = [];
  router = inject(Router);
  idEditForm: boolean = false;
  doctorId!: string;
  patchValueOnEdit: any;
  isPasswordVisible: boolean = false;
  isConfirmPasswordVisible: boolean = false;
  organizationData: any[] = [];
  /**
   * Dynamic country list populated from API
   * Contains country data with name, code, timezone, and flag information
   * Used for doctor creation and editing forms
   */
  countryList: { name: string; code: string, timezone: string, flag: string }[] = [];
  featuresListing: any[] = [];
  featuresAcces: Array<{ feature_id: number; enable: any }> = [];
  checked = true;
  isOrganisation: boolean = false;

  ngOnInit() {
    this.initForm();
    this.retrieveSpecialization();
    this.fetchCountryList();
    // this.loadFeaturesList();
    this.loadOrganization(this.pagination);
    if (this.idEditForm) {
      this.patchValue();
      this.createDoctorForm
        .get('password')
        ?.removeValidators([Validators.required]);
      this.createDoctorForm
        .get('cPassword')
        ?.removeValidators([Validators.required]);
    }
  }

  /**
   * Fetches and populates the country list for doctor creation/editing
   * 
   * This method is called during component initialization to load the dynamic
   * country list from the API. This replaces the previous hardcoded country
   * array and provides several advantages:
   * 
   * 1. **Centralized Management**: All country data comes from a single API source
   * 2. **Real-time Updates**: New countries can be added without code deployment
   * 3. **Data Consistency**: Ensures all components use the same country data
   * 4. **Reduced Maintenance**: No need to update hardcoded arrays in multiple files
   * 5. **Enhanced UX**: Users get the most current country information
   * 

   */
  fetchCountryList() {
    this.authService.fetchCountryList().subscribe({
      next: (response: any) => {
        if (response?.status === 200) {
          this.countryList = response?.data;
        }
      },
      error: (error) => {
        console.error(' Failed to fetch country list:', error);
        // Fallback to empty array if API fails
        this.countryList = [];
      }
    });
  }

  constructor(
    @Optional()
    @Inject(MAT_DIALOG_DATA)
    private data: { isEdit: boolean; doctorId: string; organisationId: string }
  ) {
    if (this.data) {
      this.idEditForm = this.data.isEdit;
      this.doctorId = this.data.doctorId;
      if (this.data.organisationId) {
        this.isOrganisation = true;
      }
    }

    if (this.authService.loginRole === 'Organization') {
      this.isOrganisation = true;
    }
  }

  patchValue() {
    this.fetchDetailsForEdit();
  }

  loadFeaturesList() {
    const payload = { search_key: '', page: 1, per_page: 10, role_id: 2 };
    this.doctorService.getFeatures(payload).subscribe({
      next: (res: any) => {
        if (res) {
          const list = res?.data;
          if (list.length) {
            this.featuresListing = list.map((el: any) => {
              return { ...el, checked: 1 };
            });
            this.featuresAcces = list.map((el: any) => {
              return { feature_id: el.id, enable: 1 };
            });
          } else {
            this.featuresListing = [];
          }
        }
      },
    });
  }

  fetchDetailsForEdit() {
    this.doctorService
      .retrieveDoctorHistory(this.listingPayload, this.doctorId)
      .subscribe({
        next: (response: any) => {
          if (response) {
            this.patchValueOnEdit = {
              fullName: response?.data?.full_name,
              email: response?.data?.email,
              password: '',
              country: response?.data?.country_name,
              specialization: response?.data?.specialities?.map(
                (data: any) => data.specialization_id
              ),
              organization: response?.data?.organization_id,
            };
            if (!this.patchValueOnEdit.organization) {
              this.isOrganisation = true;
            }
            this.createDoctorForm.patchValue(this.patchValueOnEdit);
          }
        },
        error: (err) => {
          // this.toasterService.showToaster({
          //title: 'Error',
          // message:err?.error?.message
          //}, 'error-light')
          this.toasterService.showToaster({
            title: 'Error',
            message: err?.error?.message
          }, 'error-light')
        },
      });
  }

  initForm() {
    this.createDoctorForm = new FormGroup(
      {
        fullName: new FormControl('', [Validators.required]),
        email: new FormControl('', [Validators.required, emailValidator]),
        password: new FormControl('', [
          Validators.required,
          passStrenValidator,
          Validators.minLength(12),
          Validators.maxLength(20),
          spaceNotAllowed,
        ]),
        specialization: new FormControl('', [Validators.required]),
        organization: new FormControl('', []),
        country: new FormControl('', [Validators.required]),
        cPassword: new FormControl('', [Validators.required]),
      },
      {
        validators: mustMatch('password', 'cPassword'),
      }
    );
  }

  retrieveSpecialization() {
    this.doctorService.retrieveSpecialization(this.listingPayload).subscribe({
      next: (response: any) => {
        if (response) {
          this.specializationData = response.data?.sort((a: any, b: any) => {
            const nameA = a.name.toUpperCase(); // convert to uppercase to ensure case insensitivity
            const nameB = b.name.toUpperCase(); // convert to uppercase to ensure case insensitivity

            if (nameA < nameB) {
              return -1;
            }
            if (nameA > nameB) {
              return 1;
            }
            return 0;
          });
        } else {
          this.toasterService.showToaster({
            title: 'Error',
            message: 'Failed to retrieve specialization data.'
          }, 'error-light')
        }
      },
      error: (err) => {
        this.toasterService.showToaster({
          title: 'Error',
          message: err?.error?.message
        }, 'error-light')
      },
    });
  }

  createUser() {
    if (this.createDoctorForm.valid) {
      const password = this.createDoctorForm.get('password')?.value;
      const cPassword = this.createDoctorForm.get('cPassword')?.value;
      if (password === cPassword) {
        const payload: CreateDoctorPayload = {
          full_name: this.createDoctorForm.get('fullName')?.value,
          email: this.createDoctorForm.get('email')?.value,
          password: this.createDoctorForm.get('password')?.value,
          role_id: 2,
          specialization: this.createDoctorForm
            .get('specialization')
            ?.value.join(),
          organization_id: this.createDoctorForm.get('organization')?.value
            ? this.createDoctorForm.get('organization')?.value
            : this.data.organisationId,
          country: this.createDoctorForm.get('country')?.value,
          feature_access: JSON.stringify(this.featuresAcces),
        };

        this.doctorService.createUser(payload).subscribe({
          next: (response: any) => {
            const result = response as GenericResponse;
            if (result && result.status === 200) {
              this.toasterService.showToaster({
                title: 'Success',
                message: 'Doctor created Successfully'
              }, 'success-light')

              this.createDoctorForm.reset();
              this.dialogRef?.close(true);
            }
          },
          error: (err) => {
            this.toasterService.showToaster({
              title: 'Error',
              message: err?.error?.message
            }, 'error-light')
          },
        });
      } else {
      }
    } else {
      this.createDoctorForm.markAllAsTouched();
      this.createDoctorForm.markAsDirty();
    }
  }

  updateUser() {
    if (this.createDoctorForm.valid) {
      const password = this.createDoctorForm.get('password')?.value;
      const cPassword = this.createDoctorForm.get('cPassword')?.value;
      if (password === cPassword) {
        const payload: CreateDoctorPayload = {
          full_name: this.createDoctorForm.get('fullName')?.value,
          email: this.createDoctorForm.get('email')?.value,
          password: this.createDoctorForm.get('password')?.value,
          role_id: 2,
          specialization: this.createDoctorForm
            .get('specialization')
            ?.value.join(),
          organization_id: this.createDoctorForm.get('organization')?.value
            ? this.createDoctorForm.get('organization')?.value
            : this.data.organisationId,
          country: this.createDoctorForm.get('country')?.value,
          feature_access: JSON.stringify(this.featuresAcces),
        };

        this.doctorService.updateUser(payload, this.doctorId).subscribe({
          next: (response: any) => {
            const result = response as GenericResponse;
            if (result && result.status === 200) {
              this.toasterService.showToaster({
                title: 'Success',
                message: result.message
              }, 'success-light')
              this.createDoctorForm.reset();
              this.dialogRef?.close(true);
            } else {
              this.toasterService.showToaster({
                title: 'Error',
                message: `Error: ${result?.message || 'Unknown error occurred'}`,
              }, 'error-light')
            }
          },
          error: (err) => {
            this.toasterService.showToaster({
              title: 'Error',
              message: err?.error?.message,
            }, 'error-light')
          },
        });
      } else {
        this.toasterService.showToaster({
          title: 'Error',
          message: "Password and confirm password doesn't match",
        }, 'error-light')
      }
    } else {
      this.createDoctorForm.markAllAsTouched();
      this.createDoctorForm.markAsDirty();
      this.toasterService.showToaster({
        title: 'Error',
        message: 'Please fill out the form correctly before submitting.',
      }, 'error-light')
    }
  }

  selectFeatures(event: MatCheckboxChange, index: number) {
    this.featuresAcces[index].enable = event.checked ? 1 : 0;
  }

  closeModel(value: boolean) {
    this.dialogRef?.close(value);
  }

  loadOrganization(payload: any) {
    this.doctorService.retrieveDoctorHistory(payload).subscribe({
      next: (response: any) => {
        if (response) {
          this.organizationData = response?.data.map((el: any) => {
            return { id: el?.id, name: el?.full_name };
          });
        }
      },
    });
  }
}
