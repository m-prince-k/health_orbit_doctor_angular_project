import{a as oe}from"./chunk-CQZ4BUA2.js";import{a as ie,b as ae}from"./chunk-7MJPKH5N.js";import{a as E}from"./chunk-OGSHVE7I.js";import"./chunk-ZV7UQ3PF.js";import"./chunk-TOLZ7LVK.js";import{b as M}from"./chunk-B2D4CB23.js";import{a as x,b as yt}from"./chunk-T5RAYPEI.js";import{A as F,d as N,g as qt,h as te,i as ee,j as _,z as I}from"./chunk-2H3HX4TH.js";import{c as bt,d as U,g as S,h as A,j as z}from"./chunk-5NLL5WLP.js";import{b as Gt,c as $t,e as Zt,f as Jt,g as vt,i as Xt,j as tt,k as Kt,l as Qt,n as et}from"./chunk-PZQVK5UF.js";import{d as B,m as H}from"./chunk-7IWRDXS4.js";import{$b as f,Ab as v,Ba as ht,Bb as K,D as Ft,Ha as Lt,L as Mt,Mb as V,Rb as Wt,Ua as Vt,Ya as Bt,Z as Pt,Za as Ht,_a as X,_b as Yt,ac as gt,bb as Ut,bc as h,cc as k,db as L,dc as Q,ea as $,ec as q,f as b,ha as n,ia as Z,ja as jt,kc as s,l as p,na as d,o as Et,pa as J,ta as u,ub as zt,va as y,vb as c,wa as j,za as g,zb as C}from"./chunk-OPMJ6RVE.js";import{a as m,b as R}from"./chunk-WWX6BADO.js";var ot=(a,t)=>{let e=n(tt);return n(x).getDecryptedData("token")?!0:(e.navigateByUrl("/login"),!1)};var se=`<div class="homeLayout">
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
</div>`;var re=`.profile .profile-detail{width:40%}.profile .profile-detail .profile-image{width:8.75rem;height:8.75rem;margin:auto;position:relative}.profile .profile-detail .profile-image img{width:100%;height:100%;border-radius:50%}.profile .profile-detail .profile-image label{position:absolute;top:0;right:0;cursor:pointer;background:transparent;align-items:center;justify-content:center;border-radius:50%;width:100%;border:2px solid #fff;height:100%;display:flex;transition:all ease 1s}.profile .profile-detail .profile-image label mat-icon{font-size:24px;color:#ffc2c2;display:none}.profile .profile-detail .profile-image label:hover{background:#00000040}.profile .profile-detail .profile-image label:hover mat-icon{display:block}.box-sadow-ui{background:#fff;transition:.5s;border:0;border-radius:.55rem;width:100%;box-shadow:0 1px 2px #00000057;padding:16px;height:fit-content}.box-sadow-ui:hover .edit-profile mat-icon{display:block}mat-form-field.form-field{--mat-form-field-container-height: 40px;--mat-form-field-container-vertical-padding: 8px;max-width:200px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper{height:40px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base{--mdc-icon-button-state-layer-size: 40px !important;padding:0!important}.edit-profile mat-icon{display:none;font-size:18px;width:18px;height:18px;cursor:pointer}
`;var it=class{constructor(t,e){this.encryptionService=t,this.fb=e,this.profileUrls="",this.userLanguage=["English","Hindi"],this.userData=this.encryptionService.getDecryptedData("userData")}ngOnInit(){this.inicialiseForm(),this.pattchForm()}onSelectFile(t){let e=t?.target?.files;if(e&&e[0]){let o=e?.length;for(let i=0;i<o;i++){let r=new FileReader;r.onload=l=>{this.profileUrls=l?.target?.result},r.readAsDataURL(t.target.files[i])}}}inicialiseForm(){this.BasicInformation=this.fb.group({full_name:[""],gender:[""],birth_date:[""],address:[""],city:[""],state:[""],country:[""],zipcode:[""]}),this.AccountData=this.fb.group({email:[""],phone_number:[""],language:[""]})}pattchForm(){this.BasicInformation.patchValue({full_name:this.userData?.full_name,gender:this.userData?.gender,birth_date:this.userData?.date_of_birth,address:this.userData?.address,city:this.userData?.city,state:this.userData?.state,country:this.userData?.country,zipcode:this.userData?.zipcode}),this.AccountData.patchValue({email:this.userData?.email,phone_number:this.userData?.phone_number,language:this.userData?.language})}static{this.ctorParameters=()=>[{type:x},{type:N}]}};it=p([c({selector:"app-admin-profile",standalone:!0,imports:[I,E],template:se,providers:[_()],changeDetection:d.OnPush,styles:[re]})],it);var ne=`<div class="homeLayout">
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
</div>`;var le=`.profile .profile-detail{width:40%}.profile .profile-detail .profile-image{width:8.75rem;height:8.75rem;margin:auto;position:relative}.profile .profile-detail .profile-image img{width:100%;height:100%;border-radius:50%}.profile .profile-detail .profile-image label{position:absolute;top:0;right:0;cursor:pointer;background:transparent;align-items:center;justify-content:center;border-radius:50%;width:100%;border:2px solid #fff;height:100%;display:flex;transition:all ease 1s}.profile .profile-detail .profile-image label mat-icon{font-size:24px;color:#ffc2c2;display:none}.profile .profile-detail .profile-image label:hover{background:#00000040}.profile .profile-detail .profile-image label:hover mat-icon{display:block}.box-sadow-ui{background:#fff;transition:.5s;border:0;border-radius:.55rem;width:100%;box-shadow:0 1px 2px #00000057;padding:16px;height:fit-content}.box-sadow-ui:hover .edit-profile mat-icon{display:block}mat-form-field.form-field{--mat-form-field-container-height: 40px;--mat-form-field-container-vertical-padding: 8px;max-width:200px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper{height:40px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base{--mdc-icon-button-state-layer-size: 40px !important;padding:0!important}.edit-profile mat-icon{display:none;font-size:18px;width:18px;height:18px;cursor:pointer}
`;var at=class{constructor(t,e){this.encryptionService=t,this.fb=e,this.profileUrls="",this.userLanguage=["English","Hindi"],this.userData=this.encryptionService.getDecryptedData("userData")}ngOnInit(){this.inicialiseForm(),this.pattchForm()}onSelectFile(t){let e=t?.target?.files;if(e&&e[0]){let o=e?.length;for(let i=0;i<o;i++){let r=new FileReader;r.onload=l=>{this.profileUrls=l?.target?.result},r.readAsDataURL(t.target.files[i])}}}inicialiseForm(){this.BasicInformation=this.fb.group({full_name:[""],gender:[""],birth_date:[""],address:[""],city:[""],state:[""],country:[""],zipcode:[""]}),this.AccountData=this.fb.group({email:[""],phone_number:[""],language:[""]})}pattchForm(){this.BasicInformation.patchValue({full_name:this.userData?.full_name,gender:this.userData?.gender,birth_date:this.userData?.date_of_birth,address:this.userData?.address,city:this.userData?.city,state:this.userData?.state,country:this.userData?.country,zipcode:this.userData?.zipcode}),this.AccountData.patchValue({email:this.userData?.email,phone_number:this.userData?.phone_number,language:this.userData?.language})}static{this.ctorParameters=()=>[{type:x},{type:N}]}};at=p([c({selector:"app-org-profile",standalone:!0,imports:[I,E],template:ne,providers:[_()],changeDetection:d.OnPush,styles:[le]})],at);var ce=`<div class="homeLayout">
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
</div>`;var pe=`.profile .profile-detail{width:40%}.profile .profile-detail .profile-image{width:8.75rem;height:8.75rem;margin:auto;position:relative}.profile .profile-detail .profile-image img{width:100%;height:100%;border-radius:50%}.profile .profile-detail .profile-image label{position:absolute;top:0;right:0;cursor:pointer;background:transparent;align-items:center;justify-content:center;border-radius:50%;width:100%;border:2px solid #fff;height:100%;display:flex;transition:all ease 1s}.profile .profile-detail .profile-image label mat-icon{font-size:24px;color:#ffc2c2;display:none}.profile .profile-detail .profile-image label:hover{background:#00000040}.profile .profile-detail .profile-image label:hover mat-icon{display:block}.box-sadow-ui{background:#fff;transition:.5s;border:0;border-radius:.55rem;width:100%;box-shadow:0 1px 2px #00000057;padding:16px;height:fit-content}.box-sadow-ui:hover .edit-profile mat-icon{display:block}mat-form-field.form-field{--mat-form-field-container-height: 40px;--mat-form-field-container-vertical-padding: 8px;max-width:200px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper{height:40px!important}::ng-deep mat-form-field .mat-mdc-text-field-wrapper .mat-mdc-button-base{--mdc-icon-button-state-layer-size: 40px !important;padding:0!important}.edit-profile mat-icon{display:none;font-size:18px;width:18px;height:18px;cursor:pointer}
`;var st=class{constructor(t,e){this.encryptionService=t,this.fb=e,this.profileUrls="",this.userLanguage=["English","Hindi"],this.userData=this.encryptionService.getDecryptedData("userData")}ngOnInit(){this.inicialiseForm(),this.pattchForm()}onSelectFile(t){let e=t?.target?.files;if(e&&e[0]){let o=e?.length;for(let i=0;i<o;i++){let r=new FileReader;r.onload=l=>{this.profileUrls=l?.target?.result},r.readAsDataURL(t.target.files[i])}}}inicialiseForm(){this.BasicInformation=this.fb.group({full_name:[""],gender:[""],birth_date:[""],address:[""],city:[""],state:[""],country:[""],zipcode:[""]}),this.AccountData=this.fb.group({email:[""],phone_number:[""],language:[""]})}pattchForm(){this.BasicInformation.patchValue({full_name:this.userData?.full_name,gender:this.userData?.gender,birth_date:this.userData?.date_of_birth,address:this.userData?.address,city:this.userData?.city,state:this.userData?.state,country:this.userData?.country,zipcode:this.userData?.zipcode}),this.AccountData.patchValue({email:this.userData?.email,phone_number:this.userData?.phone_number,language:this.userData?.language})}static{this.ctorParameters=()=>[{type:x},{type:N}]}};st=p([c({selector:"app-doctor-profile",standalone:!0,imports:[I,E],template:ce,providers:[_()],changeDetection:d.OnPush,styles:[pe]})],st);var me=[{path:"",redirectTo:"/login",pathMatch:"full"},{path:"login",loadComponent:()=>import("./login.component-WRGOPSGC.js").then(a=>a.LoginComponent),title:"login"},{path:"forgot-password",loadComponent:()=>import("./login.component-WRGOPSGC.js").then(a=>a.LoginComponent),title:"Reset Password"},{path:"register",redirectTo:"register-doctor",title:"Register"},{path:"register-doctor",loadComponent:()=>import("./signup.component-ERN4OEHN.js").then(a=>a.SignupComponent),title:"Doctor registration"},{path:"register-organization",loadComponent:()=>import("./signup.component-ERN4OEHN.js").then(a=>a.SignupComponent),title:"Organization registration"},{path:"home",loadChildren:()=>import("./home.routes-YWEOW6RW.js").then(a=>a.routes),title:"home",canActivate:[ot]},{path:"doctor",loadChildren:()=>import("./doctor.module.route-7AYFZ64A.js").then(a=>a.DoctorRoutes),title:"doctor",canActivate:[oe,ot]},{path:"profile",loadChildren:()=>import("./home.routes-YWEOW6RW.js").then(a=>[{path:"",redirectTo:"admin",pathMatch:"full"},{path:"admin",component:it,title:"Admin"},{path:"organization",component:at,title:"organization"},{path:"doctor",component:st,title:"Doctor"}]),title:"Profile",canActivate:[ot]}];var Ne="@",rt=class a{constructor(t,e,o,i,r){this.doc=t,this.delegate=e,this.zone=o,this.animationType=i,this.moduleImpl=r,this._rendererFactoryPromise=null,this.scheduler=n(Bt,{optional:!0}),this.loadingSchedulerFn=n(Ee,{optional:!0})}ngOnDestroy(){this._engine?.flush()}loadImpl(){let t=()=>this.moduleImpl??import("./browser-LPT7XVQ3.js").then(o=>o),e;return this.loadingSchedulerFn?e=this.loadingSchedulerFn(t):e=t(),e.catch(o=>{throw new Pt(5300,!1)}).then(({\u0275createEngine:o,\u0275AnimationRendererFactory:i})=>{this._engine=o(this.animationType,this.doc);let r=new i(this.delegate,this._engine,this.zone);return this.delegate=r,r})}createRenderer(t,e){let o=this.delegate.createRenderer(t,e);if(o.\u0275type===0)return o;typeof o.throwOnSyntheticProps=="boolean"&&(o.throwOnSyntheticProps=!1);let i=new Ct(o);return e?.data?.animation&&!this._rendererFactoryPromise&&(this._rendererFactoryPromise=this.loadImpl()),this._rendererFactoryPromise?.then(r=>{let l=r.createRenderer(t,e);i.use(l),this.scheduler?.notify(10)}).catch(r=>{i.use(o)}),i}begin(){this.delegate.begin?.()}end(){this.delegate.end?.()}whenRenderingDone(){return this.delegate.whenRenderingDone?.()??Promise.resolve()}static{this.\u0275fac=h({minVersion:"12.0.0",version:"18.2.5",ngImport:s,type:a,deps:"invalid",target:u.Injectable})}static{this.\u0275prov=k({minVersion:"12.0.0",version:"18.2.5",ngImport:s,type:a})}};f({minVersion:"12.0.0",version:"18.2.5",ngImport:s,type:rt,decorators:[{type:y}],ctorParameters:()=>[{type:Document},{type:X},{type:g},{type:void 0},{type:Promise}]});var Ct=class{constructor(t){this.delegate=t,this.replay=[],this.\u0275type=1}use(t){if(this.delegate=t,this.replay!==null){for(let e of this.replay)e(t);this.replay=null}}get data(){return this.delegate.data}destroy(){this.replay=null,this.delegate.destroy()}createElement(t,e){return this.delegate.createElement(t,e)}createComment(t){return this.delegate.createComment(t)}createText(t){return this.delegate.createText(t)}get destroyNode(){return this.delegate.destroyNode}appendChild(t,e){this.delegate.appendChild(t,e)}insertBefore(t,e,o,i){this.delegate.insertBefore(t,e,o,i)}removeChild(t,e,o){this.delegate.removeChild(t,e,o)}selectRootElement(t,e){return this.delegate.selectRootElement(t,e)}parentNode(t){return this.delegate.parentNode(t)}nextSibling(t){return this.delegate.nextSibling(t)}setAttribute(t,e,o,i){this.delegate.setAttribute(t,e,o,i)}removeAttribute(t,e,o){this.delegate.removeAttribute(t,e,o)}addClass(t,e){this.delegate.addClass(t,e)}removeClass(t,e){this.delegate.removeClass(t,e)}setStyle(t,e,o,i){this.delegate.setStyle(t,e,o,i)}removeStyle(t,e,o){this.delegate.removeStyle(t,e,o)}setProperty(t,e,o){this.shouldReplay(e)&&this.replay.push(i=>i.setProperty(t,e,o)),this.delegate.setProperty(t,e,o)}setValue(t,e){this.delegate.setValue(t,e)}listen(t,e,o){return this.shouldReplay(e)&&this.replay.push(i=>i.listen(t,e,o)),this.delegate.listen(t,e,o)}shouldReplay(t){return this.replay!==null&&t.startsWith(Ne)}},Ee=new $("");function de(a="animations"){return Ut("NgAsyncAnimations"),J([{provide:X,useFactory:(t,e,o)=>new rt(t,e,o,a),deps:[B,Zt,g]},{provide:Lt,useValue:a==="noop"?"NoopAnimations":"BrowserAnimations"}])}var ue=(a,t)=>{let e=n(M);return["get-language","optimize-transcript","generate-codes","fetch-patient-session","get-prompt-data","fetch-patient","generate-transcript","generate-summary","process-highlight"].some(i=>a.url.includes(i))||e.showLoader(),t(a).pipe(Mt(()=>e.hideLoader()))},fe=(a,t)=>{let e=n(yt).getAuthToken;if(e){let o;return a.url!=="https://translation.googleapis.com/language/translate/v2"?(o=a.clone({headers:a.headers.append("Authorization",`Bearer ${e}`)}),t(o)):t(a)}else return t(a)},he=(a,t)=>{let e=n(yt),o=n(tt);return t(a).pipe(Ft(i=>(i.status===401&&(e.logoutUser(),e.clearLocalStorage(),o.navigate(["/login"])),Et(()=>i))))};var xt=class a{el;constructor(t){this.el=t}getContainerElement(){return this.el.nativeElement}static \u0275fac=h({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,deps:[{token:ht}],target:u.Directive});static \u0275dir=Yt({minVersion:"14.0.0",version:"18.0.0",type:a,isStandalone:!0,selector:"[toastContainer]",exportAs:["toastContainer"],ngImport:s})};f({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:xt,decorators:[{type:zt,args:[{selector:"[toastContainer]",exportAs:"toastContainer",standalone:!0}]}],ctorParameters:()=>[{type:ht}]});var _t=class{_attachedHost;component;viewContainerRef;injector;constructor(t,e){this.component=t,this.injector=e}attach(t,e){return this._attachedHost=t,t.attach(this,e)}detach(){let t=this._attachedHost;if(t)return this._attachedHost=void 0,t.detach()}get isAttached(){return this._attachedHost!=null}setAttachedHost(t){this._attachedHost=t}},It=class{_attachedPortal;_disposeFn;attach(t,e){return this._attachedPortal=t,this.attachComponentPortal(t,e)}detach(){this._attachedPortal&&this._attachedPortal.setAttachedHost(),this._attachedPortal=void 0,this._disposeFn&&(this._disposeFn(),this._disposeFn=void 0)}setDisposeFn(t){this._disposeFn=t}},Dt=class{_overlayRef;componentInstance;duplicatesCount=0;_afterClosed=new b;_activate=new b;_manualClose=new b;_resetTimeout=new b;_countDuplicate=new b;constructor(t){this._overlayRef=t}manualClose(){this._manualClose.next(),this._manualClose.complete()}manualClosed(){return this._manualClose.asObservable()}timeoutReset(){return this._resetTimeout.asObservable()}countDuplicate(){return this._countDuplicate.asObservable()}close(){this._overlayRef.detach(),this._afterClosed.next(),this._manualClose.next(),this._afterClosed.complete(),this._manualClose.complete(),this._activate.complete(),this._resetTimeout.complete(),this._countDuplicate.complete()}afterClosed(){return this._afterClosed.asObservable()}isInactive(){return this._activate.isStopped}activate(){this._activate.next(),this._activate.complete()}afterActivate(){return this._activate.asObservable()}onDuplicate(t,e){t&&this._resetTimeout.next(),e&&this._countDuplicate.next(++this.duplicatesCount)}},D=class{toastId;config;message;title;toastType;toastRef;_onTap=new b;_onAction=new b;constructor(t,e,o,i,r,l){this.toastId=t,this.config=e,this.message=o,this.title=i,this.toastType=r,this.toastRef=l,this.toastRef.afterClosed().subscribe(()=>{this._onAction.complete(),this._onTap.complete()})}triggerTap(){this._onTap.next(),this.config.tapToDismiss&&this._onTap.complete()}onTap(){return this._onTap.asObservable()}triggerAction(t){this._onAction.next(t)}onAction(){return this._onAction.asObservable()}},Ot={maxOpened:0,autoDismiss:!1,newestOnTop:!0,preventDuplicates:!1,countDuplicates:!1,resetTimeoutOnDuplicate:!1,includeTitleDuplicates:!1,iconClasses:{error:"toast-error",info:"toast-info",success:"toast-success",warning:"toast-warning"},closeButton:!1,disableTimeOut:!1,timeOut:5e3,extendedTimeOut:1e3,enableHtml:!1,progressBar:!1,toastClass:"ngx-toastr",positionClass:"toast-top-right",titleClass:"toast-title",messageClass:"toast-message",easing:"ease-in",easeTime:300,tapToDismiss:!0,onActivateTick:!1,progressAnimation:"decreasing"},Y=new $("ToastConfig"),Tt=class extends It{_hostDomElement;_componentFactoryResolver;_appRef;constructor(t,e,o){super(),this._hostDomElement=t,this._componentFactoryResolver=e,this._appRef=o}attachComponentPortal(t,e){let o=this._componentFactoryResolver.resolveComponentFactory(t.component),i;return i=o.create(t.injector),this._appRef.attachView(i.hostView),this.setDisposeFn(()=>{this._appRef.detachView(i.hostView),i.destroy()}),e?this._hostDomElement.insertBefore(this._getComponentRootNode(i),this._hostDomElement.firstChild):this._hostDomElement.appendChild(this._getComponentRootNode(i)),i}_getComponentRootNode(t){return t.hostView.rootNodes[0]}},nt=class a{_document=n(B);_containerElement;ngOnDestroy(){this._containerElement&&this._containerElement.parentNode&&this._containerElement.parentNode.removeChild(this._containerElement)}getContainerElement(){return this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let t=this._document.createElement("div");t.classList.add("overlay-container"),t.setAttribute("aria-live","polite"),this._document.body.appendChild(t),this._containerElement=t}static \u0275fac=h({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,deps:[],target:u.Injectable});static \u0275prov=k({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,providedIn:"root"})};f({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:nt,decorators:[{type:y,args:[{providedIn:"root"}]}]});var wt=class{_portalHost;constructor(t){this._portalHost=t}attach(t,e=!0){return this._portalHost.attach(t,e)}detach(){return this._portalHost.detach()}},W=class a{_overlayContainer=n(nt);_componentFactoryResolver=n(Ht);_appRef=n(V);_document=n(B);_paneElements=new Map;create(t,e){return this._createOverlayRef(this.getPaneElement(t,e))}getPaneElement(t="",e){return this._paneElements.get(e)||this._paneElements.set(e,{}),this._paneElements.get(e)[t]||(this._paneElements.get(e)[t]=this._createPaneElement(t,e)),this._paneElements.get(e)[t]}_createPaneElement(t,e){let o=this._document.createElement("div");return o.id="toast-container",o.classList.add(t),o.classList.add("toast-container"),e?e.getContainerElement().appendChild(o):this._overlayContainer.getContainerElement().appendChild(o),o}_createPortalHost(t){return new Tt(t,this._componentFactoryResolver,this._appRef)}_createOverlayRef(t){return new wt(this._createPortalHost(t))}static \u0275fac=h({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,deps:[],target:u.Injectable});static \u0275prov=k({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,providedIn:"root"})};f({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:W,decorators:[{type:y,args:[{providedIn:"root"}]}]});var O=class a{overlay;_injector;sanitizer;ngZone;toastrConfig;currentlyActive=0;toasts=[];overlayContainer;previousToastMessage;index=0;constructor(t,e,o,i,r){this.overlay=e,this._injector=o,this.sanitizer=i,this.ngZone=r,this.toastrConfig=m(m({},t.default),t.config),t.config.iconClasses&&(this.toastrConfig.iconClasses=m(m({},t.default.iconClasses),t.config.iconClasses))}show(t,e,o={},i=""){return this._preBuildNotification(i,t,e,this.applyConfig(o))}success(t,e,o={}){let i=this.toastrConfig.iconClasses.success||"";return this._preBuildNotification(i,t,e,this.applyConfig(o))}error(t,e,o={}){let i=this.toastrConfig.iconClasses.error||"";return this._preBuildNotification(i,t,e,this.applyConfig(o))}info(t,e,o={}){let i=this.toastrConfig.iconClasses.info||"";return this._preBuildNotification(i,t,e,this.applyConfig(o))}warning(t,e,o={}){let i=this.toastrConfig.iconClasses.warning||"";return this._preBuildNotification(i,t,e,this.applyConfig(o))}clear(t){for(let e of this.toasts)if(t!==void 0){if(e.toastId===t){e.toastRef.manualClose();return}}else e.toastRef.manualClose()}remove(t){let e=this._findToast(t);if(!e||(e.activeToast.toastRef.close(),this.toasts.splice(e.index,1),this.currentlyActive=this.currentlyActive-1,!this.toastrConfig.maxOpened||!this.toasts.length))return!1;if(this.currentlyActive<this.toastrConfig.maxOpened&&this.toasts[this.currentlyActive]){let o=this.toasts[this.currentlyActive].toastRef;o.isInactive()||(this.currentlyActive=this.currentlyActive+1,o.activate())}return!0}findDuplicate(t="",e="",o,i){let{includeTitleDuplicates:r}=this.toastrConfig;for(let l of this.toasts){let G=r&&l.title===t;if((!r||G)&&l.message===e)return l.toastRef.onDuplicate(o,i),l}return null}applyConfig(t={}){return m(m({},this.toastrConfig),t)}_findToast(t){for(let e=0;e<this.toasts.length;e++)if(this.toasts[e].toastId===t)return{index:e,activeToast:this.toasts[e]};return null}_preBuildNotification(t,e,o,i){return i.onActivateTick?this.ngZone.run(()=>this._buildNotification(t,e,o,i)):this._buildNotification(t,e,o,i)}_buildNotification(t,e,o,i){if(!i.toastComponent)throw new Error("toastComponent required");let r=this.findDuplicate(o,e,this.toastrConfig.resetTimeoutOnDuplicate&&i.timeOut>0,this.toastrConfig.countDuplicates);if((this.toastrConfig.includeTitleDuplicates&&o||e)&&this.toastrConfig.preventDuplicates&&r!==null)return r;this.previousToastMessage=e;let l=!1;this.toastrConfig.maxOpened&&this.currentlyActive>=this.toastrConfig.maxOpened&&(l=!0,this.toastrConfig.autoDismiss&&this.clear(this.toasts[0].toastId));let G=this.overlay.create(i.positionClass,this.overlayContainer);this.index=this.index+1;let kt=e;e&&i.enableHtml&&(kt=this.sanitizer.sanitize(Vt.HTML,e));let P=new Dt(G),ut=new D(this.index,i,kt,o,t,P),Ie=[{provide:D,useValue:ut}],De=j.create({providers:Ie,parent:this._injector}),Te=new _t(i.toastComponent,De),Nt=G.attach(Te,i.newestOnTop);P.componentInstance=Nt.instance;let ft={toastId:this.index,title:o||"",message:e||"",toastRef:P,onShown:P.afterActivate(),onHidden:P.afterClosed(),onTap:ut.onTap(),onAction:ut.onAction(),portal:Nt};return l||(this.currentlyActive=this.currentlyActive+1,setTimeout(()=>{ft.toastRef.activate()})),this.toasts.push(ft),ft}static \u0275fac=h({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,deps:[{token:Y},{token:W},{token:j},{token:vt},{token:g}],target:u.Injectable});static \u0275prov=k({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,providedIn:"root"})};f({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:O,decorators:[{type:y,args:[{providedIn:"root"}]}],ctorParameters:()=>[{type:void 0,decorators:[{type:Z,args:[Y]}]},{type:W},{type:j},{type:vt},{type:g}]});var T=class a{toastrService;toastPackage;ngZone;message;title;options;duplicatesCount;originalTimeout;width=L(-1);toastClasses="";state;get _state(){return this.state()}get displayStyle(){if(this.state().value==="inactive")return"none"}timeout;intervalId;hideTime;sub;sub1;sub2;sub3;constructor(t,e,o){this.toastrService=t,this.toastPackage=e,this.ngZone=o,this.message=e.message,this.title=e.title,this.options=e.config,this.originalTimeout=e.config.timeOut,this.toastClasses=`${e.toastType} ${e.config.toastClass}`,this.sub=e.toastRef.afterActivate().subscribe(()=>{this.activateToast()}),this.sub1=e.toastRef.manualClosed().subscribe(()=>{this.remove()}),this.sub2=e.toastRef.timeoutReset().subscribe(()=>{this.resetTimeout()}),this.sub3=e.toastRef.countDuplicate().subscribe(i=>{this.duplicatesCount=i}),this.state=L({value:"inactive",params:{easeTime:this.toastPackage.config.easeTime,easing:"ease-in"}})}ngOnDestroy(){this.sub.unsubscribe(),this.sub1.unsubscribe(),this.sub2.unsubscribe(),this.sub3.unsubscribe(),clearInterval(this.intervalId),clearTimeout(this.timeout)}activateToast(){this.state.update(t=>R(m({},t),{value:"active"})),!(this.options.disableTimeOut===!0||this.options.disableTimeOut==="timeOut")&&this.options.timeOut&&(this.outsideTimeout(()=>this.remove(),this.options.timeOut),this.hideTime=new Date().getTime()+this.options.timeOut,this.options.progressBar&&this.outsideInterval(()=>this.updateProgress(),10))}updateProgress(){if(this.width()===0||this.width()===100||!this.options.timeOut)return;let t=new Date().getTime(),e=this.hideTime-t;this.width.set(e/this.options.timeOut*100),this.options.progressAnimation==="increasing"&&this.width.update(o=>100-o),this.width()<=0&&this.width.set(0),this.width()>=100&&this.width.set(100)}resetTimeout(){clearTimeout(this.timeout),clearInterval(this.intervalId),this.state.update(t=>R(m({},t),{value:"active"})),this.outsideTimeout(()=>this.remove(),this.originalTimeout),this.options.timeOut=this.originalTimeout,this.hideTime=new Date().getTime()+(this.options.timeOut||0),this.width.set(-1),this.options.progressBar&&this.outsideInterval(()=>this.updateProgress(),10)}remove(){this.state().value!=="removed"&&(clearTimeout(this.timeout),this.state.update(t=>R(m({},t),{value:"removed"})),this.outsideTimeout(()=>this.toastrService.remove(this.toastPackage.toastId),+this.toastPackage.config.easeTime))}tapToast(){this.state().value!=="removed"&&(this.toastPackage.triggerTap(),this.options.tapToDismiss&&this.remove())}stickAround(){this.state().value!=="removed"&&this.options.disableTimeOut!=="extendedTimeOut"&&(clearTimeout(this.timeout),this.options.timeOut=0,this.hideTime=0,clearInterval(this.intervalId),this.width.set(0))}delayedHideToast(){this.options.disableTimeOut===!0||this.options.disableTimeOut==="extendedTimeOut"||this.options.extendedTimeOut===0||this.state().value==="removed"||(this.outsideTimeout(()=>this.remove(),this.options.extendedTimeOut),this.options.timeOut=this.options.extendedTimeOut,this.hideTime=new Date().getTime()+(this.options.timeOut||0),this.width.set(-1),this.options.progressBar&&this.outsideInterval(()=>this.updateProgress(),10))}outsideTimeout(t,e){this.ngZone?this.ngZone.runOutsideAngular(()=>this.timeout=setTimeout(()=>this.runInsideAngular(t),e)):this.timeout=setTimeout(()=>t(),e)}outsideInterval(t,e){this.ngZone?this.ngZone.runOutsideAngular(()=>this.intervalId=setInterval(()=>this.runInsideAngular(t),e)):this.intervalId=setInterval(()=>t(),e)}runInsideAngular(t){this.ngZone?this.ngZone.run(()=>t()):t()}static \u0275fac=h({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,deps:[{token:O},{token:D},{token:g}],target:u.Component});static \u0275cmp=gt({minVersion:"14.0.0",version:"18.0.0",type:a,isStandalone:!0,selector:"[toast-component]",host:{listeners:{click:"tapToast()",mouseenter:"stickAround()",mouseleave:"delayedHideToast()"},properties:{class:"this.toastClasses","@flyInOut":"this._state","style.display":"this.displayStyle"}},ngImport:s,template:`
  <button *ngIf="options.closeButton" (click)="remove()" type="button" class="toast-close-button" aria-label="Close">
    <span aria-hidden="true">&times;</span>
  </button>
  <div *ngIf="title" [class]="options.titleClass" [attr.aria-label]="title">
    {{ title }} <ng-container *ngIf="duplicatesCount">[{{ duplicatesCount + 1 }}]</ng-container>
  </div>
  <div *ngIf="message && options.enableHtml" role="alert"
    [class]="options.messageClass" [innerHTML]="message">
  </div>
  <div *ngIf="message && !options.enableHtml" role="alert"
    [class]="options.messageClass" [attr.aria-label]="message">
    {{ message }}
  </div>
  <div *ngIf="options.progressBar">
    <div class="toast-progress" [style.width]="width() + '%'"></div>
  </div>
  `,isInline:!0,dependencies:[{kind:"directive",type:H,selector:"[ngIf]",inputs:["ngIf","ngIfThen","ngIfElse"]}],animations:[bt("flyInOut",[A("inactive",S({opacity:0})),A("active",S({opacity:1})),A("removed",S({opacity:0})),z("inactive => active",U("{{ easeTime }}ms {{ easing }}")),z("active => removed",U("{{ easeTime }}ms {{ easing }}"))])],changeDetection:d.OnPush})};f({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:T,decorators:[{type:c,args:[{selector:"[toast-component]",template:`
  <button *ngIf="options.closeButton" (click)="remove()" type="button" class="toast-close-button" aria-label="Close">
    <span aria-hidden="true">&times;</span>
  </button>
  <div *ngIf="title" [class]="options.titleClass" [attr.aria-label]="title">
    {{ title }} <ng-container *ngIf="duplicatesCount">[{{ duplicatesCount + 1 }}]</ng-container>
  </div>
  <div *ngIf="message && options.enableHtml" role="alert"
    [class]="options.messageClass" [innerHTML]="message">
  </div>
  <div *ngIf="message && !options.enableHtml" role="alert"
    [class]="options.messageClass" [attr.aria-label]="message">
    {{ message }}
  </div>
  <div *ngIf="options.progressBar">
    <div class="toast-progress" [style.width]="width() + '%'"></div>
  </div>
  `,animations:[bt("flyInOut",[A("inactive",S({opacity:0})),A("active",S({opacity:1})),A("removed",S({opacity:0})),z("inactive => active",U("{{ easeTime }}ms {{ easing }}")),z("active => removed",U("{{ easeTime }}ms {{ easing }}"))])],preserveWhitespaces:!1,standalone:!0,imports:[H],changeDetection:d.OnPush}]}],ctorParameters:()=>[{type:O},{type:D},{type:g}],propDecorators:{toastClasses:[{type:C,args:["class"]}],_state:[{type:C,args:["@flyInOut"]}],displayStyle:[{type:C,args:["style.display"]}],tapToast:[{type:v,args:["click"]}],stickAround:[{type:v,args:["mouseenter"]}],delayedHideToast:[{type:v,args:["mouseleave"]}]}});var Fe=R(m({},Ot),{toastComponent:T}),Rt=(a={})=>J([{provide:Y,useValue:{default:Fe,config:a}}]),lt=class a{static forRoot(t={}){return{ngModule:a,providers:[Rt(t)]}}static \u0275fac=h({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,deps:[],target:u.NgModule});static \u0275mod=q({minVersion:"14.0.0",version:"18.0.0",ngImport:s,type:a,imports:[T],exports:[T]});static \u0275inj=Q({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a})};f({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:lt,decorators:[{type:K,args:[{imports:[T],exports:[T]}]}]});var St=class a{static forRoot(t={}){return{ngModule:lt,providers:[{provide:Y,useValue:{default:Ot,config:t}}]}}static \u0275fac=h({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,deps:[],target:u.NgModule});static \u0275mod=q({minVersion:"14.0.0",version:"18.0.0",ngImport:s,type:a});static \u0275inj=Q({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a})};f({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:St,decorators:[{type:K,args:[{}]}]});var w=class a{toastrService;toastPackage;appRef;message;title;options;duplicatesCount;originalTimeout;width=L(-1);toastClasses="";get displayStyle(){return this.state()==="inactive"?"none":null}state=L("inactive");timeout;intervalId;hideTime;sub;sub1;sub2;sub3;constructor(t,e,o){this.toastrService=t,this.toastPackage=e,this.appRef=o,this.message=e.message,this.title=e.title,this.options=e.config,this.originalTimeout=e.config.timeOut,this.toastClasses=`${e.toastType} ${e.config.toastClass}`,this.sub=e.toastRef.afterActivate().subscribe(()=>{this.activateToast()}),this.sub1=e.toastRef.manualClosed().subscribe(()=>{this.remove()}),this.sub2=e.toastRef.timeoutReset().subscribe(()=>{this.resetTimeout()}),this.sub3=e.toastRef.countDuplicate().subscribe(i=>{this.duplicatesCount=i})}ngOnDestroy(){this.sub.unsubscribe(),this.sub1.unsubscribe(),this.sub2.unsubscribe(),this.sub3.unsubscribe(),clearInterval(this.intervalId),clearTimeout(this.timeout)}activateToast(){this.state.set("active"),!(this.options.disableTimeOut===!0||this.options.disableTimeOut==="timeOut")&&this.options.timeOut&&(this.timeout=setTimeout(()=>{this.remove()},this.options.timeOut),this.hideTime=new Date().getTime()+this.options.timeOut,this.options.progressBar&&(this.intervalId=setInterval(()=>this.updateProgress(),10))),this.options.onActivateTick&&this.appRef.tick()}updateProgress(){if(this.width()===0||this.width()===100||!this.options.timeOut)return;let t=new Date().getTime(),e=this.hideTime-t;this.width.set(e/this.options.timeOut*100),this.options.progressAnimation==="increasing"&&this.width.update(o=>100-o),this.width()<=0&&this.width.set(0),this.width()>=100&&this.width.set(100)}resetTimeout(){clearTimeout(this.timeout),clearInterval(this.intervalId),this.state.set("active"),this.options.timeOut=this.originalTimeout,this.timeout=setTimeout(()=>this.remove(),this.originalTimeout),this.hideTime=new Date().getTime()+(this.originalTimeout||0),this.width.set(-1),this.options.progressBar&&(this.intervalId=setInterval(()=>this.updateProgress(),10))}remove(){this.state()!=="removed"&&(clearTimeout(this.timeout),this.state.set("removed"),this.timeout=setTimeout(()=>this.toastrService.remove(this.toastPackage.toastId)))}tapToast(){this.state()!=="removed"&&(this.toastPackage.triggerTap(),this.options.tapToDismiss&&this.remove())}stickAround(){this.state()!=="removed"&&(clearTimeout(this.timeout),this.options.timeOut=0,this.hideTime=0,clearInterval(this.intervalId),this.width.set(0))}delayedHideToast(){this.options.disableTimeOut===!0||this.options.disableTimeOut==="extendedTimeOut"||this.options.extendedTimeOut===0||this.state()==="removed"||(this.timeout=setTimeout(()=>this.remove(),this.options.extendedTimeOut),this.options.timeOut=this.options.extendedTimeOut,this.hideTime=new Date().getTime()+(this.options.timeOut||0),this.width.set(-1),this.options.progressBar&&(this.intervalId=setInterval(()=>this.updateProgress(),10)))}static \u0275fac=h({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,deps:[{token:O},{token:D},{token:V}],target:u.Component});static \u0275cmp=gt({minVersion:"14.0.0",version:"18.0.0",type:a,isStandalone:!0,selector:"[toast-component]",host:{listeners:{click:"tapToast()",mouseenter:"stickAround()",mouseleave:"delayedHideToast()"},properties:{class:"this.toastClasses","style.display":"this.displayStyle"}},ngImport:s,template:`
  <button *ngIf="options.closeButton" (click)="remove()" type="button" class="toast-close-button" aria-label="Close">
    <span aria-hidden="true">&times;</span>
  </button>
  <div *ngIf="title" [class]="options.titleClass" [attr.aria-label]="title">
    {{ title }} <ng-container *ngIf="duplicatesCount">[{{ duplicatesCount + 1 }}]</ng-container>
  </div>
  <div *ngIf="message && options.enableHtml" role="alert"
    [class]="options.messageClass" [innerHTML]="message">
  </div>
  <div *ngIf="message && !options.enableHtml" role="alert"
    [class]="options.messageClass" [attr.aria-label]="message">
    {{ message }}
  </div>
  <div *ngIf="options.progressBar">
    <div class="toast-progress" [style.width]="width() + '%'"></div>
  </div>
  `,isInline:!0,dependencies:[{kind:"directive",type:H,selector:"[ngIf]",inputs:["ngIf","ngIfThen","ngIfElse"]}],changeDetection:d.OnPush})};f({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:w,decorators:[{type:c,args:[{selector:"[toast-component]",template:`
  <button *ngIf="options.closeButton" (click)="remove()" type="button" class="toast-close-button" aria-label="Close">
    <span aria-hidden="true">&times;</span>
  </button>
  <div *ngIf="title" [class]="options.titleClass" [attr.aria-label]="title">
    {{ title }} <ng-container *ngIf="duplicatesCount">[{{ duplicatesCount + 1 }}]</ng-container>
  </div>
  <div *ngIf="message && options.enableHtml" role="alert"
    [class]="options.messageClass" [innerHTML]="message">
  </div>
  <div *ngIf="message && !options.enableHtml" role="alert"
    [class]="options.messageClass" [attr.aria-label]="message">
    {{ message }}
  </div>
  <div *ngIf="options.progressBar">
    <div class="toast-progress" [style.width]="width() + '%'"></div>
  </div>
  `,standalone:!0,imports:[H],changeDetection:d.OnPush}]}],ctorParameters:()=>[{type:O},{type:D},{type:V}],propDecorators:{toastClasses:[{type:C,args:["class"]}],displayStyle:[{type:C,args:["style.display"]}],tapToast:[{type:v,args:["click"]}],stickAround:[{type:v,args:["mouseenter"]}],delayedHideToast:[{type:v,args:["mouseleave"]}]}});var Me=R(m({},Ot),{toastComponent:w}),At=class a{static forRoot(t={}){return{ngModule:a,providers:[{provide:Y,useValue:{default:Me,config:t}}]}}static \u0275fac=h({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a,deps:[],target:u.NgModule});static \u0275mod=q({minVersion:"14.0.0",version:"18.0.0",ngImport:s,type:a,imports:[w],exports:[w]});static \u0275inj=Q({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:a})};f({minVersion:"12.0.0",version:"18.0.0",ngImport:s,type:At,decorators:[{type:K,args:[{imports:[w],exports:[w]}]}]});var ct=class extends ee{constructor(t){super(t)}format(t,e){let o=t.getFullYear(),i=("00"+(t.getMonth()+1)).slice(-2),r=("00"+t.getDate()).slice(-2);return`${o}/${i}/${r}`;switch(this.locale){case"en-US":return`${i}/${r}/${o}`;case"en-GB":return`${r}/${i}/${o}`;case"jp-JP":default:return`${o}/${i}/${r}`}}static{this.ctorParameters=()=>[{type:String,decorators:[{type:jt},{type:Z,args:[qt]}]}]}};ct=p([y()],ct);var ge={providers:[Kt(me,Qt({onSameUrlNavigation:"reload"})),de("animations"),Gt($t([ue,fe,he])),Rt({timeOut:2e3}),_(),{provide:te,useClass:ct}]};var ve=`\r
<div class="container-fluid h-100"\r
>\r
    <router-outlet></router-outlet>\r
    <app-loader></app-loader>\r
    <!-- cookie modal  -->\r
    \r
    @if(isShowCookies){\r
        <ng-container>\r
            <app-cookie (closeCookiesModal)="closeCookies($event)"></app-cookie>\r
        </ng-container>\r
    }\r
    <!-- Taoster Componenet -->\r
    <app-toaster></app-toaster>\r
</div>\r
\r
`;var be="";var ye=`
@if(isShowLoader){
    <div class="loaderWrapper">
        <div class="loader"></div>
        <!-- @if(loaderService.loaderMessage()){
            <h2>{{loaderService.loaderMessage()}}</h2>
        } -->
    </div>
}`;var Ce=`.loaderWrapper{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;background-color:#000000b3;z-index:9999}.loaderWrapper .loader{width:60px;height:60px;--c: linear-gradient(#766DF4 0 0);--m: radial-gradient(farthest-side,#766DF4 92%,#0000);background:var(--m) center/12px 12px,var(--c) left 50% top -20px/8px 16px,var(--c) left 50% bottom -20px/8px 16px,var(--c) top 50% left -20px/16px 8px,var(--c) top 50% right -20px/16px 8px;background-repeat:no-repeat;animation:db8-1 1.5s infinite,db8-2 1.5s infinite}@keyframes db8-1{30%,70%{background-position:center,left 50% top calc(50% - 8px),left 50% bottom calc(50% - 8px),top 50% left calc(50% - 8px),top 50% right calc(50% - 8px)}}@keyframes db8-2{0%,40%{transform:rotate(0)}60%,to{transform:rotate(90deg)}}.loaderWrapper h2{color:#fff;margin-top:12px}
`;var pt=class{constructor(t){this.cdr=t,this.isShowLoader=!1,this.loaderService=n(M)}ngOnInit(){this.loaderService.isLoading.subscribe({next:t=>{this.isShowLoader=t,this.cdr.detectChanges()}})}static{this.ctorParameters=()=>[{type:Wt}]}};pt=p([c({selector:"app-loader",standalone:!0,imports:[],template:ye,styles:[Ce]})],pt);var xe=`@switch (toasterService.toasterType()) {\r
    @case ('success-light') {\r
    <ng-container>\r
        <div class="toasterWrapper success-light" [class.show]="toasterService.isShowToast()">\r
            <img src="assets/icons/tick-circle.svg" alt="toasterIcon" class="toastIcon">\r
            <div class="contentWrapper">\r
                @if(toasterService.toasterConfig().title){\r
    \r
                <p class="mb-0 body-medium toastTitle">{{toasterService.toasterConfig().title}}</p>\r
                }\r
                <p class="mb-0 body toastMsg">{{toasterService.toasterConfig().message}}</p>\r
            </div>\r
            <button class="closeBtn btn">\r
                <img src="assets/icons/close.svg" alt="closeIcon">\r
            </button>\r
        </div>\r
    </ng-container>\r
    }\r
    @case ('error-light') {\r
    <ng-container>\r
        <div class="toasterWrapper error-light" [class.show]="toasterService.isShowToast()">\r
            <img src="assets/icons/toastError.svg" alt="toasterIcon" class="toastIcon">\r
            <div class="contentWrapper">\r
                @if(toasterService.toasterConfig().title){\r
    \r
                <p class="mb-0 body-medium toastTitle">{{toasterService.toasterConfig().title}}</p>\r
                }\r
                <p class="mb-0 body toastMsg">{{toasterService.toasterConfig().message}}</p>\r
            </div>\r
            <button class="closeBtn btn">\r
                <img src="assets/icons/close.svg" alt="closeIcon">\r
            </button>\r
        </div>\r
    </ng-container>\r
    }\r
    @case ('error-dark') {\r
    <ng-container>\r
        <div class="toasterWrapper error-light" [class.show]="toasterService.isShowToast()">\r
            <img src="assets/icons/close-circle.svg" alt="toasterIcon" class="toastIcon">\r
            <div class="contentWrapper">\r
                @if(toasterService.toasterConfig().title){\r
    \r
                <p class="mb-0 body-medium toastTitle">{{toasterService.toasterConfig().title}}</p>\r
                }\r
                <p class="mb-0 body toastMsg">{{toasterService.toasterConfig().message}}</p>\r
            </div>\r
            <button class="closeBtn btn">\r
                <img src="assets/icons/close.svg" alt="closeIcon">\r
            </button>\r
        </div>\r
    </ng-container>\r
    }\r
    @case('info-light'){\r
    <ng-container>\r
        <div class="toasterWrapper info-light" [class.show]="toasterService.isShowToast()">\r
            <img src="assets/icons/infoToast.svg" alt="toasterIcon" class="toastIcon">\r
            <div class="contentWrapper">\r
                @if(toasterService.toasterConfig().title){\r
    \r
                <p class="mb-0 body-medium toastTitle">{{toasterService.toasterConfig().title}}</p>\r
                }\r
                <p class="mb-0 body toastMsg">{{toasterService.toasterConfig().message}}</p>\r
            </div>\r
            <button class="closeBtn btn">\r
                <img src="assets/icons/close.svg" alt="closeIcon">\r
            </button>\r
        </div>\r
    </ng-container>\r
    }\r
    }`;var _e=`.toasterWrapper{position:fixed;max-width:400px;width:100%;right:-100%;top:24px;padding:12px;border-radius:8px;z-index:999;display:flex;align-items:center;transition:all 1s ease-in-out}.toasterWrapper.show{right:24px}.toasterWrapper .contentWrapper{flex:1}.toasterWrapper .toastIcon{margin-right:12px}.toasterWrapper .toastIcon,.toasterWrapper .closeBtn{align-self:flex-start}.toasterWrapper.success-light{background-color:#e0f8c4}.toasterWrapper.success-light .contentWrapper .toastTitle{color:#497823}.toasterWrapper.success-light .contentWrapper .toastMsg{color:#2b2532}.toasterWrapper.error-light{background-color:#fae4e4}.toasterWrapper.error-light .contentWrapper .toastTitle{color:#b0261b}.toasterWrapper.error-light .contentWrapper .toastMsg{color:#2b2532}.toasterWrapper.info-light{background-color:#fdf5da}.toasterWrapper.info-light .contentWrapper .toastTitle{color:#70591b}.toasterWrapper.info-light .contentWrapper .toastMsg{color:#2b2532}
`;var mt=class{constructor(){this.toasterService=n(F)}};mt=p([c({selector:"app-toaster",standalone:!0,imports:[],template:xe,styles:[_e]})],mt);var dt=class{constructor(){this.title="HealtOrbit-UAE",this.pendoService=n(ie),this.commonService=n(M),this.toasterService=n(F),this.isShowCookies=!1,this.appVersion=et.appVersion}closeHighlightBox(t){let e=t,o=document.querySelector(".highlightboxWrapper"),i=document.querySelector(".output-container");o&&o.classList.contains("show")&&!e.closest(".highlightboxWrapper")&&!e.classList.contains("error-highlight")&&(o.classList.remove("show"),i.classList.replace("overflow-hidden","overflow-auto"))}ngOnInit(){this.pendoService.initializePendo(),this.showCookies(),this.commonService.logoutOnIdle()}showCookies(){document.cookie||setTimeout(()=>this.isShowCookies=!0,1e3)}closeCookies(t){this.isShowCookies=t}storeVersion(){let t={version:et.appVersion.split("--")[0],type:et.type};this.commonService.saveWebVersion(t).subscribe({next:e=>{}})}static{this.propDecorators={appVersion:[{type:C,args:["attr.app-version"]}],closeHighlightBox:[{type:v,args:["click",["$event.target"]]}]}}};dt=p([c({selector:"app-root",standalone:!0,imports:[Xt,I,pt,ae,mt],template:ve,styles:[be]})],dt);var Ue=n(F);Jt(dt,ge).catch(a=>Ue.showToaster({title:"Error",message:a},"error-light"));
