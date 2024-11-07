import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { emailValidator, mustMatch, onlyNumAllowed, passStrenValidator, spaceNotAllowed } from '../../shared/Validators/Validators';
import { ToastrService } from 'ngx-toastr';
import { SharedModule } from '../../shared/shared.module';
import { DoctorService } from '../../shared/services/doctor.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RoleCode } from '../../shared/enum/role';
import { AuthService } from '../../shared/services/auth.service';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { ToasterServiceService } from '../../shared/services/toaster-service.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {
  createOrgainsationForm!: FormGroup;
  createDoctorForm!: FormGroup;
  isPasswordVisible: boolean = false;
  isConfirmPasswordVisible: boolean = false;
  countryList: { name: string, code: string }[] = [
    { name: 'USA', code: '+1' },
    { name: 'UAE', code: '+971' },
    { name: 'UK', code: '+44' },
    { name: 'India', code: '+91' },
    { name: 'Singapore', code: '+65' },
    { name: 'Indonesia', code: '+62' },
    { name: 'EU', code: '' },
  ];
  specializationData: any[] = [];
  currentRoute: string = '';
  dr_terms_condition: boolean = false;
  org_terms_condition: boolean = false;
  registerOtp:boolean = false;
  resendOtp:boolean = false;
  otpForm!:FormGroup;
  otpBox: string[] = new Array(6).fill('');

  toasterService = inject(ToasterServiceService);

  constructor(
    private doctorService: DoctorService,
    // private toasterService: ToastrService,
    private actRoute: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {
    this.currentRoute = this.actRoute?.snapshot?.routeConfig?.path as string;
  }

  ngOnInit() {
    this.initForm();
    if (this.currentRoute === 'register-doctor') {
      this.specializationList();
    }
  }

  initForm() {
    this.createOrgainsationForm = new FormGroup({
      full_name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, emailValidator]),
      contact_no: new FormControl('', [Validators.required, onlyNumAllowed, Validators.minLength(10), Validators.maxLength(10)]),
      country: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required, passStrenValidator, Validators.minLength(12), Validators.maxLength(20), spaceNotAllowed]),
    });

    this.createDoctorForm = new FormGroup({
      full_name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, emailValidator]),
      password: new FormControl('', [Validators.required, passStrenValidator, Validators.minLength(12), Validators.maxLength(20), spaceNotAllowed]),
      specialization: new FormControl('', [Validators.required]),
      organization: new FormControl('', []),
      country: new FormControl('', [Validators.required]),
    });
    this.otpForm  = new FormGroup({
      otp:new FormControl('',[Validators.required])
    })
  }

  specializationList() {
    const payload = { search_key: "", search_column: "", page: 1, per_page: 9999 };
    this.doctorService.retrieveSpecialization(payload).subscribe({
      next: (response: any) => {
        if (response) {
          this.specializationData = response.data.sort((a:any,b:any)=> {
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
        // } else {
          // this.toasterService.error('Failed to retrieve specialization data.');
          this.toasterService.showToaster({
            title:'Error',
            message:"Failed to retrieve specialization data."
          },'error-light');
        }
      },
      error: (err) => {
        // this.toasterService.error(err.error.message);
        this.toasterService.showToaster({
          title:'Error',
          message:err.error.message
        },'error-light');
      },
    });
  }

  createOrg() {
    if (this.createOrgainsationForm.invalid) {
      this.createOrgainsationForm.markAllAsTouched();
      this.createOrgainsationForm.markAsDirty();
      return;
    }
    const country = this.createOrgainsationForm.get('country')?.value;
    const country_code = this.countryList.find((el: any) => el?.name === country)?.code;
    const payload = {
      full_name: this.createOrgainsationForm.get('full_name')?.value,
      email: this.createOrgainsationForm.get('email')?.value,
      country: this.createOrgainsationForm.get('country')?.value,
      contact_no: this.createOrgainsationForm.get('contact_no')?.value,
      password: this.createOrgainsationForm.get('password')?.value,
      country_code: country_code,
      role_id: RoleCode.Organisation
    };
    if (this.org_terms_condition) {
      this.authService.createOrgnDoc(payload).subscribe({
        next: (res: any) => {
          if (res.status === 200) {
            // this.toasterService.success(res.message);
            this.toasterService.showToaster({
              title:'Success',
              message:res.message
            },'success-light');
            this.router.navigate(['/login']);
          } else {
            // this.toasterService.error('Failed to retrieve specialization data.');
            this.toasterService.showToaster({
              title:'Error',
              message:"Failed to retrieve specialization data."
            },'error-light');
          }
        },
        error: (err) => {
          // this.toasterService.error(err?.error?.message);
          this.toasterService.showToaster({
            title:'Error',
            message:err.error.message
          },'error-light');
        },
      });
    } else {
      // this.toasterService.error('Please check Terms & Conditions');
      this.toasterService.showToaster({
        title:'Error',
        message:"Please check Terms & Conditions"
      },'error-light');
    }
  }

  createDr() {
    if (this.createDoctorForm.invalid) {
      this.createDoctorForm.markAllAsTouched();
      this.createDoctorForm.markAsDirty();
      return;
    }
    const country = this.createDoctorForm.get('country')?.value;
    const country_code = this.countryList.find((el: any) => el?.name === country)?.code;
    const payload = {
      country: this.createDoctorForm.get('country')?.value,
      country_code: country_code,
      email: this.createDoctorForm.get('email')?.value,
      full_name: this.createDoctorForm.get('full_name')?.value,
      organization: this.createDoctorForm.get('organization')?.value,
      password: this.createDoctorForm.get('password')?.value,
      specialization: this.createDoctorForm.get('specialization')?.value?.join(','),
      role_id: RoleCode.Doctor
    };
    if (this.dr_terms_condition) {
      this.authService.createOrgnDoc(payload).subscribe({
        next: (res: any) => {
          if (res.status === 200) {
            // this.toasterService.success(res.message);
            this.toasterService.showToaster({
              title:'Success',
              message:res.message
            },'success-light');
            // this.router.navigate(['/login']);
            this.registerOtp = true;
          } else {
            // this.toasterService.error('Failed to retrieve specialization data.');
            this.toasterService.showToaster({
              title:'Error',
              message:"Failed to retrieve specialization data."
            },'error-light');
          }
        },
        error: (err) => {
          // this.toasterService.error(err?.error?.message);
          this.toasterService.showToaster({
            title:'Error',
            message:err.error.message
          },'error-light');
        },
      });
    } else {
      // this.toasterService.error('Please check Terms & Conditions');
      this.toasterService.showToaster({
        title:'Error',
        message:"Please check Terms & Conditions"
      },'error-light');
    }
  }


  loginValidateOTP(){
    if(this.otpForm.valid){
      const otp = (this.otpBox.join(''));
      const payload = {
        email:this.createDoctorForm.get('email')!.value,
        email_otp:otp
      }
      this.authService.validateOtp(payload).subscribe({
        next: (res) => {
          if (res?.status === 400) {
            // this.toasterService.error(res?.message);
            this.toasterService.showToaster({
              title:'Error',
              message:res?.message
            },'error-light');
          }
          if (res?.status === 200) {
              // this.toasterService.success(res?.message);
              this.toasterService.showToaster({
                title:'Success',
                message:res?.message
              },'success-light');
              this.router.navigateByUrl('login');
          }else{
            // this.toasterService.error(res?.message);
            this.toasterService.showToaster({
              title:'Error',
              message:res?.message
            },'error-light');
          }
        },
        error: (err) => {
          // this.toasterService.error(err?.error?.message);
          this.toasterService.showToaster({
            title:'Error',
            message:err?.error?.message
          },'error-light');
        }
      });
      
    }
  }


  onKeyDown(event: KeyboardEvent, index: number) {
    if (event.ctrlKey && event.key === 'v') {
      return;
    }
    if (!((event.key >= '0' && event.key <= '9') || event.key === 'Backspace' || event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
    }
    if (event.key === 'Backspace' && this.otpBox[index] === '') {
      if (index > 0) {
        const prevInput = document.querySelectorAll('.otp_input_fields')[index - 1] as HTMLInputElement;
        if (prevInput) {
          prevInput.focus();
        }
      }
    }
  }

  onInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/[^0-9]/g, '');
    if (value.length > 1) {
      input.value = value.charAt(0);
    } else {
      input.value = value;
    }
    this.otpBox[index] = input.value;
    if (input.value.length === 1 && index < this.otpBox.length - 1) {
      const nextInput = document.querySelectorAll('.otp_input_fields')[index + 1] as HTMLInputElement;
      if (nextInput) {
        nextInput.focus();
      }
    }
  }

  
  onPaste(event: ClipboardEvent, index: number) {
    event.preventDefault();
    const pasteData = event.clipboardData?.getData('text') || '';
    const numericData = pasteData.replace(/[^0-9]/g, '');
    const otpInputs = document.querySelectorAll('.otp_input_fields') as NodeListOf<HTMLInputElement>;
    let pasteIndex = index;
    for (let i = 0; i < numericData.length && pasteIndex < otpInputs.length; i++, pasteIndex++) {
      const input = otpInputs[pasteIndex];
      input.value = numericData[i];
      this.otpBox[pasteIndex] = numericData[i];
    }
    const nextInputIndex = Math.min(index + numericData.length, otpInputs.length - 1);
    otpInputs[nextInputIndex].focus();
  }

  termsCondition(event: MatCheckboxChange, type: string) {
    if (type === 'dr') {
      this.dr_terms_condition = event.checked;
    }
    if (type === 'org') {
      this.org_terms_condition = event.checked;
    }
  }


  sendOTPAgain(){

    if(this.registerOtp){
      const payload = {
        email : this.createDoctorForm.get('email')!.value
      }
      this.authService.resendOtp(payload).subscribe({
        next: (res) => {
          if (res?.status === 200) {
            // this.toasterService.success(res.message);
            this.toasterService.showToaster({
              title:'Success',
              message:res?.message
            },'success-light');
          }
        },
        error: (err) => {
          // this.toasterService.error(err?.error?.message);
          this.toasterService.showToaster({
            title:'Error',
            message:err?.error?.message
          },'error-light');
        }
      });
    }
  }

}
