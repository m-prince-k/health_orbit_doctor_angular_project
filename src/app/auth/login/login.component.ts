import { Component, inject } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { emailValidator, passStrenValidator, spaceNotAllowed } from '../../shared/Validators/Validators';
import { AuthService } from '../../shared/services/auth.service';
import { Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GenericResponse, LoginResponse } from '../../shared/modal/payload.modal';
import { ToastrService } from 'ngx-toastr';
import { Role, RoleCode } from '../../shared/enum/role';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  protected isPasswordVisible: boolean = false;
  protected loginForm!: FormGroup;


  authService = inject(AuthService);
  routerService = inject(Router);
  snackBar = inject(MatSnackBar);
  toasterService = inject(ToastrService)

  ngOnInit() {
    this.initForm();
  }


  initForm() {
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, emailValidator, spaceNotAllowed]),
      password: new FormControl('', [Validators.required])
    })
  }


  login() {
    if (this.loginForm.valid) {
      this.authService.loginUser(this.loginForm.value).pipe(
        catchError((error: HttpErrorResponse) => {
          // Default error message
          let errorMessage = 'An unknown error occurred';

          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          }

          switch (error.status) {
            case 400:
              errorMessage = 'Bad Request: ' + errorMessage;
              console.error("Bad Request: ", error.message);
              break;
            case 401:
              errorMessage = 'Unauthorized: Incorrect username or password';
              console.error("Unauthorized: Incorrect username or password.");
              break;
            case 500:
              errorMessage = 'Server Error: Please try again later';
              console.error("Server Error: Please try again later.");
              break;
            default:
              console.error("An unknown error occurred: ", error);
              break;
          }

          this.toasterService.error(errorMessage);
          return of(null);
        })
      ).subscribe({
        next: (response: any) => {
          if (response && response.status === 200) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('role', response.data.role);
            localStorage.setItem('roleId', response.data.role_id.toString());

            if (response.data.role_id === RoleCode.superAdmin) {
              this.routerService.navigateByUrl('/home/organisation/dashboard');
            } else if (response.data.role_id === RoleCode.Organisation) {
              this.routerService.navigateByUrl('/home/doctor/dashboard');
            } else {
              this.routerService.navigateByUrl('/home/patient/dashboard');
            }

            this.toasterService.success("Logged in successfully");
          }
        },
        error: (error) => {
          console.error('Unexpected error:', error);
          this.toasterService.error('Unexpected Error: ' + (error.message || 'An unexpected error occurred'));
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
      this.loginForm.markAsDirty();
      this.toasterService.error('Please fill out the form correctly before submitting.');
    }
  }
}
