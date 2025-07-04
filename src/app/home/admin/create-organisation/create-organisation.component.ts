import { Component, Inject, Optional, inject, OnInit } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import {
  emailValidator,
  mustMatch,
  onlyNumAllowed,
  passStrenValidator,
  spaceNotAllowed,
} from '../../../shared/Validators/Validators';
import { DoctorService } from '../../../shared/services/doctor.service';
import { AuthService } from '../../../shared/services/auth.service';
import { GenericResponse } from '../../../shared/modal/payload.modal';
import { catchError, of } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { RoleCode } from '../../../shared/enum/role';
import { ToasterService } from '../../../shared/services/toaster.service';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
    selector: 'app-create-organisation',
    imports: [SharedModule],
    templateUrl: './create-organisation.component.html',
    styleUrl: './create-organisation.component.scss'
})
export class CreateOrganisationComponent implements OnInit {
  createOrgainsationForm!: FormGroup;
  commonService = inject(DoctorService);
  toasterService = inject(ToasterService);
  modalService = inject(MatDialog);
  authService = inject(AuthService);
  idEditForm: boolean = false;
  orgId!: string;
  patchValueOnEdit: any;
  isPasswordVisible: boolean = false;
  isConfirmPasswordVisible: boolean = false;
  router = inject(Router);
  /**
   * Dynamic country list populated from API
   * Contains country data with name, code, timezone, and flag information
   * Used for organization creation and editing forms
   */
  countryList: { name: string; code: string, timezone: string, flag?: string, flag_image?: string }[] = [];
  private dialogRef = inject(MatDialogRef<CreateOrganisationComponent>, {
    optional: true,
  });

  constructor(
    @Optional()
    @Inject(MAT_DIALOG_DATA)
    private data: { isEdit: boolean; organisationId: string }
  ) {
    if (this.data && this.data.isEdit) {
      this.idEditForm = this.data.isEdit;
      this.orgId = this.data.organisationId;
    }
  }

  ngOnInit() {
    this.initForm();
    this.fetchCountryList();
    if (this.idEditForm) {
      this.patchValue();
      this.createOrgainsationForm
        .get('password')
        ?.removeValidators([Validators.required]);
      this.createOrgainsationForm
        .get('cPassword')
        ?.removeValidators([Validators.required]);
    }
  }

  /**
   * Fetches and populates the country list for organization creation/editing
   * 
   * This method is called during component initialization to load the dynamic
   * country list from the API. This replaces the previous hardcoded country
   * array and provides several advantages:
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
        console.error('Failed to fetch country list:', error);
        this.countryList = [];
      }
    });
  }

  patchValue() {
    this.fetchDetailsForEdit();
  }

  fetchDetailsForEdit() {
    this.commonService.retrieveDoctorHistory({}, this.orgId).subscribe({
      next: (response: any) => {
        if (response) {
          this.patchValueOnEdit = {
            full_name: response?.data?.full_name,
            email: response?.data?.email,
            password: '',
            contact_no: response?.data?.contact_no,
            country: response?.data?.country_name,
            address: response?.data?.address,
            country_code: response?.data?.country_code,
          };
          this.createOrgainsationForm.patchValue(this.patchValueOnEdit);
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

  initForm() {
    this.createOrgainsationForm = new FormGroup(
      {
        full_name: new FormControl('', [Validators.required]),
        email: new FormControl('', [Validators.required, emailValidator]),
        contact_no: new FormControl('', [
          Validators.required,
          onlyNumAllowed,
          Validators.minLength(10),
          Validators.maxLength(10),
        ]),
        country: new FormControl('', [Validators.required]),
        address: new FormControl('', [Validators.required]),
        // country_code: new FormControl(''),
        password: new FormControl('', [
          Validators.required,
          passStrenValidator,
          Validators.minLength(12),
          Validators.maxLength(20),
          spaceNotAllowed,
        ]),
        cPassword: new FormControl('', [Validators.required]),
      },
      {
        validators: mustMatch('password', 'cPassword'),
      }
    );
  }

  updateFormforAdmin() {
    this.createOrgainsationForm
      .get('password')
      ?.removeValidators(Validators.required);
  }

  createOrganisation() {
    if (this.createOrgainsationForm.valid) {
      const country = this.createOrgainsationForm.get('country')?.value;
      const country_code = this.countryList.find(
        (el: any) => el?.name === country
      )?.code;
      const payload = {
        ...this.createOrgainsationForm.value,
        country_code: country_code,
        role_id: RoleCode.ROLE_O,
      };
      this.commonService.createUser(payload).subscribe({
        next: (response: any) => {
          if (response) {
            const data = response as GenericResponse;
            if (data.status === 200) {
              this.toasterService.showToaster({
                title: 'Success',
                message: 'Organisation created Successfully',
              }, 'success-light')
              this.createOrgainsationForm.reset();
              this.dialogRef?.close(true);
            } else {
              this.toasterService.showToaster({
                title: 'Error',
                message: data.message,
              }, 'error-light')
            }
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
      this.createOrgainsationForm.markAllAsTouched();
      this.createOrgainsationForm.markAsDirty();
      this.toasterService.showToaster({
        title: 'Error',
        message: 'Please fill out the form correctly before submitting.',
      }, 'error-light')
    }
  }

  updateOrganisation() {
    if (this.createOrgainsationForm.valid) {
      const country = this.createOrgainsationForm.get('country')?.value;
      const country_code = this.countryList.find(
        (el: any) => el?.name === country
      )?.code;
      const payload = {
        ...this.createOrgainsationForm.value,
        country_code: country_code,
        role_id: RoleCode.ROLE_O,
      };
      this.commonService.updateUser(payload, this.orgId).subscribe({
        next: (response: any) => {
          if (response) {
            const data = response as GenericResponse;
            if (data.status === 200) {
              this.toasterService.showToaster({
                title: 'Success',
                message: data.message,
              }, 'success-light')
              this.createOrgainsationForm.reset();
              this.dialogRef?.close(true);
            } else {
              this.toasterService.showToaster({
                title: 'Error',
                message: data.message
              }, 'error-light')
            }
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
      this.createOrgainsationForm.markAllAsTouched();
      this.createOrgainsationForm.markAsDirty();
      this.toasterService.showToaster({
        title: 'Error',
        message: 'Please fill out the form correctly before submitting.',
      }, 'error-light')
    }
  }

  closeModel(value: boolean) {
    this.dialogRef?.close(value);
  }

  getCountryFlag(country: any): string {
    return country?.flag || country?.flag_image || '';
  }
}
