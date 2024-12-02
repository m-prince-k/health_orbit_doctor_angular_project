import{a as x}from"./chunk-7COQE6TN.js";import{a as F,b as y,e as S,g as E}from"./chunk-KHRIAJVZ.js";import{b as D}from"./chunk-VFNXWVHD.js";import{A as C,a,b as f,c as s,p as g,q as b,r as v,z as w}from"./chunk-4VTRN7CA.js";import{j as p}from"./chunk-LNJG4CY6.js";import{ha as c,ia as d,ja as u,l as n,vb as h}from"./chunk-OPMJ6RVE.js";import{a as l,b as m}from"./chunk-WWX6BADO.js";var z=`<div class="doctorCreateWrapper">\r
    <div class="container">\r
\r
        <div class="doctorForm">\r
            <h2 class="d-flex align-items-center justify-content-between">{{idEditForm?'Update':'Create'}} Doctor\r
                {{idEditForm?'Details':''}}\r
                <button class="btn" [mat-dialog-close]="true" (click)="closeModel(false)">\r
                    <mat-icon>close</mat-icon>\r
                </button>\r
            </h2>\r
            <form [formGroup]="createDoctorForm">\r
                <div class="patientCard row">\r
                    <div class="form-group my-3 col-6">\r
                        <mat-label class="control-label">Username</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <input matInput placeholder="Doctor name" formControlName="fullName" />\r
                        </mat-form-field>\r
                        @if(createDoctorForm.get('fullName')?.hasError('required') &&\r
                        createDoctorForm.get('fullName')?.touched){\r
                        <mat-error class="error-msg">Doctor Name is required</mat-error>\r
                        }\r
                    </div>\r
                    <div class="form-group my-3 col-6">\r
                        <mat-label class="control-label">Email</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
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
                    <div class="form-group my-3 col-6">\r
                        <mat-label class="control-label">Create Password</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <input matInput placeholder="Password" formControlName="password"  [type]="!isPasswordVisible ? 'password' : 'text'"/>\r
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
                        <mat-error class="error-msg mt-2">Your password is weak</mat-error>\r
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
                    <div class="form-group my-3 col-6">\r
                        <mat-label class="control-label">Confirm Password</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <input matInput placeholder="Confirm password" formControlName="cPassword"  [type]="!isConfirmPasswordVisible ? 'password' : 'text'" />\r
                            <mat-icon matSuffix (click)="isConfirmPasswordVisible = !isConfirmPasswordVisible">{{isConfirmPasswordVisible?\r
                        'visibility':'visibility_off'}} </mat-icon>\r
                        </mat-form-field>\r
                        @if(createDoctorForm.get('cPassword')?.hasError('required') &&\r
                        createDoctorForm.get('cPassword')?.touched){\r
                        <mat-error class="error-msg">Confirm Password is required</mat-error>\r
                        }\r
                        @if(createDoctorForm.get('cPassword')?.hasError('mustMatch') &&\r
                        createDoctorForm.get('cPassword')?.touched){\r
                        <mat-error class="error-msg">Password & Confirm Password must be same!</mat-error>\r
                        }\r
                    </div>\r
                    <div class="form-group my-3 col-12">\r
                        <div class="form-group">\r
                            <mat-label class="control-label">Country</mat-label>\r
                            <mat-form-field appearance="outline" class="form-field">\r
                                <mat-select formControlName="country" placeholder="Select country">\r
                                    @for (country of countryList; track $index) {\r
                                    <mat-option [value]="country?.name">{{country?.name}}</mat-option>\r
                                    }\r
                                </mat-select>\r
                            </mat-form-field>\r
                            @if(createDoctorForm.get('country')?.hasError('required') &&\r
                            createDoctorForm.get('country')?.touched){\r
                            <mat-error class="error-msg mt-2">Country is required</mat-error>\r
                            }\r
                        </div>\r
                    </div>\r
                    <div class="form-group my-3 col-12">\r
                        <mat-label class="control-label">Specialization</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <mat-select formControlName="specialization" placeholder="Select specialization"\r
                            multiple="true">\r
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
                    @if(!this.isOrganisation){\r
                        <div class="form-group my-3 col-12">\r
                            <mat-label class="control-label">Organization</mat-label>\r
                            <mat-form-field appearance="outline" class="form-field">\r
                                <mat-select formControlName="organization" placeholder="Select organization">\r
                                    <mat-option [value]="" class="bg-light border rounded border-info">None</mat-option>\r
                                    @for (item of organizationData; track $index) {\r
                                    <mat-option [value]="item.id">{{item.name | titlecase}}</mat-option>\r
                                    }\r
                                </mat-select>\r
                            </mat-form-field>\r
                        </div>\r
                    }\r
                    <!-- <div class="form-group my-3 col-12">\r
                        <mat-label class="control-label">Features</mat-label>\r
\r
                        \r
                        @if(featuresListing && featuresListing.length){\r
                            <div class="row">\r
                                \r
                                @for (checkbox of featuresListing; track $index) {\r
                                    <div class="col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6">\r
                                            <mat-checkbox class="example-margin"  color="primary" [value]="checkbox.id" (change)="selectFeatures($event, $index)" [checked]="checkbox.checked === 1 ? true : false">{{checkbox.name}}{{checkbox.checked}}</mat-checkbox>\r
                                        </div>\r
            \r
                                        }\r
                                    </div>\r
                                }\r
                    </div> -->\r
                </div>\r
            </form>\r
            @if(this.idEditForm){\r
            <button class="submit-btn btn" (click)=" updateUser()">Update Details</button>\r
            }@else {\r
            <button class="submit-btn btn" (click)="createUser()">Save</button>\r
            }\r
        </div>\r
    </div>\r
</div>`;var _=`.doctorCreateWrapper{padding:24px}.doctorCreateWrapper .doctorForm{display:flex;justify-content:center;flex-direction:column;max-width:500px;margin:0 auto}.doctorCreateWrapper .doctorForm form{flex:0 0 50%}.doctorCreateWrapper .patientCard{margin-bottom:12px}.doctorCreateWrapper .form-field{width:100%}.doctorCreateWrapper .control-label{font-size:16px;font-weight:500;margin-bottom:8px;display:inline-block}.doctorCreateWrapper .submit-btn{border-radius:10px;font-size:16px;background:#442bc6;padding:16px;color:#fff;margin-top:14px}.doctorCreateWrapper .submit-btn:disabled{background-color:#838d99}.doctorCreateWrapper .submit-btn:hover{border:1px solid #442BC6;color:#442bc6}
`;var P=class{ngOnInit(){this.initForm(),this.retrieveSpecialization(),this.loadOrganization(this.pagination),this.idEditForm&&(this.patchValue(),this.createDoctorForm.get("password")?.removeValidators([a.required]),this.createDoctorForm.get("cPassword")?.removeValidators([a.required]))}constructor(e){this.data=e,this.doctorService=c(x),this.toasterService=c(C),this.modalService=c(v),this.authService=c(D),this.dialogRef=c(g,{optional:!0}),this.listingPayload={search_key:"",search_column:"",page:1,per_page:9999},this.pagination={search_key:"",search_column:"",page:1,role_id:1},this.specializationData=[],this.router=c(p),this.idEditForm=!1,this.isPasswordVisible=!1,this.isConfirmPasswordVisible=!1,this.organizationData=[],this.countryList=[{name:"United States of America",code:"+1"},{name:"United Arab Emirates",code:"+971"},{name:"United Kingdom",code:"+44"},{name:"India",code:"+91"},{name:"Singapore",code:"+65"},{name:"Indonesia",code:"+62"},{name:"European Union",code:""}],this.featuresListing=[],this.featuresAcces=[],this.checked=!0,this.isOrganisation=!1,this.data&&(this.idEditForm=this.data.isEdit,this.doctorId=this.data.doctorId,this.data.organisationId&&(this.isOrganisation=!0)),this.authService.loginRole==="Organization"&&(this.isOrganisation=!0)}patchValue(){this.fetchDetailsForEdit()}loadFeaturesList(){let e={search_key:"",page:1,per_page:10,role_id:2};this.doctorService.getFeatures(e).subscribe({next:r=>{if(r){let o=r?.data;o.length?(this.featuresListing=o.map(t=>m(l({},t),{checked:1})),this.featuresAcces=o.map(t=>({feature_id:t.id,enable:1}))):this.featuresListing=[]}}})}fetchDetailsForEdit(){this.doctorService.retrieveDoctorHistory(this.listingPayload,this.doctorId).subscribe({next:e=>{e&&(this.patchValueOnEdit={fullName:e?.data?.full_name,email:e?.data?.email,password:"",country:e?.data?.country_name,specialization:e?.data?.specialities?.map(r=>r.specialization_id),organization:e?.data?.organization_id},this.patchValueOnEdit.organization||(this.isOrganisation=!0),this.createDoctorForm.patchValue(this.patchValueOnEdit))},error:e=>{this.toasterService.showToaster({title:"Error",message:e?.error?.message},"error-light")}})}initForm(){this.createDoctorForm=new f({fullName:new s("",[a.required]),email:new s("",[a.required,F]),password:new s("",[a.required,y,a.minLength(12),a.maxLength(20),S]),specialization:new s("",[a.required]),organization:new s("",[]),country:new s("",[a.required]),cPassword:new s("",[a.required])},{validators:E("password","cPassword")})}retrieveSpecialization(){this.doctorService.retrieveSpecialization(this.listingPayload).subscribe({next:e=>{e?this.specializationData=e.data?.sort((r,o)=>{let t=r.name.toUpperCase(),i=o.name.toUpperCase();return t<i?-1:t>i?1:0}):this.toasterService.showToaster({title:"Error",message:"Failed to retrieve specialization data."},"error-light")},error:e=>{this.toasterService.showToaster({title:"Error",message:e?.error?.message},"error-light")}})}createUser(){if(this.createDoctorForm.valid){let e=this.createDoctorForm.get("password")?.value,r=this.createDoctorForm.get("cPassword")?.value;if(e===r){let o={full_name:this.createDoctorForm.get("fullName")?.value,email:this.createDoctorForm.get("email")?.value,password:this.createDoctorForm.get("password")?.value,role_id:2,specialization:this.createDoctorForm.get("specialization")?.value.join(),organization_id:this.createDoctorForm.get("organization")?.value?this.createDoctorForm.get("organization")?.value:this.data.organisationId,country:this.createDoctorForm.get("country")?.value,feature_access:JSON.stringify(this.featuresAcces)};this.doctorService.createUser(o).subscribe({next:t=>{let i=t;i&&i.status===200&&(this.toasterService.showToaster({title:"Success",message:"Doctor created Successfully"},"success-light"),this.createDoctorForm.reset(),this.dialogRef?.close(!0))},error:t=>{this.toasterService.showToaster({title:"Error",message:t?.error?.message},"error-light")}})}}else this.createDoctorForm.markAllAsTouched(),this.createDoctorForm.markAsDirty()}updateUser(){if(this.createDoctorForm.valid){let e=this.createDoctorForm.get("password")?.value,r=this.createDoctorForm.get("cPassword")?.value;if(e===r){let o={full_name:this.createDoctorForm.get("fullName")?.value,email:this.createDoctorForm.get("email")?.value,password:this.createDoctorForm.get("password")?.value,role_id:2,specialization:this.createDoctorForm.get("specialization")?.value.join(),organization_id:this.createDoctorForm.get("organization")?.value?this.createDoctorForm.get("organization")?.value:this.data.organisationId,country:this.createDoctorForm.get("country")?.value,feature_access:JSON.stringify(this.featuresAcces)};this.doctorService.updateUser(o,this.doctorId).subscribe({next:t=>{let i=t;i&&i.status===200?(this.toasterService.showToaster({title:"Success",message:i.message},"success-light"),this.createDoctorForm.reset(),this.dialogRef?.close(!0)):this.toasterService.showToaster({title:"Error",message:`Error: ${i?.message||"Unknown error occurred"}`},"error-light")},error:t=>{this.toasterService.showToaster({title:"Error",message:t?.error?.message},"error-light")}})}else this.toasterService.showToaster({title:"Error",message:"Password and confirm password doesn't match"},"error-light")}else this.createDoctorForm.markAllAsTouched(),this.createDoctorForm.markAsDirty(),this.toasterService.showToaster({title:"Error",message:"Please fill out the form correctly before submitting."},"error-light")}selectFeatures(e,r){this.featuresAcces[r].enable=e.checked?1:0}closeModel(e){this.dialogRef?.close(e)}loadOrganization(e){this.doctorService.retrieveDoctorHistory(e).subscribe({next:r=>{r&&(this.organizationData=r?.data.map(o=>({id:o?.id,name:o?.full_name})))}})}static{this.ctorParameters=()=>[{type:void 0,decorators:[{type:u},{type:d,args:[b]}]}]}};P=n([h({selector:"app-create-doctor",standalone:!0,imports:[w],template:z,styles:[_]})],P);export{P as a};
