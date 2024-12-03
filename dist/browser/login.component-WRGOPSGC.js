import{a as _,b as T}from"./chunk-7MJPKH5N.js";import{a as S}from"./chunk-ZV7UQ3PF.js";import{a as c,b as P,e as d,g as x}from"./chunk-KHRIAJVZ.js";import{b as i}from"./chunk-TOLZ7LVK.js";import{b as E}from"./chunk-B2D4CB23.js";import{a as b,b as y}from"./chunk-T5RAYPEI.js";import{A as k,a as r,b as m,c as s,z as F}from"./chunk-2H3HX4TH.js";import"./chunk-5NLL5WLP.js";import{h as w,j as v}from"./chunk-PZQVK5UF.js";import"./chunk-7IWRDXS4.js";import{Rb as u,ha as n,ib as f,l as g,vb as h}from"./chunk-OPMJ6RVE.js";import{a as p}from"./chunk-WWX6BADO.js";var O=`<div class="loginFormWrapper">\r
    <div class="loginForm">\r
        <div>\r
            @if(loginOTP){\r
            <mat-icon class="goBack" matTooltip="Back to login" matTooltipPosition="above"\r
                (click)="loginOTP = !loginOTP; loginForm.get('otp')?.reset()">arrow_back</mat-icon>\r
            }\r
            <h1 class="title">\r
                <img src="../../../assets/icons/sidebar/logo.svg" class="formLogo" />\r
            </h1>\r
        </div>\r
        <div class="formWrapper">\r
            <div>\r
                @if(currentRoute==='login'){\r
                <p class="font42-500 m-0">Welcome</p>\r
                <p class="body">Streamline your consultations with HealthOrbit. Easily set up and manage patient\r
                    interactions. Log in to experience the future of healthcare.</p>\r
                <form [formGroup]="loginForm">\r
                    @if(!loginOTP){\r
                    <div class="form-group my-3">\r
                        <mat-label class="control-label1">Email Address <span class="text-danger">*</span> </mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <input matInput placeholder="Enter your registered email" class="input-control"\r
                                formControlName="email">\r
                        </mat-form-field>\r
                        @if(loginForm.get('email')?.hasError('required') && loginForm.get('email')?.touched){\r
                        <mat-error class="error-msg mt-2">Email is required</mat-error>\r
                        }\r
                        @if(loginForm.get('email')?.hasError('email') && loginForm.get('email')?.touched){\r
                        <mat-error class="error-msg mt-2">Invalid Email</mat-error>\r
                        }\r
                        @if(loginForm.get('email')?.hasError('space') && loginForm.get('email')?.touched){\r
                        <mat-error class="error-msg mt-2">Space not allowed</mat-error>\r
                        }\r
                    </div>\r
                    <div class="form-group my-3">\r
                        <mat-label class="control-label1">Password <span class="text-danger">*</span></mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <input matInput placeholder="Enter password"\r
                                [type]="!isPasswordVisible ? 'password' : 'text'" class="input-control"\r
                                formControlName="password">\r
                            <mat-icon matSuffix (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                'visibility':'visibility_off'}} </mat-icon>\r
                        </mat-form-field>\r
                        @if(loginForm.get('password')?.hasError('required') && loginForm.get('password')?.touched){\r
                        <mat-error class="error-msg mt-2">Password is required</mat-error>\r
                        }\r
                    </div>\r
                    <div class="mt-3 remember-me">\r
                        @if(currentRoute==='login' && !loginOTP && !validateForgPass){\r
                        <mat-checkbox class="mb-0" color="primary" (change)="rememberMe($event)">Remember\r
                            me</mat-checkbox>\r
                        <p class="mb-0"><a routerLink="/forgot-password">Forgot Password?</a></p>\r
                        }\r
                    </div>\r
                    <button mat-flat-button color="primary" type="submit" class="loginBtn my-2" (click)="login()">Sign\r
                        in</button>\r
                 <p class="mb-0 do-not-have body-medium mt-4">Don't have an account? <a routerLink="/register" class="body-medium">Sign up</a></p>\r
\r
                    }\r
                    @if(loginOTP){\r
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
                    }\r
                </form>\r
                }\r
                @if(currentRoute==='forgot-password'){\r
                <p class="subText1">Sorry to hear that</p>\r
                <p class="subText2">No worries! we\u2019ll help you out. Please enter your registered email to receive\r
                    instructions on how to reset your password. We'll help you get back into your account quickly.</p>\r
                <form [formGroup]="forgotPassForm">\r
                    <div class="form-group row">\r
                        @if(sentOtp || validateForgPass){\r
                        <div class="col-12 col-sm-12 col-md-12 col-lg-12">\r
                            <div class="form-group">\r
                                <mat-label class="control-label1">Email Address <span\r
                                        class="text-danger">*</span></mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput type="email" placeholder="Enter your registered email"\r
                                        formControlName="email" autocomplete="off" />\r
                                    @if(validateForgPass){\r
                                    <mat-icon matSuffix (click)="editMail()" style="cursor: pointer;">edit</mat-icon>\r
                                    }\r
                                </mat-form-field>\r
                                @if(forgotPassForm.get('email')?.hasError('required') &&\r
                                forgotPassForm.get('email')?.touched){\r
                                <mat-error class="error-msg">Email is required</mat-error>\r
                                }\r
                                @if(forgotPassForm.get('email')?.hasError('email') &&\r
                                forgotPassForm.get('email')?.touched){\r
                                <mat-error class="error-msg">Invalid Email</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        @if(validateForgPass){\r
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
                                (click)="validateforgOTP()" [disabled]="otpForm.invalid">Validate OTP</button>\r
                            </form>\r
                        }\r
                        }\r
                        @if(ResetOTP){\r
                        <div class="col-12 col-sm-12 col-md-12 col-lg-12 my-2">\r
                            <div class="form-group">\r
                                <mat-label class="control-label1">New password</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput type="password" placeholder="Enter new password"\r
                                        formControlName="new_password" autocomplete="off"\r
                                        [type]="!isPasswordVisible ? 'password' : 'text'" />\r
                                    <mat-icon matSuffix\r
                                        (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                        'visibility':'visibility_off'}} </mat-icon>\r
                                </mat-form-field>\r
                                @if(forgotPassForm.get('new_password')?.hasError('required') &&\r
                                forgotPassForm.get('new_password')?.touched){\r
                                <mat-error class="error-msg">New password is required</mat-error>\r
                                }\r
                                @if(forgotPassForm.get('new_password')?.hasError('upp') ||\r
                                forgotPassForm.get('new_password')?.hasError('lowe') ||\r
                                forgotPassForm.get('new_password')?.hasError('numb') ||\r
                                forgotPassForm.get('new_password')?.hasError('speci') &&\r
                                forgotPassForm.get('new_password')?.touched){\r
                                <mat-error class="error-msg">Your new password is weak</mat-error>\r
                                }\r
                                @if(forgotPassForm.get('new_password')?.hasError('minlength')){\r
                                <mat-error class="error-msg">New password should be greater than 12\r
                                    characters!</mat-error>\r
                                }\r
                                @if(forgotPassForm.get('new_password')?.hasError('maxlength')){\r
                                <mat-error class="error-msg">New password can not exceed 20 characters</mat-error>\r
                                }\r
                                @if(forgotPassForm.get('new_password')?.hasError('space') &&\r
                                forgotPassForm.get('new_password')?.touched){\r
                                <mat-error class="error-msg">Space not allowed</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col-md-12 col-lg-12 my-2">\r
                            <div class="form-group">\r
                                <mat-label class="control-label1">Confirm new password</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput type="password" placeholder="Re-Enter new password"\r
                                        formControlName="c_new_assword" autocomplete="off"\r
                                        [type]="!isConfirmPasswordVisible ? 'password' : 'text'" />\r
                                    <mat-icon matSuffix\r
                                        (click)="isConfirmPasswordVisible = !isConfirmPasswordVisible">{{isConfirmPasswordVisible?\r
                                        'visibility':'visibility_off'}} </mat-icon>\r
                                </mat-form-field>\r
                                @if(forgotPassForm.get('c_new_assword')?.hasError('required') &&\r
                                forgotPassForm.get('c_new_assword')?.touched){\r
                                <mat-error class="error-msg">Confirm new password is required</mat-error>\r
                                }\r
                                @if(forgotPassForm.get('c_new_assword')?.hasError('mustMatch') &&\r
                                forgotPassForm.get('c_new_assword')?.touched){\r
                                <mat-error class="error-msg">New password & Confirm new password must be\r
                                    same!</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        }\r
                    </div>\r
                    @if(sentOtp){\r
                    <button mat-flat-button color="primary" type="submit" class="loginBtn my-2"\r
                        (click)="sendOtptoForgotpass()">Send\r
                        OTP</button>\r
                        <div class="mt-3 dont-have-an-account">\r
                            @if(currentRoute==='forgot-password'){\r
                            <p class="back-to-login"><a routerLink="/login">Back to Login</a></p>\r
                            }\r
                            @if(loginOTP || validateForgPass){\r
                            <p class="mb-0">Did not get OTP? <span class="Resend_it" (click)="resendOtp(loginOTP)">Resend it</span>\r
                            </p>\r
                            }\r
                        </div>\r
                    }\r
                    @if(validateForgPass){\r
                    <!-- <button mat-flat-button color="primary" type="submit" class="loginBtn my-2"\r
                        (click)="validateforgOTP()">Validate OTP</button> -->\r
                        <div class="mt-3 dont-have-an-account">\r
                            @if(currentRoute==='forgot-password'){\r
                            <p class="back-to-login"><a routerLink="/login">Back to Login</a></p>\r
                            }\r
                        </div>\r
                    }\r
                    @if(ResetOTP) {\r
                    <button mat-flat-button color="primary" type="submit" class="loginBtn my-2"\r
                        (click)="resetPass()">Reset</button>\r
                    }\r
                </form>\r
                }\r
            </div>\r
           \r
        </div>\r
    </div>\r
    <!-- <video autoplay muted loop class="background">\r
        <source src="../../../assets/video/loginFormBackground.mp4">\r
    </video> -->\r
</div>`;var C=`.loginFormWrapper{height:100%;padding:24px;background:url("./media/background-AR3XDZKF.gif") no-repeat center center fixed;background-size:cover}@media screen and (max-width: 768px){.loginFormWrapper{padding:20px}}.loginFormWrapper .loginForm{background:#ffffffe6;width:100%;max-width:500px;height:100%;border-radius:12px;padding:24px;display:flex;flex-direction:column}.loginFormWrapper .loginForm .formWrapper{max-width:430px;width:100%;display:flex;flex-direction:column;justify-content:space-evenly;height:100%}.loginFormWrapper .loginForm .formWrapper .dont-have-an-account a{font-size:1.4rem;font-weight:500;text-align:left;color:#592de8;text-decoration:none}.loginFormWrapper .loginForm .formWrapper .dont-have-an-account p{font-family:Poppins;font-size:1.4rem;font-weight:400;text-align:center;color:#554864}.loginFormWrapper .loginForm .formWrapper .dont-have-an-account span{font-size:1.4rem;font-weight:500;text-align:left;color:#592de8!important;text-decoration:none;cursor:pointer}@media screen and (max-width: 768px){.loginFormWrapper .loginForm{margin-left:0;padding:20px;max-width:unset;border-radius:20px}}.loginFormWrapper .loginForm .title{font-size:2rem;font-weight:400;display:flex;align-items:center;margin:0 0 12px}@media screen and (max-width: 768px){.loginFormWrapper .loginForm .title{flex-direction:column;font-weight:600}}.loginFormWrapper .loginForm .title .formLogo{margin-left:4px}.loginFormWrapper .loginForm .form-group{margin-bottom:12px}.loginFormWrapper .loginForm .subText{font-size:55px;font-weight:500;margin:0 0 12px}@media screen and (max-width: 768px){.loginFormWrapper .loginForm .subText{font-size:4rem}}.loginFormWrapper .loginForm .control-label{font-size:1.6rem;font-weight:500;margin-bottom:12px;display:inline-block}.loginFormWrapper .loginForm .form-field{width:100%}.loginFormWrapper .loginForm .form-field .mdc-text-field{border-radius:10px!important}.loginFormWrapper .loginForm .loginBtn{width:100%;border-radius:10px;font-size:1.6rem;background:#442bc6;padding:24px;box-shadow:0 4px 19px #442bc6}.loginFormWrapper .loginForm .error-msg{font-size:1.6rem}.loginFormWrapper .loginForm .remember-me{display:flex;align-items:center;justify-content:space-between;font-size:1.4rem;font-weight:400;line-height:23.8px;text-align:left;color:#554864}.loginFormWrapper .loginForm .remember-me a{font-size:1.4rem;font-weight:500;line-height:23.8px;text-align:left;color:#592de8;text-decoration:none}mat-form-field.form-field{--mat-form-field-container-height: 40px;--mat-form-field-container-vertical-padding: 8px}.subText1{font-size:3.5rem;font-weight:500;margin:0 0 12px}@media screen and (max-width: 768px){.subText1{font-size:2.8rem}}.subText2{font-size:1.4rem;font-weight:400;line-height:23.8px;text-align:left;color:#554864}.otp-container{display:flex;justify-content:center;gap:10px}.otp_input_fields{text-align:center;font-size:2.2rem}.goBack{top:20px;left:20px;border-radius:4px;cursor:pointer;color:#673ab7;transition:all ease .4s}.goBack:hover{color:#fff;background:#673ab7}.control-label1{font-size:1.4rem;font-weight:500;line-height:23.8px;text-align:left;color:#2b2532}.do-not-have{margin-top:auto;text-align:center}@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape){.do-not-have{bottom:unset;margin-top:10px}}.back-to-login{text-align:center;margin:12px 0}
`;var I=class{constructor(t,e,o,a,l,A){this.authService=t,this.toasterService=e,this.actRoute=o,this.routerService=a,this.cdr=l,this.encryptionService=A,this.isPasswordVisible=!1,this.isConfirmPasswordVisible=!1,this.currentRoute="",this.sentOtp=!0,this.ResetOTP=!1,this.otpBox=new Array(6).fill(""),this.loginOTP=!1,this.validateForgPass=!1,this.remember_Me=!1,this.otpControlArray=[],this.conversationService=n(S),this.pendoService=n(_),this.commonService=n(E),this.currentRoute=this.actRoute?.snapshot?.routeConfig?.path}ngOnInit(){this.initForm()}initForm(){this.loginForm=new m({email:new s("",[r.required,c,d]),password:new s("",[r.required]),otp:new s("",[r.required])}),this.forgotPassForm=new m({email:new s("",[r.required,c]),otp:new s("",[r.required]),new_password:new s("",[r.required,P,r.minLength(12),r.maxLength(20),d]),c_new_assword:new s("",[r.required])},{validators:x("new_password","c_new_assword")}),this.otpForm=new m({otp0:new s("",[r.required]),otp1:new s("",[r.required]),otp2:new s("",[r.required]),otp3:new s("",[r.required]),otp4:new s("",[r.required]),otp5:new s("",[r.required])}),this.otpControlArray=Object.keys(this.otpForm.controls).map(t=>this.otpForm.controls[t])}login(){if(this.loginForm.get("email")?.valid&&this.loginForm.get("password")?.valid){let t={email:this.loginForm.get("email")?.value,password:this.loginForm.get("password")?.value,remember:this.remember_Me};this.authService.loginUser(t).subscribe({next:e=>{if(e.message==="Login successfully"&&e.status===200&&e)if(e&&e.status===200){localStorage.clear(),this.toasterService.showToaster({title:"Success",message:e?.message},"success-light");let o=this.encryptionService.encrypt(e.data.token);localStorage.setItem("token",o),localStorage.setItem("role",e.data.role),localStorage.setItem("roleId",e.data.role_id.toString());let a=this.encryptionService.encrypt(e.data);localStorage.setItem("userData",a),this.authService.userData$.update(l=>l=p({},e.data)),e?.data?.role_id===i.ROLE_A?this.routerService.navigateByUrl("/home/organisation/dashboard"):e?.data?.role_id===i.ROLE_O?this.routerService.navigateByUrl("/home/doctor/dashboard"):e?.data?.role_id===i.ROLE_D&&(localStorage.setItem("doctorId",e.data.id.toString()),this.routerService.navigateByUrl("/doctor/home"))}else this.toasterService.showToaster({title:"Error",message:e.message},"error-light");else e&&e?.status===401&&!e?.verified&&(this.loginOTP=!0,this.toasterService.showToaster({title:"Error",message:e?.message},"error-light"));this.pendoService.sendMetaData(e?.data)},error:e=>{this.toasterService.showToaster({title:"Error",message:e?.error?.message},"error-light")}})}else this.loginForm.markAllAsTouched(),this.loginForm.markAsDirty();this.loginForm.get("otp")?.clearValidators()}loginValidateOTP(){if(this.otpForm.valid){let t={email:this.loginForm.get("email").value,email_otp:this.otpControlArray.map(e=>e.value).join("")};this.authService.validateOtp(t).subscribe({next:e=>{if(e?.status===400&&this.toasterService.showToaster({title:"Error",message:e?.message},"error-light"),e?.status===200){this.toasterService.showToaster({title:"Success",message:e?.message},"success-light"),this.login();let o=this.encryptionService.encrypt(e.data.token);localStorage.setItem("token",o),localStorage.setItem("role",e.data.role),localStorage.setItem("roleId",e.data.role_id.toString());let a=this.encryptionService.encrypt(e.data);localStorage.setItem("userData",a),e?.data?.role_id===i.ROLE_A?this.routerService.navigateByUrl("/home/organisation/dashboard"):e?.data?.role_id===i.ROLE_O?this.routerService.navigateByUrl("/home/doctor/dashboard"):e?.data?.role_id===i.ROLE_D&&(localStorage.setItem("doctorId",e.data.id.toString()),this.routerService.navigateByUrl("/doctor/home")),this.toasterService.showToaster({title:"Success",message:"Logged in successfully"},"success-light")}else this.toasterService.showToaster({title:"Error",message:e?.message},"error-light")},error:e=>{this.toasterService.showToaster({title:"Error",message:e?.error?.message},"error-light")}})}}sendOtptoForgotpass(){if(this.forgotPassForm.get("otp")?.clearValidators(),this.forgotPassForm.get("email")?.invalid){this.forgotPassForm.markAllAsTouched(),this.forgotPassForm.markAsDirty();return}if(this.forgotPassForm.get("email")?.valid){let t={email:this.forgotPassForm.get("email")?.value};this.authService.forgotPass(t).subscribe({next:e=>{e&&e.status===200?(this.sentOtp=!1,this.validateForgPass=!0,this.ResetOTP=!1,this.forgotPassForm.get("email")?.disable(),this.toasterService.showToaster({title:"Success",message:e?.message},"success-light")):this.toasterService.showToaster({title:"Error",message:e.message},"error-light")},error:e=>{this.toasterService.showToaster({title:"Error",message:e.error.message},"error-light")}})}}editMail(){this.sentOtp=!0,this.validateForgPass=!1,this.ResetOTP=!1,this.forgotPassForm.get("email")?.enable(),this.loginForm.get("otp")?.reset(),this.forgotPassForm.get("otp")?.reset()}validateforgOTP(){if(this.forgotPassForm.get("otp")?.addValidators([r.required]),this.otpForm.invalid){this.forgotPassForm.markAllAsTouched(),this.forgotPassForm.markAsDirty();return}let t=this.otpBox.join("");if(this.otpForm.valid){let e={email:this.forgotPassForm.get("email")?.value,email_otp:this.otpControlArray.map(o=>o.value).join("")};this.authService.validateOtp(e).subscribe({next:o=>{o&&o.status===200&&(this.sentOtp=!1,this.validateForgPass=!1,this.ResetOTP=!0,this.toasterService.showToaster({title:"Success",message:o?.message},"success-light"))},error:o=>{this.toasterService.showToaster({title:"Error",message:o.error.message},"error-light")}})}}resetPass(){if(this.forgotPassForm.get("new_password")?.invalid&&this.forgotPassForm.get("c_new_assword")?.invalid){this.forgotPassForm.markAllAsTouched(),this.forgotPassForm.markAsDirty();return}if(this.forgotPassForm.get("new_password")?.valid){let t={email:this.forgotPassForm.get("email")?.value,password:this.forgotPassForm.get("new_password")?.value,password_confirmation:this.forgotPassForm.get("c_new_assword")?.value};this.authService.resetPass(t).subscribe({next:e=>{e&&e.status===200&&(this.routerService.navigate(["/login"]),this.toasterService.showToaster({title:"Success",message:e?.message},"success-light"))},error:e=>{this.toasterService.showToaster({title:"Error",message:e.error.message},"error-light")}})}}resendOtp(t){this.loginForm.get("otp")?.reset(),this.forgotPassForm.get("otp")?.reset();let e=t?this.loginForm.get("email").value:this.forgotPassForm.get("email").value,o={email:e};e&&this.authService.resendOtp(o).subscribe({next:a=>{a?.status===200&&this.toasterService.showToaster({title:"Success",message:a?.message},"success-light")},error:a=>{this.toasterService.showToaster({title:"Error",message:a?.error?.message},"error-light")}})}ngAfterViewChecked(){this.cdr.detectChanges()}rememberMe(t){this.remember_Me=t.checked}onKeyDown(t,e){if(t.key==="Backspace"&&!this.otpControlArray[e].value){let o=this.otpInputs.toArray()[e-1];o&&(this.otpControlArray[e-1].setValue(""),o.nativeElement.focus())}}onInput(t,e){let o=this.otpInputs.toArray()[e+1];o&&o.nativeElement.focus()}onPaste(t,e){t.preventDefault();let o=t.clipboardData?.getData("text");o&&o.length===this.otpControlArray.length&&(o.split("").forEach((a,l)=>{this.otpControlArray[l]&&this.otpControlArray[l].setValue(a)}),this.otpInputs.last.nativeElement.focus())}static{this.ctorParameters=()=>[{type:y},{type:k},{type:w},{type:v},{type:u},{type:b}]}static{this.propDecorators={otpInputs:[{type:f,args:["otpInput"]}]}}};I=g([h({selector:"app-login",standalone:!0,imports:[F,T],template:O,styles:[C]})],I);export{I as LoginComponent};
