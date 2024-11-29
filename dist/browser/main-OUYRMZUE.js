import{a as se}from"./chunk-FUVYBPC5.js";import{a as pe,b as de}from"./chunk-BFKWC4GV.js";import{a as h}from"./chunk-KG2BZIJT.js";import"./chunk-C6AMV2V7.js";import"./chunk-TOLZ7LVK.js";import{b as g}from"./chunk-TPGEVIAX.js";import{a as m,b as E}from"./chunk-GJSJ32TK.js";import{B as me,d as u,g as ie,h as le,i as ne,j as p,z as d}from"./chunk-E7UTDSF2.js";import"./chunk-5NLL5WLP.js";import{b as K,c as Q,e as q,f as ee,i as te,j as _,k as oe,l as ae,n as re}from"./chunk-RVX4XTUI.js";import{d as X}from"./chunk-7IWRDXS4.js";import{$b as W,Ab as V,D as F,Ha as z,L as P,Rb as H,Ya as B,Z as O,_a as y,bb as G,bc as Z,cc as J,ea as M,ha as l,ia as U,ja as j,kc as x,l as n,na as f,o as R,pa as T,ta as Y,va as b,vb as s,za as v,zb as $}from"./chunk-OPMJ6RVE.js";import"./chunk-WWX6BADO.js";var C=(r,e)=>{let t=l(_);return l(m).getDecryptedData("token")?!0:(t.navigateByUrl("/login"),!1)};var ce=`<div class="homeLayout">
    <div class="header">
        <app-header></app-header>
    </div>
    <div class="container-fluid profile mt-3 d-flex gap-4">
        <div class="profile-detail box-sadow-ui">
            <div class="profile-image">
                <label for="uploader"><mat-icon>border_color</mat-icon></label>
                <input type='file' (change)="onSelectFile($event)" multiple hidden id="uploader"
                    accept="image/jpeg, image/png, image/jpg">
                <img [src]="profileUrls ? profileUrls:userData?.profile_file?userData?.profile_file:'assets/image/profile/profile.jpg'"
                    alt="profile" />
            </div>
            <div class="profile-name text-center">
                <h4 class="mb-0 mt-2"><strong>{{userData?.full_name}}</strong></h4>
                <h6 class="mt-2"><strong>{{userData?.email}}</strong></h6>
            </div>
        </div>
        <div class="box-sadow-ui">
            <div class="d-flex justify-content-between edit-profile"><h4>Basic Information</h4><mat-icon matTooltip="Edit" matTooltipPosition="above">edit</mat-icon></div>
            <form [formGroup]="BasicInformation">
                <div class="d-flex align-items-center flex-wrap justify-content-around">
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Name</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="full_name">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Address</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="address">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">City</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="city">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">State</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="state">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Country</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="country">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Zipcode</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="zipcode">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Date of Birth</mat-label>
                        <mat-form-field appearance="outline" class="form-field date-picker">
                            <input matInput class="custom-input-height" [matDatepicker]="dobPicker"
                                formControlName="birth_date">
                            <mat-hint>MM/DD/YYYY</mat-hint>
                            <mat-datepicker-toggle matIconSuffix [for]="dobPicker"></mat-datepicker-toggle>
                            <mat-datepicker #dobPicker></mat-datepicker>
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Gender</mat-label>
                        <div>
                            <mat-radio-group class="d-flex" formControlName="gender">
                                <mat-radio-button color="primary" value="male">Male</mat-radio-button>
                                <mat-radio-button color="primary" value="female">Female</mat-radio-button>
                                <mat-radio-button color="primary" value="other">Other</mat-radio-button>
                            </mat-radio-group>
                        </div>
                    </div>
                </div>
            </form>
        </div>
        <div class="box-sadow-ui" style="width: 40%;">
            <div class="d-flex justify-content-between edit-profile"><h4>Account Data</h4><mat-icon matTooltip="Edit">edit</mat-icon></div>
            <form [formGroup]="AccountData">
                <div class="d-flex align-items-center flex-wrap justify-content-around">
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Email</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="email">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Phone number</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="phone_number">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Language</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input type="text" placeholder="" matInput [matAutocomplete]="auto"
                                formControlName="language">
                            <mat-autocomplete autoActiveFirstOption #auto="matAutocomplete">
                                @for (language of userLanguage; track language) {
                                <mat-option [value]="language">{{language}}</mat-option>
                                }
                            </mat-autocomplete>
                        </mat-form-field>
                    </div>
                </div>
            </form>
        </div>
    </div>
</div>`;var fe=`.profile .profile-detail{width:40%}.profile .profile-detail .profile-image{width:8.75rem;height:8.75rem;margin:auto;position:relative}.profile .profile-detail .profile-image img{width:100%;height:100%;border-radius:50%}.profile .profile-detail .profile-image label{position:absolute;top:0;right:0;cursor:pointer;background:transparent;align-items:center;justify-content:center;border-radius:50%;width:100%;border:2px solid #fff;height:100%;display:flex;transition:all ease 1s}.profile .profile-detail .profile-image label mat-icon{font-size:24px;color:#ffc2c2;display:none}.profile .profile-detail .profile-image label:hover{background:#00000040}.profile .profile-detail .profile-image label:hover mat-icon{display:block}.box-sadow-ui{background:#fff;transition:.5s;border:0;border-radius:.55rem;width:100%;box-shadow:0 1px 2px #00000057;padding:16px;height:fit-content}.box-sadow-ui:hover .edit-profile mat-icon{display:block}mat-form-field.form-field{--mat-form-field-container-height: 40px;--mat-form-field-container-vertical-padding: 8px;max-width:200px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper{height:40px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base{--mdc-icon-button-state-layer-size: 40px !important;padding:0!important}.edit-profile mat-icon{display:none;font-size:18px;width:18px;height:18px;cursor:pointer}
`;var D=class{constructor(e,t){this.encryptionService=e,this.fb=t,this.profileUrls="",this.userLanguage=["English","Hindi"],this.userData=this.encryptionService.getDecryptedData("userData")}ngOnInit(){this.inicialiseForm(),this.pattchForm()}onSelectFile(e){let t=e?.target?.files;if(t&&t[0]){let o=t?.length;for(let a=0;a<o;a++){let i=new FileReader;i.onload=c=>{this.profileUrls=c?.target?.result},i.readAsDataURL(e.target.files[a])}}}inicialiseForm(){this.BasicInformation=this.fb.group({full_name:[""],gender:[""],birth_date:[""],address:[""],city:[""],state:[""],country:[""],zipcode:[""]}),this.AccountData=this.fb.group({email:[""],phone_number:[""],language:[""]})}pattchForm(){this.BasicInformation.patchValue({full_name:this.userData?.full_name,gender:this.userData?.gender,birth_date:this.userData?.date_of_birth,address:this.userData?.address,city:this.userData?.city,state:this.userData?.state,country:this.userData?.country,zipcode:this.userData?.zipcode}),this.AccountData.patchValue({email:this.userData?.email,phone_number:this.userData?.phone_number,language:this.userData?.language})}static{this.ctorParameters=()=>[{type:m},{type:u}]}};D=n([s({selector:"app-admin-profile",standalone:!0,imports:[d,h],template:ce,providers:[p()],changeDetection:f.OnPush,styles:[fe]})],D);var ue=`<div class="homeLayout">
    <div class="header">
        <app-header></app-header>
    </div>
    <div class="container-fluid profile mt-3 d-flex gap-4">
        <div class="profile-detail box-sadow-ui">
            <div class="profile-image">
                <label for="uploader"><mat-icon>border_color</mat-icon></label>
                <input type='file' (change)="onSelectFile($event)" multiple hidden id="uploader"
                    accept="image/jpeg, image/png, image/jpg">
                <img [src]="profileUrls ? profileUrls:userData?.profile_file?userData?.profile_file:'assets/image/profile/profile.jpg'"
                    alt="profile" />
            </div>
            <div class="profile-name text-center">
                <h4 class="mb-0 mt-2"><strong>{{userData?.full_name}}</strong></h4>
                <h6 class="mt-2"><strong>{{userData?.email}}</strong></h6>
            </div>
        </div>
        <div class="box-sadow-ui">
            <div class="d-flex justify-content-between edit-profile"><h4>Basic Information</h4><mat-icon matTooltip="Edit" matTooltipPosition="above">edit</mat-icon></div>
            <form [formGroup]="BasicInformation">
                <div class="d-flex align-items-center flex-wrap justify-content-around">
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Name</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="full_name">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Address</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="address">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">City</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="city">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">State</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="state">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Country</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="country">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Zipcode</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="zipcode">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Date of Birth</mat-label>
                        <mat-form-field appearance="outline" class="form-field date-picker">
                            <input matInput class="custom-input-height" [matDatepicker]="dobPicker"
                                formControlName="birth_date">
                            <mat-hint>MM/DD/YYYY</mat-hint>
                            <mat-datepicker-toggle matIconSuffix [for]="dobPicker"></mat-datepicker-toggle>
                            <mat-datepicker #dobPicker></mat-datepicker>
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Gender</mat-label>
                        <div>
                            <mat-radio-group class="d-flex" formControlName="gender">
                                <mat-radio-button color="primary" value="male">Male</mat-radio-button>
                                <mat-radio-button color="primary" value="female">Female</mat-radio-button>
                                <mat-radio-button color="primary" value="other">Other</mat-radio-button>
                            </mat-radio-group>
                        </div>
                    </div>
                </div>
            </form>
        </div>
        <div class="box-sadow-ui" style="width: 40%;">
            <div class="d-flex justify-content-between edit-profile"><h4>Account Data</h4><mat-icon matTooltip="Edit">edit</mat-icon></div>
            <form [formGroup]="AccountData">
                <div class="d-flex align-items-center flex-wrap justify-content-around">
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Email</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="email">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Phone number</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="phone_number">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Language</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input type="text" placeholder="" matInput [matAutocomplete]="auto"
                                formControlName="language">
                            <mat-autocomplete autoActiveFirstOption #auto="matAutocomplete">
                                @for (language of userLanguage; track language) {
                                <mat-option [value]="language">{{language}}</mat-option>
                                }
                            </mat-autocomplete>
                        </mat-form-field>
                    </div>
                </div>
            </form>
        </div>
    </div>
</div>`;var he=`.profile .profile-detail{width:40%}.profile .profile-detail .profile-image{width:8.75rem;height:8.75rem;margin:auto;position:relative}.profile .profile-detail .profile-image img{width:100%;height:100%;border-radius:50%}.profile .profile-detail .profile-image label{position:absolute;top:0;right:0;cursor:pointer;background:transparent;align-items:center;justify-content:center;border-radius:50%;width:100%;border:2px solid #fff;height:100%;display:flex;transition:all ease 1s}.profile .profile-detail .profile-image label mat-icon{font-size:24px;color:#ffc2c2;display:none}.profile .profile-detail .profile-image label:hover{background:#00000040}.profile .profile-detail .profile-image label:hover mat-icon{display:block}.box-sadow-ui{background:#fff;transition:.5s;border:0;border-radius:.55rem;width:100%;box-shadow:0 1px 2px #00000057;padding:16px;height:fit-content}.box-sadow-ui:hover .edit-profile mat-icon{display:block}mat-form-field.form-field{--mat-form-field-container-height: 40px;--mat-form-field-container-vertical-padding: 8px;max-width:200px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper{height:40px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base{--mdc-icon-button-state-layer-size: 40px !important;padding:0!important}.edit-profile mat-icon{display:none;font-size:18px;width:18px;height:18px;cursor:pointer}
`;var w=class{constructor(e,t){this.encryptionService=e,this.fb=t,this.profileUrls="",this.userLanguage=["English","Hindi"],this.userData=this.encryptionService.getDecryptedData("userData")}ngOnInit(){this.inicialiseForm(),this.pattchForm()}onSelectFile(e){let t=e?.target?.files;if(t&&t[0]){let o=t?.length;for(let a=0;a<o;a++){let i=new FileReader;i.onload=c=>{this.profileUrls=c?.target?.result},i.readAsDataURL(e.target.files[a])}}}inicialiseForm(){this.BasicInformation=this.fb.group({full_name:[""],gender:[""],birth_date:[""],address:[""],city:[""],state:[""],country:[""],zipcode:[""]}),this.AccountData=this.fb.group({email:[""],phone_number:[""],language:[""]})}pattchForm(){this.BasicInformation.patchValue({full_name:this.userData?.full_name,gender:this.userData?.gender,birth_date:this.userData?.date_of_birth,address:this.userData?.address,city:this.userData?.city,state:this.userData?.state,country:this.userData?.country,zipcode:this.userData?.zipcode}),this.AccountData.patchValue({email:this.userData?.email,phone_number:this.userData?.phone_number,language:this.userData?.language})}static{this.ctorParameters=()=>[{type:m},{type:u}]}};w=n([s({selector:"app-org-profile",standalone:!0,imports:[d,h],template:ue,providers:[p()],changeDetection:f.OnPush,styles:[he]})],w);var ge=`<div class="homeLayout">
    <div class="header">
        <app-header></app-header>
    </div>
    <div class="container-fluid profile mt-3 d-flex gap-4">
        <div class="profile-detail box-sadow-ui">
            <div class="profile-image">
                <label for="uploader"><mat-icon>border_color</mat-icon></label>
                <input type='file' (change)="onSelectFile($event)" multiple hidden id="uploader"
                    accept="image/jpeg, image/png, image/jpg">
                <img [src]="profileUrls ? profileUrls:userData?.profile_file?userData?.profile_file:'assets/image/profile/profile.jpg'"
                    alt="profile" />
            </div>
            <div class="profile-name text-center">
                <h4 class="mb-0 mt-2"><strong>{{userData?.full_name}}</strong></h4>
                <h6 class="mt-2"><strong>{{userData?.email}}</strong></h6>
            </div>
        </div>
        <div class="box-sadow-ui">
            <div class="d-flex justify-content-between edit-profile"><h4>Basic Information</h4><mat-icon matTooltip="Edit" matTooltipPosition="above">edit</mat-icon></div>
            <form [formGroup]="BasicInformation">
                <div class="d-flex align-items-center flex-wrap justify-content-around">
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Name</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="full_name">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Address</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="address">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">City</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="city">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">State</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="state">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Country</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="country">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Zipcode</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="zipcode">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Date of Birth</mat-label>
                        <mat-form-field appearance="outline" class="form-field date-picker">
                            <input matInput class="custom-input-height" [matDatepicker]="dobPicker"
                                formControlName="birth_date">
                            <mat-hint>MM/DD/YYYY</mat-hint>
                            <mat-datepicker-toggle matIconSuffix [for]="dobPicker"></mat-datepicker-toggle>
                            <mat-datepicker #dobPicker></mat-datepicker>
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Gender</mat-label>
                        <div>
                            <mat-radio-group class="d-flex" formControlName="gender">
                                <mat-radio-button color="primary" value="male">Male</mat-radio-button>
                                <mat-radio-button color="primary" value="female">Female</mat-radio-button>
                                <mat-radio-button color="primary" value="other">Other</mat-radio-button>
                            </mat-radio-group>
                        </div>
                    </div>
                </div>
            </form>
        </div>
        <div class="box-sadow-ui" style="width: 40%;">
            <div class="d-flex justify-content-between edit-profile"><h4>Account Data</h4><mat-icon matTooltip="Edit">edit</mat-icon></div>
            <form [formGroup]="AccountData">
                <div class="d-flex align-items-center flex-wrap justify-content-around">
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Email</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="email">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Phone number</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="" class="input-control" formControlName="phone_number">
                        </mat-form-field>
                    </div>
                    <div class="form-group my-2 d-flex flex-column">
                        <mat-label class="control-label">Language</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input type="text" placeholder="" matInput [matAutocomplete]="auto"
                                formControlName="language">
                            <mat-autocomplete autoActiveFirstOption #auto="matAutocomplete">
                                @for (language of userLanguage; track language) {
                                <mat-option [value]="language">{{language}}</mat-option>
                                }
                            </mat-autocomplete>
                        </mat-form-field>
                    </div>
                </div>
            </form>
        </div>
    </div>
</div>`;var be=`.profile .profile-detail{width:40%}.profile .profile-detail .profile-image{width:8.75rem;height:8.75rem;margin:auto;position:relative}.profile .profile-detail .profile-image img{width:100%;height:100%;border-radius:50%}.profile .profile-detail .profile-image label{position:absolute;top:0;right:0;cursor:pointer;background:transparent;align-items:center;justify-content:center;border-radius:50%;width:100%;border:2px solid #fff;height:100%;display:flex;transition:all ease 1s}.profile .profile-detail .profile-image label mat-icon{font-size:24px;color:#ffc2c2;display:none}.profile .profile-detail .profile-image label:hover{background:#00000040}.profile .profile-detail .profile-image label:hover mat-icon{display:block}.box-sadow-ui{background:#fff;transition:.5s;border:0;border-radius:.55rem;width:100%;box-shadow:0 1px 2px #00000057;padding:16px;height:fit-content}.box-sadow-ui:hover .edit-profile mat-icon{display:block}mat-form-field.form-field{--mat-form-field-container-height: 40px;--mat-form-field-container-vertical-padding: 8px;max-width:200px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper{height:40px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base{--mdc-icon-button-state-layer-size: 40px !important;padding:0!important}.edit-profile mat-icon{display:none;font-size:18px;width:18px;height:18px;cursor:pointer}
`;var I=class{constructor(e,t){this.encryptionService=e,this.fb=t,this.profileUrls="",this.userLanguage=["English","Hindi"],this.userData=this.encryptionService.getDecryptedData("userData")}ngOnInit(){this.inicialiseForm(),this.pattchForm()}onSelectFile(e){let t=e?.target?.files;if(t&&t[0]){let o=t?.length;for(let a=0;a<o;a++){let i=new FileReader;i.onload=c=>{this.profileUrls=c?.target?.result},i.readAsDataURL(e.target.files[a])}}}inicialiseForm(){this.BasicInformation=this.fb.group({full_name:[""],gender:[""],birth_date:[""],address:[""],city:[""],state:[""],country:[""],zipcode:[""]}),this.AccountData=this.fb.group({email:[""],phone_number:[""],language:[""]})}pattchForm(){this.BasicInformation.patchValue({full_name:this.userData?.full_name,gender:this.userData?.gender,birth_date:this.userData?.date_of_birth,address:this.userData?.address,city:this.userData?.city,state:this.userData?.state,country:this.userData?.country,zipcode:this.userData?.zipcode}),this.AccountData.patchValue({email:this.userData?.email,phone_number:this.userData?.phone_number,language:this.userData?.language})}static{this.ctorParameters=()=>[{type:m},{type:u}]}};I=n([s({selector:"app-doctor-profile",standalone:!0,imports:[d,h],template:ge,providers:[p()],changeDetection:f.OnPush,styles:[be]})],I);var ve=[{path:"",redirectTo:"/login",pathMatch:"full"},{path:"login",loadComponent:()=>import("./login.component-GZ3CCYZQ.js").then(r=>r.LoginComponent),title:"login"},{path:"forgot-password",loadComponent:()=>import("./login.component-GZ3CCYZQ.js").then(r=>r.LoginComponent),title:"Reset Password"},{path:"register",redirectTo:"register-doctor",title:"Register"},{path:"register-doctor",loadComponent:()=>import("./signup.component-VXXHX674.js").then(r=>r.SignupComponent),title:"Doctor registration"},{path:"register-organization",loadComponent:()=>import("./signup.component-VXXHX674.js").then(r=>r.SignupComponent),title:"Organization registration"},{path:"home",loadChildren:()=>import("./home.routes-Y23OQPVI.js").then(r=>r.routes),title:"home",canActivate:[C]},{path:"doctor",loadChildren:()=>import("./doctor.module.route-EVW44UJT.js").then(r=>r.DoctorRoutes),title:"doctor",canActivate:[se,C]},{path:"profile",loadChildren:()=>import("./home.routes-Y23OQPVI.js").then(r=>[{path:"",redirectTo:"admin",pathMatch:"full"},{path:"admin",component:D,title:"Admin"},{path:"organization",component:w,title:"organization"},{path:"doctor",component:I,title:"Doctor"}]),title:"Profile",canActivate:[C]}];var Pe="@",S=class r{constructor(e,t,o,a,i){this.doc=e,this.delegate=t,this.zone=o,this.animationType=a,this.moduleImpl=i,this._rendererFactoryPromise=null,this.scheduler=l(B,{optional:!0}),this.loadingSchedulerFn=l(Oe,{optional:!0})}ngOnDestroy(){this._engine?.flush()}loadImpl(){let e=()=>this.moduleImpl??import("./browser-LPT7XVQ3.js").then(o=>o),t;return this.loadingSchedulerFn?t=this.loadingSchedulerFn(e):t=e(),t.catch(o=>{throw new O(5300,!1)}).then(({\u0275createEngine:o,\u0275AnimationRendererFactory:a})=>{this._engine=o(this.animationType,this.doc);let i=new a(this.delegate,this._engine,this.zone);return this.delegate=i,i})}createRenderer(e,t){let o=this.delegate.createRenderer(e,t);if(o.\u0275type===0)return o;typeof o.throwOnSyntheticProps=="boolean"&&(o.throwOnSyntheticProps=!1);let a=new L(o);return t?.data?.animation&&!this._rendererFactoryPromise&&(this._rendererFactoryPromise=this.loadImpl()),this._rendererFactoryPromise?.then(i=>{let c=i.createRenderer(e,t);a.use(c),this.scheduler?.notify(10)}).catch(i=>{a.use(o)}),a}begin(){this.delegate.begin?.()}end(){this.delegate.end?.()}whenRenderingDone(){return this.delegate.whenRenderingDone?.()??Promise.resolve()}static{this.\u0275fac=Z({minVersion:"12.0.0",version:"18.2.5",ngImport:x,type:r,deps:"invalid",target:Y.Injectable})}static{this.\u0275prov=J({minVersion:"12.0.0",version:"18.2.5",ngImport:x,type:r})}};W({minVersion:"12.0.0",version:"18.2.5",ngImport:x,type:S,decorators:[{type:b}],ctorParameters:()=>[{type:Document},{type:y},{type:v},{type:void 0},{type:Promise}]});var L=class{constructor(e){this.delegate=e,this.replay=[],this.\u0275type=1}use(e){if(this.delegate=e,this.replay!==null){for(let t of this.replay)t(e);this.replay=null}}get data(){return this.delegate.data}destroy(){this.replay=null,this.delegate.destroy()}createElement(e,t){return this.delegate.createElement(e,t)}createComment(e){return this.delegate.createComment(e)}createText(e){return this.delegate.createText(e)}get destroyNode(){return this.delegate.destroyNode}appendChild(e,t){this.delegate.appendChild(e,t)}insertBefore(e,t,o,a){this.delegate.insertBefore(e,t,o,a)}removeChild(e,t,o){this.delegate.removeChild(e,t,o)}selectRootElement(e,t){return this.delegate.selectRootElement(e,t)}parentNode(e){return this.delegate.parentNode(e)}nextSibling(e){return this.delegate.nextSibling(e)}setAttribute(e,t,o,a){this.delegate.setAttribute(e,t,o,a)}removeAttribute(e,t,o){this.delegate.removeAttribute(e,t,o)}addClass(e,t){this.delegate.addClass(e,t)}removeClass(e,t){this.delegate.removeClass(e,t)}setStyle(e,t,o,a){this.delegate.setStyle(e,t,o,a)}removeStyle(e,t,o){this.delegate.removeStyle(e,t,o)}setProperty(e,t,o){this.shouldReplay(t)&&this.replay.push(a=>a.setProperty(e,t,o)),this.delegate.setProperty(e,t,o)}setValue(e,t){this.delegate.setValue(e,t)}listen(e,t,o){return this.shouldReplay(t)&&this.replay.push(a=>a.listen(e,t,o)),this.delegate.listen(e,t,o)}shouldReplay(e){return this.replay!==null&&e.startsWith(Pe)}},Oe=new M("");function ye(r="animations"){return G("NgAsyncAnimations"),T([{provide:y,useFactory:(e,t,o)=>new S(e,t,o,r),deps:[X,q,v]},{provide:z,useValue:r==="noop"?"NoopAnimations":"BrowserAnimations"}])}var xe=(r,e)=>{let t=l(g);return["get-language","optimize-transcript","generate-codes","fetch-patient-session","get-prompt-data","fetch-patient","generate-transcript","generate-summary","process-highlight"].some(a=>r.url.includes(a))||t.showLoader(),e(r).pipe(P(()=>t.hideLoader()))},_e=(r,e)=>{let t=l(E).getAuthToken;if(t){let o;return r.url!=="https://translation.googleapis.com/language/translate/v2"?(o=r.clone({headers:r.headers.append("Authorization",`Bearer ${t}`)}),e(o)):e(r)}else return e(r)},Ce=(r,e)=>{let t=l(E),o=l(_);return e(r).pipe(F(a=>(a.status===401&&(t.logoutUser(),t.clearLocalStorage(),o.navigate(["/login"])),R(()=>a))))};var A=class extends ne{constructor(e){super(e)}format(e,t){let o=e.getFullYear(),a=("00"+(e.getMonth()+1)).slice(-2),i=("00"+e.getDate()).slice(-2);return`${o}/${a}/${i}`;switch(this.locale){case"en-US":return`${a}/${i}/${o}`;case"en-GB":return`${i}/${a}/${o}`;case"jp-JP":default:return`${o}/${a}/${i}`}}static{this.ctorParameters=()=>[{type:String,decorators:[{type:j},{type:U,args:[ie]}]}]}};A=n([b()],A);var De={providers:[oe(ve,ae({onSameUrlNavigation:"reload"})),ye("animations"),K(Q([xe,_e,Ce])),me({timeOut:2e3}),p(),{provide:le,useClass:A}]};var we=`\r
<div class="container-fluid h-100">\r
    <router-outlet></router-outlet>\r
    <app-loader></app-loader>\r
    <!-- cookie modal  -->\r
    \r
    @if(isShowCookies){\r
        <ng-container>\r
            <app-cookie (closeCookiesModal)="closeCookies($event)"></app-cookie>\r
        </ng-container>\r
    }\r
</div>\r
\r
`;var Ie="";var Se=`
@if(isShowLoader){
    <div class="loaderWrapper">
        <div class="loader"></div>
        <!-- @if(loaderService.loaderMessage()){
            <h2>{{loaderService.loaderMessage()}}</h2>
        } -->
    </div>
}`;var Ae=`.loaderWrapper{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;background-color:#000000b3;z-index:9999}.loaderWrapper .loader{width:60px;height:60px;--c: linear-gradient(#766DF4 0 0);--m: radial-gradient(farthest-side,#766DF4 92%,#0000);background:var(--m) center/12px 12px,var(--c) left 50% top -20px/8px 16px,var(--c) left 50% bottom -20px/8px 16px,var(--c) top 50% left -20px/16px 8px,var(--c) top 50% right -20px/16px 8px;background-repeat:no-repeat;animation:db8-1 1.5s infinite,db8-2 1.5s infinite}@keyframes db8-1{30%,70%{background-position:center,left 50% top calc(50% - 8px),left 50% bottom calc(50% - 8px),top 50% left calc(50% - 8px),top 50% right calc(50% - 8px)}}@keyframes db8-2{0%,40%{transform:rotate(0)}60%,to{transform:rotate(90deg)}}.loaderWrapper h2{color:#fff;margin-top:12px}
`;var k=class{constructor(e){this.cdr=e,this.isShowLoader=!1,this.loaderService=l(g)}ngOnInit(){this.loaderService.isLoading.subscribe({next:e=>{this.isShowLoader=e,this.cdr.detectChanges()}})}static{this.ctorParameters=()=>[{type:H}]}};k=n([s({selector:"app-loader",standalone:!0,imports:[],template:Se,styles:[Ae]})],k);var N=class{constructor(){this.title="HealtOrbit-UAE",this.pendoService=l(pe),this.commonService=l(g),this.isShowCookies=!1,this.appVersion=re.appVersion}closeHighlightBox(e){let t=e,o=document.querySelector(".highlightboxWrapper"),a=document.querySelector(".output-container");o&&o.classList.contains("show")&&!t.closest(".highlightboxWrapper")&&!t.classList.contains("error-highlight")&&(o.classList.remove("show"),a.classList.replace("overflow-hidden","overflow-auto"))}ngOnInit(){this.pendoService.initializePendo(),this.showCookies()}showCookies(){document.cookie||setTimeout(()=>this.isShowCookies=!0,1e3)}closeCookies(e){this.isShowCookies=e}static{this.propDecorators={appVersion:[{type:$,args:["attr.app-version"]}],closeHighlightBox:[{type:V,args:["click",["$event.target"]]}]}}};N=n([s({selector:"app-root",standalone:!0,imports:[te,d,k,de],template:we,styles:[Ie]})],N);ee(N,De).catch(r=>console.error(r));
