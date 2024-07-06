import { Component, Inject, Optional, inject } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CreateDoctorPayload, CreateUserPayload, GenericResponse, Specialization } from '../../../shared/modal/payload.modal';
import { DoctorService } from '../../../shared/services/doctor.service';
import { emailValidator, mustMatch, passStrenValidator, spaceNotAllowed } from '../../../shared/Validators/Validators';
import { ToastrService } from 'ngx-toastr';
import { catchError, of } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-doctor',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './create-doctor.component.html',
  styleUrl: './create-doctor.component.scss'
})
export class CreateDoctorComponent {
  createDoctorForm!: FormGroup;
  doctorService = inject(DoctorService); 
  toasterService = inject(ToastrService);
  modalService = inject(MatDialog);
  private dialogRef = inject(MatDialogRef<CreateDoctorComponent>, { optional: true });
  listingPayload = {
    search_key: "",
    search_column: "",
    page: 1,
    per_page: 10,
  }
  specializationData: Array<Specialization> = [];
  router = inject(Router)
  idEditForm: boolean = false;
  doctorId!: string;
  patchValueOnEdit: any;
  isPasswordVisible:boolean = false;
  isConfirmPasswordVisible:boolean = false;
  ngOnInit() {
    this.initForm();
    this.retrieveSpecialization();
    if (this.idEditForm) {
      this.patchValue();
      this.createDoctorForm.get('password')?.removeValidators([Validators.required]);
      this.createDoctorForm.get('cPassword')?.removeValidators([Validators.required]);
    }
  }

  constructor(@Optional() @Inject(MAT_DIALOG_DATA) private data: { isEdit: boolean, doctorId: string },
  ) {
    if (this.data && this.data.isEdit) {
      this.idEditForm = this.data.isEdit;
      this.doctorId = this.data.doctorId
    }
  }

  patchValue() {
    this.fetchDetailsForEdit();
  }


  fetchDetailsForEdit() {
    this.doctorService.retrieveDoctorHistory(this.listingPayload, this.doctorId)
      .pipe(
        catchError(error => {
          console.error('An error occurred:', error);
          // Handle different error cases here
          if (error.status === 404) {
            console.error('Doctor not found.');
            // Display user-friendly message
          } else if (error.status === 500) {
            console.error('Internal server error.');
            // Display user-friendly message
          } else {
            console.error('An unexpected error occurred.');
            // Display user-friendly message
          }
          // Optionally return a fallback value or rethrow the error
          return of(null); // Returning an observable with null value to continue the stream
        })
      )
      .subscribe({
        next: (response: any) => {
          if (response) {
            this.patchValueOnEdit = {
              fullName: response?.data?.full_name,
              email: response?.data?.email,
              password: '',
              specialization: response?.data?.specialities?.map((data: any) => data.specialization_id)
            };
            this.createDoctorForm.patchValue(this.patchValueOnEdit);
          }
        },
        complete: () => {
          // Perform any cleanup or finalization if necessary
        }
      });


  }

  initForm() {
    this.createDoctorForm = new FormGroup({
      fullName: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, emailValidator]),
      password: new FormControl('', [Validators.required,passStrenValidator, Validators.minLength(12), Validators.maxLength(20), spaceNotAllowed]),
      specialization: new FormControl('', [Validators.required]),
      cPassword: new FormControl('', [Validators.required])
    }, {
      validators: mustMatch('password', 'cPassword') 
    });
  }


  retrieveSpecialization() {
    this.doctorService.retrieveSpecialization(this.listingPayload).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error occurred:', error);
        let errorMessage = 'An unknown error occurred';
        if (error.error && error.error.message) {
          errorMessage = error.error.message;
        }
        switch (error.status) {
          case 400:
            errorMessage = 'Bad Request: ' + errorMessage;
            break;
          case 401:
            errorMessage = 'Unauthorized: ' + errorMessage;
            break;
          case 403:
            errorMessage = 'Forbidden: ' + errorMessage;
            break;
          case 404:
            errorMessage = 'Not Found: ' + errorMessage;
            break;
          case 500:
            errorMessage = 'Server Error: ' + errorMessage;
            break;
          default:
            errorMessage = 'Error: ' + errorMessage;
            break;
        }
        this.toasterService.error(errorMessage);
        return of(null);
      })
    ).subscribe({
      next: (response: any) => {
        if (response) {
          this.specializationData = response.data;
        } else {
          this.toasterService.error('Failed to retrieve specialization data.');
        }
      },
      error: (error) => {
        console.error('Unexpected error:', error);
        this.toasterService.error('Unexpected Error: ' + (error.message || 'An unexpected error occurred'));
      },
      complete: () => {

      }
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
          specialization: (this.createDoctorForm.get('specialization')?.value).join(),
        };

        this.doctorService.createUser(payload).pipe(
          catchError((error: HttpErrorResponse) => {
            console.error('Error occurred:', error);
            let errorMessage = '';
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
            }
            switch (error.status) {
              case 400:
                errorMessage = 'Bad Request: ' + errorMessage;
                break;
              case 401:
                errorMessage = 'Unauthorized: ' + errorMessage;
                break;
              case 403:
                errorMessage = 'Forbidden: ' + errorMessage;
                break;
              case 404:
                errorMessage = 'Not Found: ' + errorMessage;
                break;
              case 500:
                errorMessage = 'Server Error: ' + errorMessage;
                break;
              default:
                errorMessage = 'Error: ' + errorMessage;
                break;
            }
            this.toasterService.error(errorMessage);
            return of(null);
          })
        ).subscribe({
          next: (response: any) => {
            const result = response as GenericResponse;
            if (result && result.status === 200) {
              this.toasterService.success("Doctor created Successfully");
              this.createDoctorForm.reset();
              this.dialogRef?.close(true);
              // this.router.navigateByUrl('/home/doctor/doctor-list');
            } else {
              // this.toasterService.error('Error: ' + (result?.message || 'Unknown error occurred'));
            }
          },
          error: (error) => {
            console.error('Unexpected error:', error);
            // this.toasterService.error('Unexpected Error: ' + (error.message || 'An unexpected error occurred'));
          },
          complete: () => {

          }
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
          specialization: (this.createDoctorForm.get('specialization')?.value).join(),
        };

        this.doctorService.updateUser(payload, this.doctorId).pipe(
          catchError((error: HttpErrorResponse) => {
            console.error('Error occurred:', error);
            let errorMessage = 'An unknown error occurred';
            if (error.error && error.error.message) {
              errorMessage = error.error.message;
            }
            switch (error.status) {
              case 400:
                errorMessage = 'Bad Request: ' + errorMessage;
                break;
              case 401:
                errorMessage = 'Unauthorized: ' + errorMessage;
                break;
              case 403:
                errorMessage = 'Forbidden: ' + errorMessage;
                break;
              case 404:
                errorMessage = 'Not Found: ' + errorMessage;
                break;
              case 500:
                errorMessage = 'Server Error: ' + errorMessage;
                break;
              default:
                errorMessage = 'Error: ' + errorMessage;
                break;
            }

            this.toasterService.error(errorMessage);
            return of(null);
          })
        ).subscribe({
          next: (response: any) => {
            const result = response as GenericResponse;
            if (result && result.status === 200) {
              this.toasterService.success(result.message);
              this.createDoctorForm.reset();
              this.dialogRef?.close(true);
            } else {
              this.toasterService.error('Error: ' + (result?.message || 'Unknown error occurred'));
            }
          },
          error: (error) => {
            console.error('Unexpected error:', error);
            this.toasterService.error('Unexpected Error: ' + (error.message || 'An unexpected error occurred'));
          },
          complete: () => {

          }
        });
      } else {
        this.toasterService.error("Password and confirm password doesn't match")

      }

    } else {
      this.createDoctorForm.markAllAsTouched();
      this.createDoctorForm.markAsDirty();
      this.toasterService.error('Please fill out the form correctly before submitting.');
    }
  }

  closeModel(value: boolean) {
    this.dialogRef?.close(value);
  }

}
