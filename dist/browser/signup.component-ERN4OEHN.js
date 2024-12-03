import{a as x}from"./chunk-R6CJEEHJ.js";import{a as c,b as m,c as y,e as d}from"./chunk-KHRIAJVZ.js";import{b as l}from"./chunk-TOLZ7LVK.js";import{b}from"./chunk-T5RAYPEI.js";import{A as F,a as t,b as n,c as i,z as w}from"./chunk-2H3HX4TH.js";import"./chunk-5NLL5WLP.js";import{h,j as v}from"./chunk-PZQVK5UF.js";import"./chunk-7IWRDXS4.js";import{ib as u,l as g,vb as f}from"./chunk-OPMJ6RVE.js";import"./chunk-WWX6BADO.js";var O=`<div class="signupFormWrapper">\r
    <div class="signupForm"\r
        [ngStyle]="{'max-width': currentRoute==='register-organization'?'540px':currentRoute==='register-doctor'?'540px':'480px'}">\r
       <div class="header">\r
        @if(registerOtp){\r
            <mat-icon class="goBack" matTooltip="Back to login" matTooltipPosition="above"\r
                (click)="registerOtp = !registerOtp; otpForm.get('otp')?.reset()">arrow_back</mat-icon>\r
            }\r
        <h1 class="title">\r
            <img src="../../../assets/icons/sidebar/logo.svg" class="formLogo" />\r
        </h1>\r
\r
        <p class="font42-500 m-0">Join HealthOrbit</p>\r
        <p class="body">Register to access our AI-powered healthcare platform. Whether you're a doctor or an\r
            organisation, HealthOrbit simplifies patient care and streamlines consultations.</p>\r
        <div class="option" hidden>\r
            <div class="doctororganization">\r
                @if(currentRoute==='register-doctor'){\r
                    <a routerLink="/register-doctor" [ngClass]="currentRoute==='register-doctor'?'active':''">\r
                        <img src="../../../assets/icons/auth/{{currentRoute==='register-doctor'?'doctor-active.svg':'doctor.svg'}}"\r
                            alt="doctor">\r
                        <span>Register as Doctor</span>\r
                    </a>\r
                }@else if(currentRoute==='register-organization'){\r
                    <a routerLink="/register-organization" [ngClass]="currentRoute==='register-organization'?'active':''">\r
                        <img src="../../../assets/icons/auth/{{currentRoute==='register-organization'?'hospital-active.svg':'hospital.svg'}}"\r
                            alt="organization">\r
                        <span>Register as Organization</span>\r
                    </a>\r
                }\r
              \r
                \r
            </div>\r
        </div>\r
       </div>\r
\r
       <div class="formWrapper">\r
        @if(currentRoute==='register-organization'){\r
            <div class="org-form">\r
                <form [formGroup]="createOrgainsationForm">\r
                    <div class="patientCard">\r
                        <div class="row">\r
                            <div class="col-12 mt-2">\r
                                <div class="form-group">\r
                                    <mat-label class="control-label1">Organization Name <span\r
                                            class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <input matInput placeholder="Enter organization name" formControlName="full_name"\r
                                            autocomplete="off" />\r
                                    </mat-form-field>\r
                                    @if(createOrgainsationForm.get('full_name')?.hasError('required') &&\r
                                    createOrgainsationForm.get('full_name')?.touched){\r
                                    <mat-error class="error-msg">Organisation Name is required</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
                            <div class="col-12 mt-2">\r
                                <div class="form-group">\r
                                    <mat-label class="control-label1">Country <span class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <mat-select formControlName="country" placeholder="Select country">\r
                                            @for (country of countryList; track $index) {\r
                                            <mat-option [value]="country?.name">{{country?.name}}</mat-option>\r
                                            }\r
                                        </mat-select>\r
                                    </mat-form-field>\r
                                    @if(createOrgainsationForm.get('country')?.hasError('required') &&\r
                                    createOrgainsationForm.get('country')?.touched){\r
                                    <mat-error class="error-msg">Country is required</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
                            <div class="col-12 mt-2">\r
                                <div class="form-group">\r
                                    <mat-label class="control-label1">Phone<span class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <input matInput placeholder="Enter phone number" formControlName="contact_no"\r
                                            autocomplete="off" />\r
                                    </mat-form-field>\r
                                    @if(createOrgainsationForm.get('contact_no')?.hasError('required') &&\r
                                    createOrgainsationForm.get('contact_no')?.touched){\r
                                    <mat-error class="error-msg">Phone Number is required</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('contact_no')?.hasError('notNum') &&\r
                                    createOrgainsationForm.get('contact_no')?.touched){\r
                                    <mat-error class="error-msg">Only Numbers allowed</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('contact_no')?.hasError('minlength') &&\r
                                    createOrgainsationForm.get('contact_no')?.touched){\r
                                    <mat-error class="error-msg">Minimum length should be 10 digits</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('contact_no')?.hasError('maxlength') &&\r
                                    createOrgainsationForm.get('contact_no')?.touched){\r
                                    <mat-error class="error-msg">Maximum length should be 10 digits</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
                            <div class="col-12 mt-2">\r
                                <div class="form-group">\r
                                    <mat-label class="control-label1">Email <span class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <input matInput type="email" placeholder="Email" formControlName="email"\r
                                            autocomplete="off" />\r
                                    </mat-form-field>\r
                                    @if(createOrgainsationForm.get('email')?.hasError('required') &&\r
                                    createOrgainsationForm.get('email')?.touched){\r
                                    <mat-error class="error-msg">Email is required</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('email')?.hasError('email') &&\r
                                    createOrgainsationForm.get('email')?.touched){\r
                                    <mat-error class="error-msg">Invalid Email</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
                            <div class="col-12 mt-2">\r
                                <div class="form-group">\r
                                    <mat-label class="control-label1">Password <span class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <input matInput type="password" placeholder="Password" formControlName="password"\r
                                            autocomplete="off" [type]="!isPasswordVisible ? 'password' : 'text'" />\r
                                        <mat-icon matSuffix\r
                                            (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                            'visibility':'visibility_off'}} </mat-icon>\r
                                    </mat-form-field>\r
                                    @if(createOrgainsationForm.get('password')?.hasError('required') &&\r
                                    createOrgainsationForm.get('password')?.touched){\r
                                    <mat-error class="error-msg">Password is required</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('password')?.hasError('upp') ||\r
                                    createOrgainsationForm.get('password')?.hasError('lowe') ||\r
                                    createOrgainsationForm.get('password')?.hasError('numb') ||\r
                                    createOrgainsationForm.get('password')?.hasError('speci') &&\r
                                    createOrgainsationForm.get('password')?.touched){\r
                                    <mat-error class="error-msg">Your password is weak</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('password')?.hasError('minlength')){\r
                                    <mat-error class="error-msg">Password should be greater than 12 characters!</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('password')?.hasError('maxlength')){\r
                                    <mat-error class="error-msg">Password can not exceed 20 characters</mat-error>\r
                                    }\r
                                    @if(createOrgainsationForm.get('password')?.hasError('space') &&\r
                                    createOrgainsationForm.get('password')?.touched){\r
                                    <mat-error class="error-msg">Space not allowed</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </form>\r
            </div>\r
            <div class="mt-2 terms-conditions">\r
                <mat-checkbox class="mb-0" [checked]="org_terms_condition" color="primary" (change)="termsCondition($event, 'org')">I agree with the <a\r
                        routerLink="/login">Terms & Conditions</a> </mat-checkbox>\r
            </div>\r
            <button class="submit-button mt-1" (click)="createOrg()">Signup</button>\r
                <div class="already-have">\r
                    <p class="mb-0 body-medium mt-4">Do you already have an account? <a routerLink="/login" class="body-medium">Login</a></p>\r
                </div>\r
            }\r
    \r
            @if(currentRoute==='register-doctor'){\r
\r
                @if(!registerOtp){\r
                    <div class="doctor-form">\r
                        <form [formGroup]="createDoctorForm">\r
                            <div class="patientCard row">\r
                                <div class="form-group mt-2 col-12">\r
                                    <mat-label class="control-label1">Username <span class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <input matInput placeholder="Enter full name" formControlName="full_name" />\r
                                    </mat-form-field>\r
                                    @if(createDoctorForm.get('full_name')?.hasError('required') &&\r
                                    createDoctorForm.get('full_name')?.touched){\r
                                    <mat-error class="error-msg">Doctor Name is required</mat-error>\r
                                    }\r
                                </div>\r
                                <div class="form-group mt-2 col-12">\r
                                    <mat-label class="control-label1">Specialization <span class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <mat-select formControlName="specialization" placeholder="Select specialization"\r
                                            multiple="true">\r
                                            <!-- <input matInput placeholder="Search"> -->\r
                                            @for (item of specializationData; track $index) {\r
                                            <mat-option [value]="item.id">{{item.name | titlecase}}</mat-option>\r
                                            }\r
                                        </mat-select>\r
                                    </mat-form-field>\r
                                    @if(createDoctorForm.get('specialization')?.hasError('required') &&\r
                                    createDoctorForm.get('specialization')?.touched){\r
                                    <mat-error class="error-msg">Specialization is required</mat-error>\r
                                    }\r
                                </div>\r
                                <div class="form-group mt-2 col-12">\r
                                    <div class="form-group">\r
                                        <mat-label class="control-label1">Country <span class="text-danger">*</span></mat-label>\r
                                        <mat-form-field appearance="outline" class="form-field small">\r
                                            <mat-select formControlName="country" placeholder="Select country">\r
                                                @for (country of countryList; track $index) {\r
                                                <mat-option [value]="country?.name">{{country?.name}}</mat-option>\r
                                                }\r
                                            </mat-select>\r
                                        </mat-form-field>\r
                                        @if(createDoctorForm.get('country')?.hasError('required') &&\r
                                        createDoctorForm.get('country')?.touched){\r
                                        <mat-error class="error-msg">Country is required</mat-error>\r
                                        }\r
                                    </div>\r
                                </div>\r
                                <div class="form-group mt-2 col-12">\r
                                    <mat-label class="control-label1">Email <span class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <input matInput type="email" placeholder="Email" formControlName="email" />\r
                                    </mat-form-field>\r
                                    @if(createDoctorForm.get('email')?.hasError('required') &&\r
                                    createDoctorForm.get('email')?.touched){\r
                                    <mat-error class="error-msg">Email is required</mat-error>\r
                                    }\r
                                    @if(createDoctorForm.get('email')?.hasError('email') &&\r
                                    createDoctorForm.get('email')?.touched){\r
                                    <mat-error class="error-msg">Invalid Email</mat-error>\r
                                    }\r
            \r
                                </div>\r
                                <div class="form-group mt-2 col-12">\r
                                    <mat-label class="control-label1">Password <span class="text-danger">*</span></mat-label>\r
                                    <mat-form-field appearance="outline" class="form-field small">\r
                                        <input matInput placeholder="Password" formControlName="password"\r
                                            [type]="!isPasswordVisible ? 'password' : 'text'" />\r
                                        <mat-icon matSuffix (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                            'visibility':'visibility_off'}} </mat-icon>\r
                                    </mat-form-field>\r
                                    @if(createDoctorForm.get('password')?.hasError('required') &&\r
                                    createDoctorForm.get('password')?.touched){\r
                                    <mat-error class="error-msg">Password is required</mat-error>\r
                                    }\r
                                    @if(createDoctorForm.get('password')?.hasError('upp') ||\r
                                    createDoctorForm.get('password')?.hasError('lowe') ||\r
                                    createDoctorForm.get('password')?.hasError('numb') ||\r
                                    createDoctorForm.get('password')?.hasError('speci') &&\r
                                    createDoctorForm.get('password')?.touched){\r
                                    <mat-error class="error-msg">Your password is weak</mat-error>\r
                                    }\r
                                    @if(createDoctorForm.get('password')?.hasError('minlength')){\r
                                    <mat-error class="error-msg">Password should be greater than 12 characters!</mat-error>\r
                                    }\r
                                    @if(createDoctorForm.get('password')?.hasError('maxlength')){\r
                                    <mat-error class="error-msg">Password can not exceed 20 characters</mat-error>\r
                                    }\r
                                    @if(createDoctorForm.get('password')?.hasError('space') &&\r
                                    createDoctorForm.get('password')?.touched){\r
                                    <mat-error class="error-msg">Space not allowed</mat-error>\r
                                    }\r
                                </div>\r
                            </div>\r
                        </form>\r
                        <div class="mt-2 terms-conditions">\r
                            <mat-checkbox class="mb-0" [checked]="dr_terms_condition" color="primary" (change)="termsCondition($event, 'dr')">I agree with the <a\r
                                    href="https://healthorbit.ai/healthorbit-ai-terms-of-use" target="_blank">Terms & Conditions</a> </mat-checkbox>\r
                        </div>\r
                        <button class="submit-button mt-1" (click)="createDr()">Signup</button>\r
                    </div>\r
                }@else if(registerOtp) {\r
                    <form [formGroup]="otpForm">\r
                        <div class="form-group my-3">\r
                            <mat-label class="control-label1">Enter OTP</mat-label>\r
                            <div class="otp-container">\r
                                @for (otp of otpControlArray; track i; let i = $index;) {\r
                                <mat-form-field class="form-field" appearance="outline" class="form-field">\r
                                    <input matInput type="number" maxlength="1" class="otp_input_fields" [formControlName]="'otp' + i"\r
                                        (keydown)="onKeyDown($event, i)" (input)="onInput($event, i)"\r
                                        (paste)="onPaste($event, i)" #otpInput>\r
                                </mat-form-field>\r
                                }\r
                            </div>\r
                            @if(otpForm.invalid && otpForm.touched){\r
                            <mat-error class="error-msg">OTP is required</mat-error>\r
                            }\r
                        </div>\r
                        <button type="submit" class="submit-button my-2"\r
                            (click)="loginValidateOTP()" [disabled]="otpForm.invalid">Validate OTP</button>\r
                    </form>\r
                } @else if(resendOtp)      {\r
\r
                }    \r
            }\r
       </div>\r
       @if(registerOtp){\r
      \r
        }\r
        <div class="already-have">\r
            @if(registerOtp){\r
                <p class="mb-0 body">Did not get OTP? <a (click)="sendOTPAgain()"><span class="body-medium">Resend it</span></a>\r
                </p>\r
            }@else {\r
                <p class="mb-0 body">Do you already have an account? <a routerLink="/login" class="body-medium">Login</a></p>\r
            }\r
        </div>\r
    </div>\r
    <!-- <video autoplay muted loop class="background">\r
        <source src="../../../assets/video/loginFormBackground.mp4">\r
    </video> -->\r
</div>`;var _=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.control-label1,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium,.control-label1{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.signupFormWrapper{padding:24px;background:url("./media/background-AR3XDZKF.gif") no-repeat;background-size:cover;height:100%}@media screen and (max-width: 768px){.signupFormWrapper{padding:20px}}.signupFormWrapper .signupForm{background:#ffffffe6;border-radius:12px;padding:24px;height:100%;display:flex;flex-direction:column}@media screen and (max-width: 768px){.signupFormWrapper .signupForm{margin-left:0;padding:20px;max-width:unset;border-radius:20px}}.signupFormWrapper .signupForm .title{font-size:20px;font-weight:400;display:flex;align-items:center;margin:0 0 12px}@media screen and (max-width: 768px){.signupFormWrapper .signupForm .title{flex-direction:column;font-weight:600}}.signupFormWrapper .signupForm .title .formLogo{margin-left:4px}.signupFormWrapper .signupForm .subText{font-size:55px;font-weight:500;margin:0 0 12px}@media screen and (max-width: 768px){.signupFormWrapper .signupForm .subText{font-size:40px}}.signupFormWrapper .signupForm .option{display:flex;align-items:center;justify-content:center;gap:20px;margin:2rem 0px}.signupFormWrapper .signupForm .option .doctororganization{display:flex;align-items:center;justify-content:center;gap:20px}.signupFormWrapper .signupForm .option .doctororganization a{display:flex;gap:8px;width:178px;border:1px solid #EAE7EE;background-color:#fcfcfd;height:72px;padding:18px;border-radius:12px;transition:all ease .5s;text-decoration:none}.signupFormWrapper .signupForm .option .doctororganization a span{font-size:12px;font-weight:500;line-height:18px;letter-spacing:.5px;text-align:left;color:#2b2532}.signupFormWrapper .signupForm .option .doctororganization img{padding:6px;border-radius:8px}.signupFormWrapper .signupForm .option .doctororganization .active{background-color:#4b26d2}.signupFormWrapper .signupForm .option .doctororganization .active span{color:#fff}.signupFormWrapper .signupForm .option .doctororganization .active img{background-color:#6d4fdb;padding:6px;border-radius:8px}.error-msg{font-size:12px}mat-form-field.small{--mat-form-field-container-height: 40px;--mat-form-field-container-vertical-padding: 8px}.goBack{top:20px;left:20px;border-radius:4px;cursor:pointer;color:#673ab7;transition:all ease .4s}.goBack:hover{color:#fff;background:#673ab7}.terms-conditions mat-checkbox{font-family:Poppins;font-size:14px;font-weight:400;line-height:23.8px;text-align:left}.terms-conditions mat-checkbox a{font-family:Poppins;font-size:14px;font-weight:500;line-height:23.8px;text-align:left;color:#592de8;text-decoration:none}.already-have{margin-top:auto}.already-have p{text-align:center;color:#554864}.already-have p a{color:#592de8;text-decoration:none}.otp-container{display:flex;justify-content:center;gap:10px}.otp_input_fields{text-align:center;font-size:2.2rem}
`;var E=class{constructor(o,e,r,a,s){this.doctorService=o,this.toasterService=e,this.actRoute=r,this.router=a,this.authService=s,this.isPasswordVisible=!1,this.isConfirmPasswordVisible=!1,this.countryList=[{name:"United States of America",code:"+1"},{name:"United Arab Emirates",code:"+971"},{name:"United Kingdom",code:"+44"},{name:"India",code:"+91"},{name:"Singapore",code:"+65"},{name:"Indonesia",code:"+62"},{name:"European Union",code:""}],this.specializationData=[],this.currentRoute="",this.dr_terms_condition=!1,this.org_terms_condition=!1,this.registerOtp=!1,this.resendOtp=!1,this.otpBox=new Array(6).fill(""),this.otpControlArray=[],this.currentRoute=this.actRoute?.snapshot?.routeConfig?.path}ngOnInit(){this.initForm(),this.currentRoute==="register-doctor"&&this.specializationList()}initForm(){this.createOrgainsationForm=new n({full_name:new i("",[t.required]),email:new i("",[t.required,c]),contact_no:new i("",[t.required,y,t.minLength(10),t.maxLength(10)]),country:new i("",[t.required]),password:new i("",[t.required,m,t.minLength(12),t.maxLength(20),d])}),this.createDoctorForm=new n({full_name:new i("",[t.required]),email:new i("",[t.required,c]),password:new i("",[t.required,m,t.minLength(12),t.maxLength(20),d]),specialization:new i("",[t.required]),organization:new i("",[]),country:new i("",[t.required])}),this.otpForm=new n({otp0:new i("",[t.required]),otp1:new i("",[t.required]),otp2:new i("",[t.required]),otp3:new i("",[t.required]),otp4:new i("",[t.required]),otp5:new i("",[t.required])}),this.otpControlArray=Object.keys(this.otpForm.controls).map(o=>this.otpForm.controls[o])}specializationList(){let o={search_key:"",search_column:"",page:1,per_page:9999};this.doctorService.retrieveSpecialization(o).subscribe({next:e=>{e?this.specializationData=e.data.sort((r,a)=>{let s=r.name.toUpperCase(),p=a.name.toUpperCase();return s<p?-1:s>p?1:0}):this.toasterService.showToaster({title:"Error",message:"Failed to retrieve specialization data."},"error-light")},error:e=>{this.toasterService.showToaster({title:"Error",message:e.error.message},"error-light")}})}createOrg(){if(this.createOrgainsationForm.invalid){this.createOrgainsationForm.markAllAsTouched(),this.createOrgainsationForm.markAsDirty();return}let o=this.createOrgainsationForm.get("country")?.value,e=this.countryList.find(a=>a?.name===o)?.code,r={full_name:this.createOrgainsationForm.get("full_name")?.value,email:this.createOrgainsationForm.get("email")?.value,country:this.createOrgainsationForm.get("country")?.value,contact_no:this.createOrgainsationForm.get("contact_no")?.value,password:this.createOrgainsationForm.get("password")?.value,country_code:e,role_id:l.ROLE_O};this.org_terms_condition?this.authService.createOrgnDoc(r).subscribe({next:a=>{a.status===200?(this.toasterService.showToaster({title:"Success",message:a.message},"success-light"),this.router.navigate(["/login"])):this.toasterService.showToaster({title:"Error",message:"Failed to retrieve specialization data."},"error-light")},error:a=>{this.toasterService.showToaster({title:"Error",message:a?.error?.message},"error-light")}}):this.toasterService.showToaster({title:"Error",message:"Please check Terms & Conditions"},"error-light")}createDr(){if(this.createDoctorForm.invalid){this.createDoctorForm.markAllAsTouched(),this.createDoctorForm.markAsDirty();return}let o=this.createDoctorForm.get("country")?.value,e=this.countryList.find(a=>a?.name===o)?.code,r={country:this.createDoctorForm.get("country")?.value,country_code:e,email:this.createDoctorForm.get("email")?.value,full_name:this.createDoctorForm.get("full_name")?.value,organization:this.createDoctorForm.get("organization")?.value,password:this.createDoctorForm.get("password")?.value,specialization:this.createDoctorForm.get("specialization")?.value?.join(","),role_id:l.ROLE_D};this.dr_terms_condition?this.authService.createOrgnDoc(r).subscribe({next:a=>{a.status===200?(this.toasterService.showToaster({title:"Success",message:a.message},"success-light"),this.registerOtp=!0):this.toasterService.showToaster({title:"Error",message:"Failed to retrieve specialization data."},"error-light")},error:a=>{this.toasterService.showToaster({title:"Error",message:a?.error?.message},"error-light")}}):this.toasterService.showToaster({title:"Error",message:"Please check Terms & Conditions"},"error-light")}loginValidateOTP(){if(this.otpForm.valid){let o=this.otpBox.join(""),e={email:this.createDoctorForm.get("email").value,email_otp:this.otpControlArray.map(r=>r.value).join("")};this.authService.validateOtp(e).subscribe({next:r=>{r?.status===400&&this.toasterService.showToaster({title:"Error",message:r?.message},"error-light"),r?.status===200?(this.toasterService.showToaster({title:"Success",message:r?.message},"success-light"),this.router.navigateByUrl("login")):this.toasterService.showToaster({title:"Error",message:r?.message},"error-light")},error:r=>{this.toasterService.showToaster({title:"Error",message:r?.error?.message},"error-light")}})}}onKeyDown(o,e){if(o.key==="Backspace"&&!this.otpControlArray[e].value){let r=this.otpInputs.toArray()[e-1];r&&(this.otpControlArray[e-1].setValue(""),r.nativeElement.focus())}}onInput(o,e){let r=this.otpInputs.toArray()[e+1];r&&r.nativeElement.focus()}onPaste(o,e){o.preventDefault();let r=o.clipboardData?.getData("text");r&&r.length===this.otpControlArray.length&&(r.split("").forEach((a,s)=>{this.otpControlArray[s]&&this.otpControlArray[s].setValue(a)}),this.otpInputs.last.nativeElement.focus())}termsCondition(o,e){e==="dr"&&(this.dr_terms_condition=o.checked),e==="org"&&(this.org_terms_condition=o.checked)}sendOTPAgain(){if(this.registerOtp){let o={email:this.createDoctorForm.get("email").value};this.authService.resendOtp(o).subscribe({next:e=>{e?.status===200&&this.toasterService.showToaster({title:"Success",message:e?.message},"success-light")},error:e=>{this.toasterService.showToaster({title:"Error",message:e?.error?.message},"error-light")}})}}static{this.ctorParameters=()=>[{type:x},{type:F},{type:h},{type:v},{type:b}]}static{this.propDecorators={otpInputs:[{type:u,args:["otpInput"]}]}}};E=g([f({selector:"app-signup",standalone:!0,imports:[w],template:O,styles:[_]})],E);export{E as SignupComponent};
