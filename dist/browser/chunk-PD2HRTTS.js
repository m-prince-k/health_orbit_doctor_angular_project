import{a as S}from"./chunk-EYEZ5ZDZ.js";import{a as F,b as y,c as E,e as _,g as P}from"./chunk-KHRIAJVZ.js";import{b as l}from"./chunk-TOLZ7LVK.js";import{A as C,a as e,b as h,c as o,p as w,q as b,r as O,z as v}from"./chunk-E7UTDSF2.js";import{j as p}from"./chunk-RVX4XTUI.js";import{ha as i,ia as g,ja as u,l as d,vb as f}from"./chunk-OPMJ6RVE.js";import{a as c,b as m}from"./chunk-WWX6BADO.js";var x=`<div class="organisationWrapper">
    <div class="container">
        <div class="organisationForm">
            <h2 class="d-flex align-items-center justify-content-between">{{idEditForm?'Update':'Create'}} Organisation {{idEditForm?'Details':''}}
                <button class="btn" [mat-dialog-close]="true" (click)="closeModel(false)">
                    <mat-icon>close</mat-icon>
                </button>
            </h2>
            <form [formGroup]="createOrgainsationForm">
                <div class="patientCard">
                    <div class="row">
                        <div class="col-12 col-sm-12 col-md- 12 col-lg-12 my-2">
                            <div class="form-group">
                                <mat-label class="control-label">Organisation Name</mat-label>
                                <mat-form-field appearance="outline" class="form-field">
                                    <input matInput placeholder="Organisation name" formControlName="full_name"
                                        autocomplete="off" />
                                </mat-form-field>
                                @if(createOrgainsationForm.get('full_name')?.hasError('required') &&
                                createOrgainsationForm.get('full_name')?.touched){
                                <mat-error class="error-msg mt-2">Organisation Name is required</mat-error>
                                }
                            </div>
                        </div>
                        <div class="col-12 col-sm-12 col-md- 12 col-lg-12 my-2">
                            <div class="form-group">
                                <mat-label class="control-label">Email</mat-label>
                                <mat-form-field appearance="outline" class="form-field">
                                    <input matInput type="email" placeholder="Email" formControlName="email"
                                        autocomplete="off" />
                                </mat-form-field>
                                @if(createOrgainsationForm.get('email')?.hasError('required') &&
                                createOrgainsationForm.get('email')?.touched){
                                <mat-error class="error-msg mt-2">Email is required</mat-error>
                                }
                                @if(createOrgainsationForm.get('email')?.hasError('email') &&
                                createOrgainsationForm.get('email')?.touched){
                                <mat-error class="error-msg mt-2">Invalid Email</mat-error>
                                }

                            </div>
                        </div>
                        <div class="col-6 col-sm-6 col-md-6 col-lg-6 my-2">
                            <div class="form-group">
                                <mat-label class="control-label">Create Password</mat-label>
                                <mat-form-field appearance="outline" class="form-field">
                                    <input matInput type="password" placeholder="Password" formControlName="password"
                                        autocomplete="off" [type]="!isPasswordVisible ? 'password' : 'text'"/>
                                        <mat-icon matSuffix (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?
                                    'visibility':'visibility_off'}} </mat-icon>
                                </mat-form-field>
                                @if(createOrgainsationForm.get('password')?.hasError('required') &&
                                createOrgainsationForm.get('password')?.touched){
                                <mat-error class="error-msg">Confirm Password is required</mat-error>
                                }
                                @if(createOrgainsationForm.get('password')?.hasError('upp') ||
                                createOrgainsationForm.get('password')?.hasError('lowe') ||
                                createOrgainsationForm.get('password')?.hasError('numb') ||
                                createOrgainsationForm.get('password')?.hasError('speci') &&
                                createOrgainsationForm.get('password')?.touched){
                                <mat-error class="error-msg mt-2">Your password is weak</mat-error>
                                }
                                @if(createOrgainsationForm.get('password')?.hasError('minlength')){
                                <mat-error class="error-msg">Password should be greater than 12 characters!</mat-error>
                                }
                                @if(createOrgainsationForm.get('password')?.hasError('maxlength')){
                                <mat-error class="error-msg">Password can not exceed 20 characters</mat-error>
                                }
                                @if(createOrgainsationForm.get('password')?.hasError('space') &&
                                createOrgainsationForm.get('password')?.touched){
                                <mat-error class="error-msg">Space not allowed</mat-error>
                                }
                            </div>
                        </div>
                        <div class="col-6 col-sm-6 col-md-6 col-lg-6 my-2">
                            <div class="form-group">
                                <mat-label class="control-label">Confirm Password</mat-label>
                                <mat-form-field appearance="outline" class="form-field">
                                    <input matInput type="password" placeholder="Confirm password"
                                        formControlName="cPassword" autocomplete="off" [type]="!isConfirmPasswordVisible ? 'password' : 'text'"  />
                                        <mat-icon matSuffix (click)="isConfirmPasswordVisible = !isConfirmPasswordVisible">{{isConfirmPasswordVisible?
                        'visibility':'visibility_off'}} </mat-icon>
                                </mat-form-field>
                                @if(createOrgainsationForm.get('cPassword')?.hasError('required') &&
                                createOrgainsationForm.get('cPassword')?.touched){
                                <mat-error class="error-msg">Confirm Password is required</mat-error>
                                }
                                @if(createOrgainsationForm.get('cPassword')?.hasError('upp') ||
                                createOrgainsationForm.get('cPassword')?.hasError('lowe') ||
                                createOrgainsationForm.get('cPassword')?.hasError('numb') ||
                                createOrgainsationForm.get('cPassword')?.hasError('speci') &&
                                createOrgainsationForm.get('cPassword')?.touched){
                                <mat-error class="error-msg mt-2">Your password is weak</mat-error>
                                }
                                @if(createOrgainsationForm.get('cPassword')?.hasError('mustMatch') &&
                                createOrgainsationForm.get('cPassword')?.touched){
                                <mat-error class="error-msg">Password & Confirm Password must be same!</mat-error>
                                }
                            </div>
                        </div>
                    </div>
                    <div class="row my-2">
                        <div class="col-12 col-sm-12 col-md-6 col-lg-6">
                            <div class="form-group">
                                <mat-label class="control-label">Country</mat-label>
                                <mat-form-field appearance="outline" class="form-field">
                                    <mat-select formControlName="country" placeholder="Select country">
                                        @for (country of countryList; track $index) {
                                        <mat-option [value]="country?.name">{{country?.name}}</mat-option>
                                        }
                                    </mat-select>
                                </mat-form-field>
                                @if(createOrgainsationForm.get('country')?.hasError('required') &&
                                createOrgainsationForm.get('country')?.touched){
                                <mat-error class="error-msg mt-2">Country is required</mat-error>
                                }
                            </div>
                        </div>
                        <div class="col-12 col-sm-12 col-md-6 col-lg-6">
                            <div class="form-group">
                                <mat-label class="control-label">Phone Number</mat-label>
                                <mat-form-field appearance="outline" class="form-field">
                                    <input matInput placeholder="Phone number" formControlName="contact_no"
                                        autocomplete="off" />
                                </mat-form-field>
                                @if(createOrgainsationForm.get('contact_no')?.hasError('required') &&
                                createOrgainsationForm.get('contact_no')?.touched){
                                <mat-error class="error-msg mt-2">Phone Number is required</mat-error>
                                }
                                @if(createOrgainsationForm.get('contact_no')?.hasError('notNum') &&
                                createOrgainsationForm.get('contact_no')?.touched){
                                <mat-error class="error-msg mt-2">Only Numbers allowed</mat-error>
                                }
                                @if(createOrgainsationForm.get('contact_no')?.hasError('minlength') &&
                                createOrgainsationForm.get('contact_no')?.touched){
                                <mat-error class="error-msg mt-2">Minimum length should be 10 digits</mat-error>
                                }
                                @if(createOrgainsationForm.get('contact_no')?.hasError('maxlength') &&
                                createOrgainsationForm.get('contact_no')?.touched){
                                <mat-error class="error-msg mt-2">Maximum length should be 10 digits</mat-error>
                                }
                            </div>
                        </div>
                    
                    </div>
                    <div class="row my-2">
                        <div class="col-12 col-sm-12 col-md-12 col-lg-12">
                            <mat-label class="control-label">Address</mat-label>
                            <mat-form-field appearance="outline" class="form-field">
                                <textarea matInput placeholder=" Address" formControlName="address" rows="4"></textarea>
                            </mat-form-field>
                            @if(createOrgainsationForm.get('address')?.hasError('required') &&
                            createOrgainsationForm.get('address')?.touched){
                            <mat-error class="error-msg mt-2">Address is required</mat-error>
                            }
                        </div>
                    </div>
                </div>
            </form>

            @if(this.idEditForm){
            <button class="submit-btn btn" (click)=" updateOrganisation()">Update Details</button>
            }@else {
            <button class="submit-btn btn" (click)="createOrganisation()">Save</button>
            }
        </div>
    </div>
</div>`;var q=`.organisationWrapper{padding:24px;position:relative}.organisationWrapper .close-btn{position:absolute;background-color:#442bc6;z-index:99;right:0;border-radius:50%;display:flex;align-items:center;justify-content:center}.organisationWrapper .organisationForm{display:flex;justify-content:center;margin-top:20px;flex-direction:column}.organisationWrapper .organisationForm form{flex:0 0 50%}.organisationWrapper .patientCard{margin-bottom:12px}.organisationWrapper .form-field{width:100%}.organisationWrapper .control-label{font-size:16px;font-weight:500;margin-bottom:8px;display:inline-block}
`;var V=class{constructor(r){this.data=r,this.commonService=i(S),this.toasterService=i(C),this.modalService=i(O),this.idEditForm=!1,this.isPasswordVisible=!1,this.isConfirmPasswordVisible=!1,this.router=i(p),this.countryList=[{name:"United States of America",code:"+1"},{name:"United Arab Emirates",code:"+971"},{name:"United Kingdom",code:"+44"},{name:"India",code:"+91"},{name:"Singapore",code:"+65"},{name:"Indonesia",code:"+62"},{name:"European Union",code:""}],this.dialogRef=i(w,{optional:!0}),this.data&&this.data.isEdit&&(this.idEditForm=this.data.isEdit,this.orgId=this.data.organisationId)}ngOnInit(){this.initForm(),this.idEditForm&&(this.patchValue(),this.createOrgainsationForm.get("password")?.removeValidators([e.required]),this.createOrgainsationForm.get("cPassword")?.removeValidators([e.required]))}patchValue(){this.fetchDetailsForEdit()}fetchDetailsForEdit(){this.commonService.retrieveDoctorHistory({},this.orgId).subscribe({next:r=>{r&&(this.patchValueOnEdit={full_name:r?.data?.full_name,email:r?.data?.email,password:"",contact_no:r?.data?.contact_no,country:r?.data?.country_name,address:r?.data?.address,country_code:r?.data?.country_code},this.createOrgainsationForm.patchValue(this.patchValueOnEdit))},error:r=>{this.toasterService.success(r?.error?.message)}})}initForm(){this.createOrgainsationForm=new h({full_name:new o("",[e.required]),email:new o("",[e.required,F]),contact_no:new o("",[e.required,E,e.minLength(10),e.maxLength(10)]),country:new o("",[e.required]),address:new o("",[e.required]),password:new o("",[e.required,y,e.minLength(12),e.maxLength(20),_]),cPassword:new o("",[e.required])},{validators:P("password","cPassword")})}updateFormforAdmin(){this.createOrgainsationForm.get("password")?.removeValidators(e.required)}createOrganisation(){if(this.createOrgainsationForm.valid){let r=this.createOrgainsationForm.get("country")?.value,s=this.countryList.find(a=>a?.name===r)?.code,n=m(c({},this.createOrgainsationForm.value),{country_code:s,role_id:l.ROLE_O});this.commonService.createUser(n).subscribe({next:a=>{if(a){let t=a;t.status===200?(this.toasterService.success("Organisation created Successfully"),this.createOrgainsationForm.reset(),this.dialogRef?.close(!0)):this.toasterService.error("Error: "+(t.message||"Unknown error occurred"))}},error:a=>{this.toasterService.success(a?.error?.message)}})}else this.createOrgainsationForm.markAllAsTouched(),this.createOrgainsationForm.markAsDirty(),this.toasterService.error("Please fill out the form correctly before submitting.")}updateOrganisation(){if(this.createOrgainsationForm.valid){let r=this.createOrgainsationForm.get("country")?.value,s=this.countryList.find(a=>a?.name===r)?.code,n=m(c({},this.createOrgainsationForm.value),{country_code:s,role_id:l.ROLE_O});this.commonService.updateUser(n,this.orgId).subscribe({next:a=>{if(a){let t=a;t.status===200?(this.toasterService.success(t.message),this.createOrgainsationForm.reset(),this.dialogRef?.close(!0)):this.toasterService.error("Error: "+(t.message||"Unknown error occurred"))}},error:a=>{this.toasterService.success(a?.error?.message)}})}else this.createOrgainsationForm.markAllAsTouched(),this.createOrgainsationForm.markAsDirty(),this.toasterService.error("Please fill out the form correctly before submitting.")}closeModel(r){this.dialogRef?.close(r)}static{this.ctorParameters=()=>[{type:void 0,decorators:[{type:u},{type:g,args:[b]}]}]}};V=d([f({selector:"app-create-organisation",standalone:!0,imports:[v],template:x,styles:[q]})],V);export{V as a};
