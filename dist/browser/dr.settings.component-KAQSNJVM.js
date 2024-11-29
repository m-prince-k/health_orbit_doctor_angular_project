import{a as _}from"./chunk-2UPRJZZV.js";import{a as C}from"./chunk-C6AMV2V7.js";import{a as S}from"./chunk-EYEZ5ZDZ.js";import{g as x}from"./chunk-KHRIAJVZ.js";import{a as P}from"./chunk-RCSGN6VN.js";import{a as D}from"./chunk-TPGEVIAX.js";import{a as h,b as w}from"./chunk-GJSJ32TK.js";import{A as y,a as s,b as d,c as n,r as b,z as v}from"./chunk-E7UTDSF2.js";import"./chunk-5NLL5WLP.js";import"./chunk-RVX4XTUI.js";import"./chunk-7IWRDXS4.js";import{ha as l,jb as m,l as f,r,vb as g}from"./chunk-OPMJ6RVE.js";import{a as p,b as c}from"./chunk-WWX6BADO.js";var I=`<div class="dr-settings wrapper">\r
    <div class="container-fluid">\r
        <div class="row">\r
            <div class="col-3">\r
                <div class="settingoptionsWrapper">\r
                    <h1 class="headline-bold title">Settings & Help</h1>\r
                    @for (item of settingOptions; track $index) {\r
                    <button class="settingBtn" (click)="enableActive($index)"\r
                        [ngClass]="activeIndex === $index ? 'active':''">\r
                        <div class="btnText">\r
                            <p class="body-medium mb-0 btn-text">{{item.label}}</p>\r
                            <p class="subtitle mb-0 btn-description">{{item.description}}</p>\r
                        </div>\r
                        <img src="../../../assets/icons/arrow-right.svg" />\r
                    </button>\r
                    }\r
                </div>\r
            </div>\r
            <div class="col-9">\r
\r
                @if(authService.loginRole === 'Admin'){\r
                    <div class="settingPanelWrapper">\r
                        @if(activeIndex === 0){\r
                            <ng-container>\r
                                <div class="profileInfoWrapper">\r
                                    <mat-expansion-panel [expanded]="true">\r
                                        <mat-expansion-panel-header>\r
                                            <mat-panel-title>AI Modal's Info</mat-panel-title>\r
                                        </mat-expansion-panel-header>\r
                                        <div class="expension-panel-body">\r
        \r
                                            <form class="profileForm" [formGroup]="modalForm">\r
                                                <div class="form-group">\r
                                                    <mat-label class="body-medium form-label">Audio AI Modal</mat-label>\r
                                                    <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                        <mat-select value="Healthorbit AI"\r
                                                            formControlName="audioModal">\r
                                                            @if(audioAIModal.length){\r
                                                                @for (item of audioAIModal; track $index) {\r
                                                                    <mat-option [value]="item.name">{{item?.name}}</mat-option>\r
                                                                }\r
                                                            }\r
                                                        </mat-select>\r
                                                    </mat-form-field>\r
                                                </div>\r
                                                <div class="form-group">\r
                                                    <mat-label class="body-medium form-label">Chat Completion AI Modal</mat-label>\r
                                                    <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                        <mat-select value="Healthorbit AI"\r
                                                            formControlName="chatCompletionModal">\r
                                                            @if(chatCompletionAIModal.length){\r
                                                                @for (item of chatCompletionAIModal; track $index) {\r
                                                                    <mat-option [value]="item.name">{{item?.name}}</mat-option>\r
                                                                }\r
                                                            }\r
                                                        </mat-select>\r
                                                    </mat-form-field>\r
                                                </div>\r
                                                <button type="button" class="action-btn" (click)="updateAIModal()" [disabled]="modalForm.invalid">\r
                                                    <p class="body-medium mb-0">Update</p>\r
                                                </button>\r
                                            </form>\r
                                        </div>\r
                                    </mat-expansion-panel>\r
                                </div>\r
                            </ng-container>\r
                        }\r
                    </div>\r
                }@else {\r
                    <div class="settingPanelWrapper">\r
                        @if(activeIndex === 0){\r
                        <ng-container>\r
                            <div class="profileInfoWrapper">\r
                                <mat-expansion-panel [expanded]="true">\r
                                    <mat-expansion-panel-header>\r
                                        <mat-panel-title>Profile Info</mat-panel-title>\r
                                    </mat-expansion-panel-header>\r
                                    <div class="expension-panel-body">\r
                                        @if(settingDetails.userDetails.name){\r
                                            <div class="profileInfo">\r
                                                <div class="profileImage">\r
                                                    <p class="heading-medium mb-0">{{settingDetails.userDetails.name! | initials}}</p>\r
                                                </div>\r
                                                <div class="profileDetails">\r
                                                    <p class="headline-bold mb-0">{{settingDetails.userDetails.name}}</p>\r
                                                    <p class="subtitle mb-0">{{settingDetails.userDetails.role}},HealthOrbit</p>\r
                                                    @if(settingDetails.userDetails.profileSpecialization){\r
                                                        <p class="patientSymptoms m-0" [matTooltip]="settingDetails.userDetails.profileSpecialization.join(',')">\r
                                                          @for (item of settingDetails.userDetails.profileSpecialization; track $index;let last = $last) {\r
                                                          <span class="subtitle m-0">{{item}}{{last?'':','}} </span>\r
                                                          }\r
                                                        </p>\r
                                                        }\r
                                                </div>\r
                                            </div>\r
                                        }\r
    \r
                                        <form class="profileForm" [formGroup]="profileForm">\r
                                            <div class="form-group">\r
                                                <mat-label class="body-medium form-label">Name</mat-label>\r
                                                <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                    <input type="text" matInput class="w-100" value="Aman Roy"\r
                                                        formControlName="name">\r
                                                </mat-form-field>\r
                                            </div>\r
                                            <div class="form-group">\r
                                                <mat-label class="body-medium form-label">Role</mat-label>\r
                                                <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                    <mat-select value="Doctor" formControlName="role">\r
                                                        <mat-option value="Doctor">Doctor</mat-option>\r
                                                    </mat-select>\r
                                                </mat-form-field>\r
                                            </div>\r
                                            <div class="form-group">\r
                                                <mat-label class="body-medium form-label">Specialization</mat-label>\r
                                                <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                    <mat-select value="Physical Medicine, Rehabilitation"\r
                                                        formControlName="specialization" multiple>\r
                                                        @for (item of specializations; track $index) {\r
                                                            <mat-option [value]="item?.id">{{item?.name}}</mat-option>\r
                                                        }\r
                                                    </mat-select>\r
                                                </mat-form-field>\r
                                                <!-- <app-search-dropdown [formgroup]="profileForm" [formcontrolname]="'specialization'" [dataSource]="specializations" [type]="'specialization'" [labelText]="'Specialization'" [placeholderText]="''" [selectedValues]="selectedSpecialization"></app-search-dropdown> -->\r
                                            </div>\r
    \r
                                            <div class="form-group">\r
                                                <mat-label class="body-medium form-label">Email</mat-label>\r
                                                <mat-form-field appearance="outline" class="w-100 form-field">\r
                                                    <input type="email" matInput class="w-100" value="amanroy@gmail.com"\r
                                                        formControlName="email">\r
                                                </mat-form-field>\r
                                            </div>\r
    \r
                                            <button type="button" class="action-btn" (click)="openConfrmationDialog()" [disabled]="profileForm.invalid">\r
                                                <p class="body-medium mb-0">Update</p>\r
                                            </button>\r
                                        </form>\r
                                    </div>\r
                                </mat-expansion-panel>\r
                                <mat-expansion-panel [expanded]="true">\r
                                    <mat-expansion-panel-header>\r
                                        <mat-panel-title>Change Password</mat-panel-title>\r
                                    </mat-expansion-panel-header>\r
                                    <div class="expension-panel-body">\r
                                        <form class="changePasswordForm" [formGroup]="changePasswordForm">\r
                                            <div class="form-group">\r
                                                <mat-label class="body-medium form-label">Current Password</mat-label>\r
                                                <mat-form-field appearance="outline" class="form-field">\r
                                                    <input matInput placeholder="Enter password"\r
                                                        [type]="!isPasswordVisible ? 'password' : 'text'"\r
                                                        class="input-control" formControlName="current_password">\r
                                                    <mat-icon matSuffix\r
                                                        (click)="isPasswordVisible = !isPasswordVisible">{{isPasswordVisible?\r
                                                        'visibility':'visibility_off'}} </mat-icon>\r
                                                </mat-form-field>\r
                                            </div>\r
    \r
                                            <div class="form-group">\r
                                                <mat-label class="body-medium form-label">New Password</mat-label>\r
                                                <mat-form-field appearance="outline" class="form-field">\r
                                                    <input matInput placeholder="Enter password"\r
                                                        [type]="!isNPasswordVisible ? 'password' : 'text'"\r
                                                        class="input-control" formControlName="new_password"\r
                                                        (input)="checkPasswordValidation($event)">\r
                                                    <mat-icon matSuffix\r
                                                        (click)="isNPasswordVisible = !isNPasswordVisible">{{isNPasswordVisible?\r
                                                        'visibility':'visibility_off'}} </mat-icon>\r
                                                </mat-form-field>\r
                                            </div>\r
                                            <div class="passwordValidationWrapper">\r
                                                <ul class="passwordValidationList">\r
                                                    @for (validation of passwordValidationRule; track $index) {\r
                                                    <li class="passwordValidationListItem">\r
                                                        <img [src]="validation.isValid ? '../../../assets/icons/tick-circle.svg' :'../../../assets/icons/validation.svg'"\r
                                                            alt="password validation" />\r
                                                        <p class="subtitle mb-0">{{validation.rule}}</p>\r
                                                    </li>\r
                                                    }\r
                                                </ul>\r
                                            </div>\r
                                            <div class="form-group">\r
                                                <mat-label class="body-medium form-label">Confirm Password</mat-label>\r
                                                <mat-form-field appearance="outline" class="form-field">\r
                                                    <input matInput placeholder="Enter password"\r
                                                        [type]="!isCPasswordVisible ? 'password' : 'text'"\r
                                                        class="input-control" formControlName="confirm_password">\r
                                                    <mat-icon matSuffix\r
                                                        (click)="isCPasswordVisible = !isCPasswordVisible">{{isCPasswordVisible?\r
                                                        'visibility':'visibility_off'}} </mat-icon>\r
                                                </mat-form-field>\r
                                            </div>\r
                                            <div class="passwordValidationWrapper">\r
                                                <ul class="passwordValidationList">\r
                                                    <li class="passwordValidationListItem">\r
                                                        <img [src]="changePasswordForm.get('confirm_password')?.invalid ? '../../../assets/icons/validation.svg' : '../../../assets/icons/tick-circle.svg'"\r
                                                            alt="password validation" />\r
                                                            {{changePasswordForm.get('confirm_password')?.hasError('mustMatch') ? 'Passwords do not match' : 'Passwords match'}}\r
                                                        <p class="subtitle mb-0">Matches with confirm new password</p>\r
                                                    </li>\r
                                                </ul>\r
                                            </div>\r
                                            <button type="button" class="action-btn" [disabled]="changePasswordForm.invalid" (click)="updatePassword()">\r
                                                <p class="body-medium mb-0">Update</p>\r
                                            </button>\r
                                        </form>\r
                                    </div>\r
                                </mat-expansion-panel>\r
                                <mat-expansion-panel [expanded]="true">\r
                                    <mat-expansion-panel-header>\r
                                        <mat-panel-title>Active Plan</mat-panel-title>\r
                                    </mat-expansion-panel-header>\r
                                    <div class="expension-panel-body">\r
                                        <div class="activPlanWrapper">\r
                                            <div class="planCard">\r
                                                <div class="planInfo">\r
                                                    <p class="planTitle headline-medium mb-0">Essentials</p>\r
                                                    <p class="plandescription subtitle mb-0">Your Al assistant that will\r
                                                        give you valuable time to focus on patient hyper-care</p>\r
                                                </div>\r
                                                <p class="planType headline-bold mb-0">Free</p>\r
                                            </div>\r
                                        </div>\r
                                    </div>\r
                                </mat-expansion-panel>\r
                            </div>\r
                        </ng-container>\r
                        }@else if(activeIndex === 1){\r
                        <ng-container>\r
                            <div class="clinicalNotesWrapper">\r
                                <mat-expansion-panel [expanded]="true">\r
                                    <mat-expansion-panel-header>\r
                                        <mat-panel-title>Clinical Note Preferences</mat-panel-title>\r
                                    </mat-expansion-panel-header>\r
                                    <div class="expension-panel-body">\r
                                        <div class="d-flex gap-4 mb-3 justify-content-between align-items-center">\r
                                            <mat-label class="body-medium">Do you want to set a default template?</mat-label>\r
                                            <div class="button r m-0" id="button-1">\r
                                                <input type="checkbox" class="checkbox"\r
                                                    (change)="setDefaultTemplate($event)"/>\r
                                                <div class="knobs"></div>\r
                                                <div class="layer"></div>\r
                                            </div>\r
                                        </div>\r
                                        <div class="select-group">\r
                                            <div class="row">\r
                                                <div class="col-7">\r
                                                    <mat-label>\r
                                                        <p class="body-medium mb-0">Select template </p>\r
                                                    </mat-label>\r
                                                </div>\r
                                                <div class="col-5">\r
                                                    <mat-select [value]="settingDetails.languageDetails.default_template" (valueChange)="updateSetting('default_template',$event)" [disabled]="!isDefaultChecked">\r
                                                        @for (template of templates; track $index) {\r
                                                        <mat-option [value]="template">{{template}}</mat-option>\r
                                                        }\r
                                                    </mat-select>\r
                                                </div>\r
                                            </div>\r
                                        </div>\r
                                    </div>\r
                                </mat-expansion-panel>\r
    \r
                                <mat-expansion-panel [expanded]="true">\r
                                    <mat-expansion-panel-header>\r
                                        <mat-panel-title>\r
                                            <div class="d-flex justify-content-between align-items-center">\r
                                                <p class="headline-medium mb-0">Language</p>\r
                                                <img src="../../../assets/icons/undo.svg"  (click)="onUndoClick($event)"/>\r
                                            </div>\r
                                        </mat-panel-title>\r
                                    </mat-expansion-panel-header>\r
                                    <div class="expension-panel-body">\r
                                        <div class="languageWrapper">\r
                                            <form [formGroup]="langugageForm">\r
                                                <div class="instructionWrapper">\r
                                                    <p class="instructionTitle mb-0 subtitle-medium">Choose your preferred\r
                                                        input language(s)</p>\r
                                                    <p class="instructionDescription subtitle ">HO.AI is capable of\r
                                                        understanding multilingual conversations between doctors and\r
                                                        patients, even when the discussion involves mixed languages or\r
                                                        refers to someone else's medical condition.</p>\r
                                                </div>\r
    \r
                                                <div class="select-group">\r
                                                    <div class="row align-items-center">\r
                                                        <div class="col-9">\r
                                                            <mat-label>\r
                                                                <p class="body-medium mb-0">Primary input language</p>\r
                                                                <p class="controlDescription">Select the langauage that you\r
                                                                    primarily use for conversing with patients</p>\r
                                                            </mat-label>\r
                                                        </div>\r
                                                        <div class="col-3">\r
                                                            <mat-select (valueChange)="updateSetting('primary_language', $event)" formControlName="primary_language">\r
                                                                @for (language of languageList; track $index) {\r
                                                                <mat-option\r
                                                                    [value]="language?.code">{{language?.name}}</mat-option>\r
                                                                }\r
                                                            </mat-select>\r
                                                        </div>\r
                                                    </div>\r
                                                </div>\r
                                                <div class="select-group">\r
                                                    <div class="row align-items-center">\r
                                                        <div class="col-9">\r
                                                            <mat-label>\r
                                                                <p class="body-medium mb-0">Secondary input language</p>\r
                                                                <p class="controlDescription">Select the language that you\r
                                                                    may converse in while interacting with patients</p>\r
                                                            </mat-label>\r
                                                        </div>\r
                                                        <div class="col-3">\r
                                                            <mat-select (valueChange)="updateSetting('secondary_language', $event)" formControlName="secondary_language">\r
                                                                @for (language of languageList; track $index) {\r
                                                                <mat-option\r
                                                                    [value]="language?.code">{{language?.name}}</mat-option>\r
                                                                }\r
                                                            </mat-select>\r
                                                        </div>\r
                                                    </div>\r
                                                </div>\r
    \r
    \r
                                                <div class="instructionWrapper">\r
                                                    <p class="instructionTitle mb-0 subtitle-medium">Choose your preferred\r
                                                        output language</p>\r
                                                    <p class="instructionDescription subtitle ">Select the preferred\r
                                                        language for the output generated by AI</p>\r
                                                </div>\r
    \r
                                                <div class="select-group">\r
                                                    <div class="row align-items-center">\r
                                                        <div class="col-9">\r
                                                            <mat-label>\r
                                                                <p class="body-medium mb-0">Output language</p>\r
                                                                <p class="controlDescription">Choose your preferred language\r
                                                                    for generating clinical notes</p>\r
                                                            </mat-label>\r
                                                        </div>\r
                                                        <div class="col-3">\r
                                                            <mat-select (valueChange)="updateSetting('output_language', $event)" formControlName="output_language">\r
                                                                @for (language of languageList; track $index) {\r
                                                                <mat-option\r
                                                                    [value]="language?.code">{{language?.name}}</mat-option>\r
                                                                }\r
                                                            </mat-select>\r
                                                        </div>\r
                                                    </div>\r
                                                </div>\r
    \r
                                            </form>\r
                                        </div>\r
                                    </div>\r
                                </mat-expansion-panel>\r
                            </div>\r
                        </ng-container>\r
                        }\r
                        @else if(activeIndex === 2){\r
                            <ng-container>\r
                                <div class="clinicalNotesWrapper">\r
                                    <h1>This Features Will coming soon</h1>\r
                                </div>\r
                            </ng-container>\r
                            }\r
                    </div>\r
                }\r
            </div>\r
        </div>\r
    </div>\r
</div>\r
\r
\r
\r
<ng-template #changeConfirmationModal>\r
    <div class="changeConfirmationModal">\r
        <div class="modalHeader d-flex justify-content-between align-items-center">\r
            <p class="headline-medium">Confirmation </p>\r
            <button class="btn" (click)="modalRef.close()"><img src="../../../assets/icons/close.svg" /></button>\r
        </div>\r
        <div class="modalBody">\r
            <div class="form-group">\r
                <mat-label class="body-medium form-label">Enter HO password</mat-label>\r
                <mat-form-field appearance="outline" class="form-field">\r
                    <input matInput placeholder="Enter password" [type]="!isCPasswordVisible ? 'password' : 'text'"\r
                        class="input-control" #confirmationPassword>\r
                    <mat-icon matSuffix (click)="isCPasswordVisible = !isCPasswordVisible">{{isCPasswordVisible?\r
                        'visibility':'visibility_off'}} </mat-icon>\r
                </mat-form-field>\r
            </div>\r
            <p class="subtitle changeInstruction">To update your details, please confirm your HealthOrbit\r
                password.</p>\r
        </div>\r
        <div class="modalFooter">\r
            <div class="ctaWrapper">\r
                <button class="cancelBtn btn" (click)="modalRef.close()">\r
                    <p class="body-medium mb-0">Cancel</p>\r
                </button>\r
                <button class="updateBtn btn" (click)="updateChanges()">\r
                    <p class="body-medium mb-0">Update</p>\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
</ng-template>`;var M=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.dr-settings mat-expansion-panel mat-expansion-panel-header mat-panel-title,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium,.dr-settings mat-expansion-panel mat-expansion-panel-header mat-panel-title{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.dr-settings{height:100%;overflow-y:auto;overflow-x:hidden}.dr-settings .settingoptionsWrapper{margin-top:18px;position:sticky;top:0;z-index:999}.dr-settings .settingoptionsWrapper .title{color:#a5666c;margin-top:18px}.dr-settings .settingoptionsWrapper .settingBtn{width:100%;border:1px solid #EAE7EE;background:transparent;border-radius:12px;padding:12px;text-align:left;display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}.dr-settings .settingoptionsWrapper .settingBtn.active{background-color:#ece4fc;border:1px solid #9973F0}.dr-settings .settingoptionsWrapper .settingBtn.active .btn-text{color:#592de8}.dr-settings .settingoptionsWrapper .settingBtn.active .btn-description{color:#554864}.dr-settings .settingPanelWrapper{max-width:720px;margin:0 auto;padding-top:43px}.dr-settings mat-expansion-panel{margin-bottom:12px;box-shadow:none;border:1px solid #E3DFE7;border-radius:12px}.dr-settings mat-expansion-panel mat-expansion-panel-header{border-bottom:1px solid #E3DFE7;border-bottom-right-radius:0;border-bottom-left-radius:0}.dr-settings mat-expansion-panel mat-expansion-panel-header mat-panel-title{color:#a5666c;font-family:Poppins,sans-serif}.dr-settings mat-expansion-panel mat-expansion-panel-header mat-panel-title div{width:100%}.dr-settings mat-expansion-panel .expension-panel-body{padding:24px 0;font-family:Poppins,sans-serif}.dr-settings mat-expansion-panel .expension-panel-body .profileInfo{display:flex;gap:10px;align-items:flex-start}.dr-settings mat-expansion-panel .expension-panel-body .profileImage{width:75px;height:75px;background:linear-gradient(135.63deg,#271465 28.7%,#bca1f4 119.11%);border:2px solid var(--Neutral-50, #FCFCFD);box-shadow:0 25px 40px -10px #00000029;color:#fff;display:flex;align-items:center;justify-content:center;border-radius:50%}.dr-settings mat-expansion-panel .expension-panel-body .profileDetails{padding-top:2px}.dr-settings mat-expansion-panel .expension-panel-body .profileForm,.dr-settings mat-expansion-panel .expension-panel-body .changePasswordForm{margin-top:32px}.dr-settings mat-expansion-panel .expension-panel-body .profileForm .form-group,.dr-settings mat-expansion-panel .expension-panel-body .changePasswordForm .form-group{margin-bottom:12px}.dr-settings mat-expansion-panel .expension-panel-body .profileForm .form-label,.dr-settings mat-expansion-panel .expension-panel-body .changePasswordForm .form-label{margin-bottom:4px;display:block}.dr-settings mat-expansion-panel .expension-panel-body .profileForm .form-field,.dr-settings mat-expansion-panel .expension-panel-body .changePasswordForm .form-field{font-family:Poppins,sans-serif}.dr-settings mat-expansion-panel .expension-panel-body .activPlanWrapper .planCard{padding:24px;display:flex;align-items:center;background-color:#ece4fc;border:1px solid #9973F0;border-radius:12px;justify-content:space-between}.dr-settings mat-expansion-panel .expension-panel-body .languageWrapper .instructionWrapper .instructionTitle{color:#a5666c}.dr-settings mat-expansion-panel .expension-panel-body .languageWrapper .instructionWrapper .instructionDescription{color:#827198}.dr-settings .action-btn{background-color:#4121b3;color:#fff;border:none;padding:10px 20px;border-radius:12px;height:44px}.dr-settings .action-btn:disabled{background-color:#e3dfe7}.dr-settings .passwordValidationWrapper{padding:12px 0}.dr-settings .passwordValidationWrapper .passwordValidationList{list-style:none;padding:0}.dr-settings .passwordValidationWrapper .passwordValidationListItem{display:flex;align-items:flex-start;gap:8px;margin-bottom:4px}.clinicalNotesWrapper .select-group{margin:10px 0}.clinicalNotesWrapper .select-group mat-select{font-size:1.4rem;font-weight:600;font-family:popins,sans-serif}.clinicalNotesWrapper .select-group .controlDescription{color:#827198}.changeConfirmationModal{max-width:480px;margin:0 auto;background-color:#fff;border-radius:12px}.changeConfirmationModal .modalHeader{padding:10px 12px}.changeConfirmationModal .modalBody{padding:24px;border-top:1px solid #E3DFE7;border-bottom:1px solid #E3DFE7}.changeConfirmationModal .modalBody .form-label{margin-bottom:6px;display:block}.changeConfirmationModal .modalBody .changeInstruction{color:#554864;margin-top:6px}.changeConfirmationModal .modalFooter{padding:10px 24px}.changeConfirmationModal .modalFooter .ctaWrapper{text-align:right}.changeConfirmationModal .modalFooter .ctaWrapper .cancelBtn{color:#4121b3;padding:8px 20px;margin-right:20px}.changeConfirmationModal .modalFooter .ctaWrapper .updateBtn{background-color:#4121b3;color:#fff;padding:8px 20px}
`;var F=class{constructor(){this.isPasswordVisible=!1,this.isNPasswordVisible=!1,this.isCPasswordVisible=!1,this.specializations=[],this.settingDetails={userDetails:{name:null,email:null,role:null,specialization:[],profileSpecialization:[]},languageDetails:{default_template:"SOAP",primary_language:"en",secondary_language:"en",output_language:"en"}},this.settingOptions=[{label:"Account Details",description:"Info about you and your preferences."}],this.passwordValidationRule=[{rule:"Must contain at least 8 characters",isValid:!1},{rule:"Must contain at least 1 number",isValid:!1},{rule:"Must contain at least 1 special character",isValid:!1},{rule:"Must contain at least 1 uppercase alpha character (A-Z) and Must contain at least 1 lowercase alpha character (a-z)",isValid:!1}],this.selectedTemplate="SOAP",this.selectedPrimaryLanguage="en",this.selectedSecondaryLanguage="en",this.selectedOutputLanguage="en",this.selectedSpecialization=[],this.pagination={search_key:"",search_column:"",page:1,per_page:999},this.templates=["SOAP","CHAP"],this.isDefaultChecked=!1,this.avialableAIModals=[{name:"Healthorbit AI",id:"Healthorbit AI"},{name:"Lama AI",id:"Lama AI"},{name:"SONET AI",id:"sonet ai"}],this.audioAIModal=[],this.chatCompletionAIModal=[],this.modalService=l(b),this.authService=l(w),this.translationService=l(D),this.encryptionService=l(h),this.conversationService=l(C),this.toasterService=l(y),this.doctorService=l(S),this.patientService=l(P)}ngOnInit(){this.activeIndex=0,this.initForm(),this.authService.loginRole==="Admin"?(this.fetchAIModal(),this.fetchSavedModal(),this.settingOptions=[{label:"AI Modal's Details",description:"Configure AI modal's according to your preference"}]):(this.fetchSpecialization(),this.fetchSettingDetails(),this.getSupportedLanguages())}fetchSavedModal(){this.doctorService.fetchSavedModal().subscribe({next:e=>{if(e&&e?.status===200){let a=e?.data?.filter(i=>i.model_category===1)[0].name,t=e?.data?.filter(i=>i.model_category===2)[0].name;console.log(a,t),this.modalForm.get("audioModal")?.setValue(a),this.modalForm.get("chatCompletionModal")?.setValue(t)}},error:e=>{}})}fetchAIModal(){this.doctorService.fetchAIModal().subscribe({next:e=>{e&&e?.status===200&&(this.audioAIModal=e?.data?.filter(a=>a?.model_category_id===1),this.chatCompletionAIModal=e?.data?.filter(a=>a?.model_category_id===2),console.log(this.audioAIModal,this.chatCompletionAIModal))},error:e=>{}})}fetchTemplateList(){let e=c(p({},this.pagination),{type:1});this.patientService.getPromptData(e).subscribe({next:a=>{a&&a?.status===200&&(this.templates=a?.data.map(t=>t?.key))},error:a=>{}})}onUndoClick(e){e.stopPropagation();let a={default_template:"SOAP",primary_language:"en",secondary_language:"en",output_language:"en"};try{r(this.conversationService.updateLanguageSetting(a)).then(t=>{t&&t?.status===200&&this.modalRef.close()}).catch(t=>{if(t)throw t}).finally(()=>{this.fetchSettingDetails()})}catch{}}updateAIModal(){let e=this.audioAIModal.filter(i=>i.name===this.modalForm.value.audioModal),a=this.chatCompletionAIModal.filter(i=>i.name===this.modalForm.value.chatCompletionModal),t=[...e,...a];this.doctorService.storeModal(t).subscribe({next:i=>{i&&i?.status}})}fetchSettingDetails(){r(this.conversationService.fetchSettingDetails()).then(e=>{if(e&&e?.data){this.authService.userData$.update(o=>o=p({},e?.data));let a=this.encryptionService.encrypt(e?.data);localStorage.setItem("userData",a),this.settingDetails.userDetails.name=e?.data?.full_name,this.settingDetails.userDetails.email=e?.data?.email,this.settingDetails.userDetails.role=e?.data?.role,this.settingDetails.userDetails.specialization=e?.data?.specialities.map(o=>o?.specialization_id),this.settingDetails.userDetails.profileSpecialization=e?.data?.specialities.map(o=>o?.name),this.profileForm.patchValue(this.settingDetails.userDetails);let t=(e?.data?.settings).reduce((o,u)=>Object.assign(o,{[u.name]:u.value}),{});this.settingDetails.languageDetails.default_template=t.default_template||"SOAP";let i=this.encryptionService.encrypt(this.settingDetails.languageDetails.default_template);localStorage.setItem("defaultTemplate",i),this.settingDetails.languageDetails.primary_language=t.primary_language||"en",this.settingDetails.languageDetails.secondary_language=t.secondary_language||"en",this.settingDetails.languageDetails.output_language=t.output_language||"en",this.langugageForm.patchValue(this.settingDetails.languageDetails)}}).catch(e=>{})}enableActive(e){this.activeIndex=e,this.activeIndex===1&&(this.isDefaultChecked=!1,this.fetchTemplateList())}fetchSpecialization(){r(this.doctorService.retrieveSpecialization({search_key:"",search_column:"",page:1,per_page:9999})).then(e=>{e&&e?.data&&(this.specializations=e.data.sort((a,t)=>{let i=a.name.toUpperCase(),o=t.name.toUpperCase();return i<o?-1:i>o?1:0}))}).catch(e=>{})}getSupportedLanguages(){r(this.translationService.getSupportedLangugae()).then(e=>{e&&e?.data&&(this.languageList=e.data)})}initForm(){this.profileForm=new d({name:new n("",[s.required]),role:new n("",[s.required]),specialization:new n("",[s.required]),email:new n("",[s.required])}),this.changePasswordForm=new d({current_password:new n("",[s.required]),new_password:new n("",[s.required,s.pattern(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)]),confirm_password:new n("",[s.required])},{validators:x("new_password","confirm_password")}),this.langugageForm=new d({default_template:new n("SOAP",[s.required]),primary_language:new n("en",[s.required]),secondary_language:new n("en",[s.required]),output_language:new n("en",[s.required])}),this.modalForm=new d({audioModal:new n("",[s.required]),chatCompletionModal:new n("",[s.required])})}checkPasswordValidation(e){let a=e.target.value;a&&this.passwordValidationRule.forEach(t=>{switch(t.rule){case"Must contain at least 8 characters":t.isValid=a.length>=8;break;case"Must contain at least 1 number":t.isValid=a.match(/[0-9]/)!==null;break;case"Must contain at least 1 special character":t.isValid=a.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)!==null;break;case"Must contain at least 1 uppercase alpha character (A-Z) and Must contain at least 1 lowercase alpha character (a-z)":t.isValid=a.match(/[a-z]/)!==null&&a.match(/[A-Z]/)!==null;break;default:t.isValid=!1;break}})}openConfrmationDialog(){this.modalRef=this.modalService.open(this.changeConfirmationModal)}setDefaultTemplate(e){this.isDefaultChecked=(e?.target).checked}updateChanges(){let e=this.confirmationPassword.nativeElement.value;if(e&&this.profileForm.valid){let a=c(p({},this.profileForm.value),{current_password:e,specialization:this.profileForm.value.specialization.join(",")});r(this.conversationService.updateDetails(a)).then(t=>{t&&t?.status===200&&(this.fetchSettingDetails(),this.modalRef.close())}).catch(t=>{t&&this.modalRef.close()})}}updatePassword(){if(this.changePasswordForm.valid){let e={current_password:this.changePasswordForm.value.current_password,password:this.changePasswordForm.value.new_password,password_confirmation:this.changePasswordForm.value.confirm_password};try{r(this.conversationService.updatePasswordDetails(e)).then(a=>{a&&a?.status===200&&this.modalRef.close()}).catch(a=>{if(a)throw a})}catch{}}}updateSetting(e,a){let t=a;if(t){let i={[e]:t};try{r(this.conversationService.updateLanguageSetting(i)).then(o=>{o&&o?.status===200&&this.modalRef.close()}).catch(o=>{if(o)throw o}).finally(()=>this.fetchSettingDetails())}catch{}}}static{this.propDecorators={changeConfirmationModal:[{type:m,args:["changeConfirmationModal",{static:!0}]}],confirmationPassword:[{type:m,args:["confirmationPassword"]}]}}};F=f([g({selector:"app-dr-settings",standalone:!0,imports:[v,_],template:I,styles:[M]})],F);export{F as DrSettingsComponent};
