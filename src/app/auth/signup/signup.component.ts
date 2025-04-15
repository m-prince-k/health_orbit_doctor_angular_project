import { Component, ElementRef, inject, QueryList, ViewChildren } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import {
  emailValidator,
  mustMatch,
  onlyNumAllowed,
  passStrenValidator,
  spaceNotAllowed,
} from '../../shared/Validators/Validators';
import { ToasterService } from '../../shared/services/toaster.service';
import { SharedModule } from '../../shared/shared.module';
import { DoctorService } from '../../shared/services/doctor.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RoleCode } from '../../shared/enum/role';
import { AuthService } from '../../shared/services/auth.service';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { ReCaptchaV3Service } from 'ng-recaptcha';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'app-signup',
    imports: [SharedModule],
    templateUrl: './signup.component.html',
    styleUrl: './signup.component.scss'
})
export class SignupComponent {



  @ViewChildren('otpInput') otpInputs!: QueryList<ElementRef>




  createOrgainsationForm!: FormGroup;
  createDoctorForm!: FormGroup;
  isPasswordVisible: boolean = false;
  isConfirmPasswordVisible: boolean = false;
  countryList: { name: string; code: string, timezone: string, flag: string }[] = [
    { name: 'United States of America', code: '+1', timezone: 'America/New_York', flag: 'assets/flags/us.png' },
    { name: 'United Arab Emirates', code: '+971', timezone: 'Asia/Dubai', flag: 'assets/flags/ae.png' },
    { name: 'United Kingdom', code: '+44', timezone: 'Europe/London', flag: 'assets/flags/gb.png' },
    { name: 'India', code: '+91', timezone: 'Asia/Kolkata', flag: 'assets/flags/in.png' },
    { name: 'Singapore', code: '+65', timezone: 'Asia/Singapore', flag: 'assets/flags/sg.png' },
    { name: 'Indonesia', code: '+62', timezone: 'Asia/Jakarta', flag: 'assets/flags/id.png' },
    { name: 'Kenya', code: '+254', timezone: 'Africa/Nairobi', flag: 'assets/flags/ke.png' },
    { name: 'Qatar ', code: '+974', timezone: 'Asia/Qatar', flag: 'assets/flags/qa.png' },
    { name: 'European Union', code: '', flag: 'assets/flags/eu.png', timezone: 'Europe/Brussels' },
    { name: 'Other', code: '', flag: '', timezone: '' }
  ];
  specializationData: any[] = [];
  currentRoute: string = '';
  dr_terms_condition: boolean = false;
  org_terms_condition: boolean = false;
  registerOtp: boolean = false;
  resendOtp: boolean = false;
  otpForm!: FormGroup;
  otpBox: string[] = new Array(6).fill('');

  otpControlArray: Array<AbstractControl> = [];

  captchaService = inject(ReCaptchaV3Service);




  constructor(
    private doctorService: DoctorService,
    private toasterService: ToasterService,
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
    this.sortCountryList();
  }
sortCountryList() {
  this.countryList = this.countryList.sort((a, b) => {
    if (a.name.trim() === "Other") return 1; 
    if (b.name.trim() === "Other") return -1;
    return a.name.trim().localeCompare(b.name.trim());
  });
}
  filterTimeZone(): string {
    const selectedCountry = this.createDoctorForm.get('country')!.value;
    let selectedTimeZone = '';
    if (selectedCountry) {
      selectedTimeZone = this.countryList.filter((list) => list.name === selectedCountry)[0]?.timezone;
    }
    return selectedTimeZone;
  }

  initForm() {
    this.createOrgainsationForm = new FormGroup({
      full_name: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, emailValidator]),
      contact_no: new FormControl('', [
        Validators.required,
        onlyNumAllowed,
        Validators.minLength(10),
        Validators.maxLength(10),
      ]),
      address: new FormControl(''),
      country: new FormControl('', [Validators.required]),
      password: new FormControl('', [
        Validators.required,
        passStrenValidator,
        Validators.minLength(12),
        Validators.maxLength(20),
        spaceNotAllowed,
      ]),
    });

    this.createDoctorForm = new FormGroup({
      full_name: new FormControl('', [Validators.required]),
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
    });
    this.otpForm = new FormGroup({
      otp0: new FormControl('', [Validators.required]),
      otp1: new FormControl('', [Validators.required]),
      otp2: new FormControl('', [Validators.required]),
      otp3: new FormControl('', [Validators.required]),
      otp4: new FormControl('', [Validators.required]),
      otp5: new FormControl('', [Validators.required])
    });
    this.otpControlArray = Object.keys(this.otpForm.controls).map(key => this.otpForm.controls[key]);
  }

  specializationList() {
    const payload = {
      search_key: '',
      search_column: '',
      page: 1,
      per_page: 9999,
    };
    this.doctorService.retrieveSpecialization(payload).subscribe({
      next: (response: any) => {
        if (response) {
          this.specializationData = response.data.sort((a: any, b: any) => {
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
          message: err.error.message
        }, 'error-light')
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
    const country_code = this.countryList.find(
      (el: any) => el?.name === country
    )?.code;
    const payload = {
      full_name: this.createOrgainsationForm.get('full_name')?.value,
      email: this.createOrgainsationForm.get('email')?.value,
      country: this.createOrgainsationForm.get('country')?.value,
      contact_no: this.createOrgainsationForm.get('contact_no')?.value,
      password: this.createOrgainsationForm.get('password')?.value,
      country_code: country_code,
      role_id: RoleCode.ROLE_O,
      timezone: this.filterTimeZone()
    };
    if (this.org_terms_condition) {
      this.captchaService.execute('signupOrg').subscribe({
        next: (token: string) => {
          if (token) {
            this.authService.createOrgnDoc({ ...payload, captcha_value: token }).subscribe({
              next: (res: any) => {
                if (res.status === 200) {
                  this.toasterService.showToaster({
                    title: 'Success',
                    message: res.message
                  }, 'success-light');
                  this.router.navigate(['/login']);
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
        },
        error: (error: HttpErrorResponse) => {
          this.toasterService.showToaster({
            title: 'Error',
            message: error?.error?.message || error?.error,
          }, 'error-light')
        }
      })

    } else {
      this.toasterService.showToaster({
        title: 'Error',
        message: 'Please check Terms & Conditions'
      }, 'error-light')

    }
  }

  createDr() {
    if (this.createDoctorForm.invalid) {
      this.createDoctorForm.markAllAsTouched();
      this.createDoctorForm.markAsDirty();
      return;
    }
    const country = this.createDoctorForm.get('country')?.value;
    const country_code = this.countryList.find(
      (el: any) => el?.name === country
    )?.code;
    const payload = {
      country: this.createDoctorForm.get('country')?.value,
      country_code: country_code,
      email: this.createDoctorForm.get('email')?.value,
      full_name: this.createDoctorForm.get('full_name')?.value,
      organization: this.createDoctorForm.get('organization')?.value,
      password: this.createDoctorForm.get('password')?.value,
      specialization: this.createDoctorForm
        .get('specialization')
        ?.value?.join(','),
      role_id: RoleCode.ROLE_D,
      timezone: this.filterTimeZone()
    };
    if (this.dr_terms_condition) {
      this.captchaService.execute('signupDoc').subscribe({
        next: (token: string) => {
          if (token) {
            this.authService.createOrgnDoc({ ...payload, captcha_value: token }).subscribe({
              next: (res: any) => {
                if (res.status === 200) {
                  this.toasterService.showToaster({
                    title: 'Success',
                    message: res.message
                  }, 'success-light');
                  this.registerOtp = true;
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
        },
        error: (error: HttpErrorResponse) => {
          this.toasterService.showToaster({
            title: 'Error',
            message: error?.error?.message || error?.error,
          }, 'error-light')
        }
      });

    } else {
      this.toasterService.showToaster({
        title: 'Error',
        message: 'Please check Terms & Conditions'
      }, 'error-light')
    }
  }


  loginValidateOTP() {
    if (this.otpForm.valid) {
      const otp = (this.otpBox.join(''));
      const payload = {
        email: this.createDoctorForm.get('email')!.value,
        email_otp: this.otpControlArray.map(control => control.value).join('')
      }
      this.authService.validateOtp(payload).subscribe({
        next: (res) => {
          if (res?.status === 400) {
            this.toasterService.showToaster({
              title: 'Error',
              message: res?.message
            }, 'error-light')
          }
          if (res?.status === 200) {
            this.toasterService.showToaster({
              title: 'Success',
              message: res?.message
            }, 'success-light')
            this.router.navigateByUrl('login');
          } else {
            this.toasterService.showToaster({
              title: 'Error',
              message: res?.message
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
  }

  onKeyDown(event: KeyboardEvent, index: number) {
    if (event.key === 'Backspace' && !this.otpControlArray[index].value) {
      const prevInput = this.otpInputs.toArray()[index - 1];
      if (prevInput) {
        this.otpControlArray[index - 1].setValue('');  // Clear previous input
        prevInput.nativeElement.focus();               // Move focus to the previous input
      }
    }
  }
  onInput(event: Event, index: number) {
    const input = event.target as HTMLInputElement;
    let value = input.value;
    if (value.length > 1) {
      value = value.charAt(value.length - 1);
    }

    // Allow only a single digit (0-9)
    if (/^\d$/.test(value)) {
      this.otpControlArray[index].setValue(value);
    } else {
      this.otpControlArray[index].setValue('');
      return;
    }

    if (index < this.otpControlArray.length - 1) {
      const nextInput = this.otpInputs.toArray()[index + 1];
      if (nextInput) {
        nextInput.nativeElement.focus();
      }
    }
  }


  onPaste(event: ClipboardEvent, index: number) {
    event.preventDefault();
    const clipboardData = event.clipboardData?.getData('text');
    if (clipboardData && clipboardData.length === this.otpControlArray.length) {
      clipboardData.split('').forEach((char, index) => {
        if (this.otpControlArray[index]) {
          this.otpControlArray[index].setValue(char);
        }
      });
      this.otpInputs.last.nativeElement.focus();
    }
  }

  termsCondition(event: MatCheckboxChange, type: string) {
    if (type === 'dr') {
      this.dr_terms_condition = event.checked;
    }
    if (type === 'org') {
      this.org_terms_condition = event.checked;
    }
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }
  sendOTPAgain() {

    if (this.registerOtp) {
      const payload = {
        email: this.createDoctorForm.get('email')!.value
      }
      this.authService.resendOtp(payload).subscribe({
        next: (res) => {
          if (res?.status === 200) {
            this.toasterService.showToaster({
              title: 'Success',
              message: res?.message
            }, 'success-light')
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
  }

  captalizeFirstLetter(form:FormGroup){
    let nameControl = form.get('full_name');
    if(nameControl?.value){
      nameControl?.setValue((nameControl?.value as string).charAt(0).toUpperCase() + (nameControl?.value as string).slice(1))
    }
  }
}
