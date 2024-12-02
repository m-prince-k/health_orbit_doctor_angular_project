import{a as n,b as _,c as s,d as ct,e as P,f as g,g as u,i as mt,j as ht}from"./chunk-SOUBWLHR.js";import{a as C}from"./chunk-2UPRJZZV.js";import{a as f}from"./chunk-JLWTMGX5.js";import"./chunk-HUYSEPN2.js";import{a as w,b as dt}from"./chunk-VFNXWVHD.js";import{A as S,a as L,b as x,c as v,e as tt,f as et,g as it,l as ot,n as st,r as at,v as nt,w as rt,x as lt,y as pt,z as h}from"./chunk-4VTRN7CA.js";import"./chunk-5NLL5WLP.js";import{j as y}from"./chunk-LNJG4CY6.js";import{k as q,l as Z,m as K,o as J,p as Q,s as X}from"./chunk-7IWRDXS4.js";import{D as O,F as M,K as z,L as H,Rb as Y,V as G,W as T,c as E,f as U,ha as a,ia as j,ic as A,jb as m,l,n as D,s as $,vb as p,xb as d,ya as F,yb as N,za as V}from"./chunk-OPMJ6RVE.js";import{a as R}from"./chunk-WWX6BADO.js";var ft=`<div class="startWrapper-history">\r
    <div class="startWrapper custom-scroll">\r
        <ng-container>\r
            <div class="welcomeScreen">\r
                @if(!isThreadStart){\r
                <h1 class="welcomeMsg font72-700 m-0 pb-1 pt-4">Hi <span class="doctorName">{{authService.userData$().full_name}}</span></h1>\r
                <p class="welcomeDescription font35-500 m-0">How can I help you, today?</p>\r
                <div class="optionsWrapper">\r
                    @for (option of userOption; track $index) {\r
                    <button class="optionBtn"  [class.highlight]="isHighlightOption.includes($index)" (click)="startSession($index, option.label)" [class.active]="activeIndex === $index">\r
                        <p class="body-medium  optionTitle">{{option.label}}  \r
                            @if(option.isComingSoon){\r
                                <span class="comingSoon subtitle-medium">Coming Soon</span>\r
                            }</p>\r
                        <p class="subtitle m-0">{{option.description}}</p>\r
                    </button>\r
                    }\r
                </div>\r
                }@else {\r
                <app-conversation-thread style="width: 100%;">\r
                    <app-conversation-message [messages]="dummyMessages"></app-conversation-message>\r
                </app-conversation-thread>\r
                }\r
                @if(isSessionStart){\r
                <div class="suggestionBox">\r
                    <app-suggestion-box (emitoption)="selectOption($event)" (close)="closeSession($event)" [isShowForm]="isShowForm" [isShowResult]="isShowResult" [patientFormStatus]="patientFormStatus" [processStatus]="processStatus" [userOption]="userSelectOption"></app-suggestion-box>\r
                </div>\r
            }@else {\r
                <div class="promptBox" [style.display]="isFollowUpForm ? 'block':'flex'">\r
                    @if(isFollowUpForm){\r
                        <ng-container>\r
                            <form [formGroup]="followUpForm">\r
                                <div class="form-group">\r
                                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                                        <mat-label>Patient Type</mat-label>\r
                                        <mat-select placeholder="e.g In-patient *" class="selectSymptomes"\r
                                            formControlName="patientType">\r
                                            <mat-option [value]="1">In-Patient</mat-option>\r
                                            <mat-option [value]="2">Out-Patient</mat-option>\r
                                        </mat-select>\r
                                    </mat-form-field>\r
                                </div>\r
                                <div class="form-group">\r
                                    <!-- <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                                        <mat-label>Symptoms (enter as comma separated values)</mat-label>\r
                                        <mat-select placeholder="e.g. Fever, Cold, Cough..." multiple="true"\r
                                            class="selectSymptomes" formControlName="symptoms">\r
                                        @for (option of symtomsArray; track option) {\r
                                            <mat-option [value]="option">{{option}}</mat-option>\r
                                            }\r
                                        </mat-select>\r
                                    </mat-form-field> -->\r
                                    <app-search-dropdown [formgroup]="followUpForm" [formcontrolname]="'symptoms'"></app-search-dropdown>\r
                                </div>\r
                            </form>\r
                            <div class="clear-all-inputs">\r
                                @if (hasAnyValue()) {\r
                                    <button class="clear-all" (click)="clearAll()">Clear All</button>\r
                                }\r
                                <button class="start-consultation" (click)="createFollowUpCard()" [disabled]="isFollowUpConversation">\r
                                    @if (followUpForm.valid) {\r
                                    <img src="../../../../assets/icons/dr-home/patient-session/go-active.svg" alt="go">\r
                                    }@else {\r
                                    <img  src="../../../../assets/icons/dr-home/patient-session/go.svg"\r
                                        alt="go">\r
                                    }\r
                                </button>\r
                            </div>\r
                        </ng-container>\r
                    }@else {\r
                        <div id="promptinput" class="promptinput" (click)="startConversation()" >\r
                            <p class="m-0 body">Select any option to get started</p>\r
                        </div>\r
                        <button class="btn p-0" >\r
                        <img src="../../../assets/icons/dr-home/patient-session/go.svg" alt="generatebtn" class="btnimg">\r
                            <!-- <p class="body-medium m-0">Go</p> -->\r
                        </button>\r
                    }\r
                </div>\r
                }\r
\r
            </div>\r
        </ng-container>\r
    </div>\r
    <!-- <div class="actions">\r
        <img src="assets/icons/sidebar/toggale.svg" alt="toggale" (click)="isHistory=!isHistory">\r
        <img src="assets/icons/sidebar/add-square.svg" alt="add">\r
    </div> -->\r
    @if(isHistory){\r
    <div class="history"><app-dr-history></app-dr-history></div>\r
    }\r
</div>`;var gt=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.startWrapper-history{display:flex;position:relative}.startWrapper-history .startWrapper{flex:1;background-color:#f2f0f4;border-radius:12px;height:calc(100vh - 100px);position:relative;overflow-y:auto;scroll-behavior:smooth}.startWrapper-history .startWrapper .welcomeScreen{max-width:1000px;margin:0 auto;display:flex;align-items:center;flex-direction:column;height:100%}@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape){.startWrapper-history .startWrapper .welcomeScreen{max-width:100%;padding:0 100px}}.startWrapper-history .startWrapper .welcomeMsg{background:linear-gradient(to right,#592de8,#b8858a);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:4px}.startWrapper-history .startWrapper .welcomeDescription{color:#827198}.startWrapper-history .startWrapper .optionsWrapper{display:flex;flex-wrap:wrap;gap:12px;margin-top:50px}.startWrapper-history .startWrapper .optionsWrapper .optionBtn{border:none;background:#fcfcfd;padding:24px;border-radius:12px;border:1px solid #EAE7EE;text-align:left;flex:0 0 320px;transition:all .3s ease-in-out;border:3px solid transparent;color:#000}.startWrapper-history .startWrapper .optionsWrapper .optionBtn.active{background-color:#592de8;color:#fff}.startWrapper-history .startWrapper .optionsWrapper .optionBtn.highlight{animation:highlightoption 1s ease-in infinite}.startWrapper-history .startWrapper .optionsWrapper .optionBtn .optionTitle{margin-bottom:8px;display:flex;align-items:center;justify-content:space-between}.startWrapper-history .startWrapper .optionsWrapper .optionBtn .optionTitle .comingSoon{padding:3px 13px;background-color:#ece4fc;border-radius:64px}.startWrapper-history .startWrapper .promptBox{border:2px solid #827198;width:100%;background:#fff;border-radius:8px;padding:10px;display:flex;align-items:flex-end;margin-right:8px;margin-top:auto;margin-bottom:24px;position:sticky;bottom:24px;z-index:999}.startWrapper-history .startWrapper .promptBox .promptinput{background:transparent;border:none;width:100%;padding:8px 12px;margin-right:8px}.startWrapper-history .startWrapper .promptBox .promptinput:focus{border:none;outline:none}.startWrapper-history .startWrapper .promptBox .generateButton{right:10px;border:none;border-radius:8px;background:#4121b3;color:#fff;flex:0 0 auto;display:flex;align-items:center;padding:10px 20px}.startWrapper-history .startWrapper .promptBox .generateButton:disabled{filter:grayscale(1);opacity:.2}.startWrapper-history .startWrapper .promptBox .generateButton .btnimg{margin-right:8px}.startWrapper-history .startWrapper .suggestionBox{position:sticky;margin-top:auto;z-index:999;width:100%;bottom:24px}.startWrapper-history .history{flex:0 0 240px;padding:0 0 0 16px;background:#fff}.startWrapper-history .actions{position:absolute;top:12px;right:12px;display:flex;align-items:center;justify-content:center;gap:12px}.startWrapper-history .actions img{cursor:pointer}.startWrapper-history .clear-all-inputs{display:flex;gap:20px;justify-content:flex-end;margin-top:16px}.startWrapper-history .clear-all-inputs button{padding:0;border:none;background:transparent}.startWrapper-history .clear-all-inputs .clear-all{font-size:1.4rem;font-weight:600;line-height:23.8px;color:#4121b3;text-align:left}@keyframes highlightoption{0%{border:3px solid transparent}to{border:3px solid #592DE8}}
`;var ut=`<ng-container>\r
    <div class="suggestionBoxBorderWrapper" [ngStyle]="{height: !isShowForm ? '453px' : 'auto'}">\r
        <div class="suggestionBoxWrapper h-100">\r
            @if(!isShowForm){\r
            <form [formGroup]="searchForm">\r
                <div class="searchWrapper">\r
                    <img src="../../../../assets/icons/search.svg" alt="search">\r
                    <input type="text" name="search" id="search" class="search body"\r
                        placeholder="Search patient by ID Or Name" formControlName="searchControl">\r
                    <img src="../../../../assets/icons/close.svg" alt="search" (click)="closeSuggestionBox()">\r
                </div>\r
            </form>\r
            }\r
            @if(isShowResult && !isUserFound){\r
            @if (isShowForm) {\r
            <div class="d-flex align-items-center justify-content-end">\r
                <img src="../../../../assets/icons/close.svg" alt="backbtn" (click)="closeSuggestionBox()">\r
            </div>\r
            }\r
            <div class="resultWrapper custom-scroll">\r
                <ul class="resultList">\r
                    @if(!isShowForm){\r
                    <!-- @if (filteredResult && filteredResult.length) { -->\r
                    @for (patient of filteredResult; track $index) {\r
                    <li class="resultListItem" (click)="showExistingPatient(patient)">\r
                        <div class="d-flex align-items-center resultItem">\r
                            <div class="userAvatar" [class.skeleton]="isLoading">\r
                                @if(!isLoading){\r
                                <p class="m-0 body-bold">{{patient.name | initials}}</p>\r
                                }\r
                            </div>\r
                            <div class="userInfo" >\r
                                <p class="patientName body-medium" [class.skeleton]="isLoading">\r
                                    @if(!isLoading){\r
                                        {{patient.name}}\r
                                    }\r
                                    </p>\r
                                <p class="patientInfo subtitle" [class.skeleton]="isLoading">\r
                                    <span class="patientId">@if(!isLoading){\r
                                        ID: {{patient.patient_id ? patient.patient_id : '--'}}<span\r
                                            class="divider px-2">|</span><span class="patientDetails">{{patient.gender ?\r
                                            patient.gender : '--'}}, {{patient.age ? patient.age + 'Yrs' : '--'}}\r
                                            {{patient.location}}</span>\r
                                        }</span>\r
                                </p>\r
                            </div>\r
                        </div>\r
                        <img src="assets/icons/rightArrow.svg" alt="goright" class="arrowIcon" />\r
                    </li>\r
                    }\r
                    @if (filteredResult && filteredResult.length) {\r
                    <hr class="hr-text" data-content="OR">\r
                    <div class="container">\r
                        <div class="addNewPatientWrapper">\r
                            <!-- <p class="body w-75">Sure! It seems like there is no patient registered with this ID or Name <span\r
                                    class="patientId body-bold">{{conversationService.patientId$()}}</span> To "<span\r
                                    class="body-bold">Add New\r
                                    Patient</span>", please enter the patient details.</p> -->\r
                            <p class="body w-100">A patient with the same detail already exists. If you want to create\r
                                new patient, click on "Add patient details".</p>\r
                            <ul class="optionList">\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta body-medium" (click)="showAddForm()">Add patient\r
                                        details</button>\r
                                </li>\r
                            </ul>\r
                        </div>\r
                    </div>\r
                    }@else {\r
                    <div class="container">\r
                        <div class="addNewPatientWrapper">\r
                            <p class="body w-75">Sure! It seems like there is no patient registered with this ID <span\r
                                    class="patientId body-bold">{{conversationService.patientId$()}}</span> To "<span\r
                                    class="body-bold">Add New\r
                                    Patient</span>", please enter the patient details.</p>\r
                            <ul class="optionList">\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta body-medium" (click)="showAddForm()">Add patient\r
                                        details</button>\r
                                </li>\r
                            </ul>\r
                        </div>\r
                    </div>\r
                    }\r
\r
                    }@else {\r
                    <!-- }@else { -->\r
                    <app-patient-form [formStatus]="patientFormStatus" [processStatus]="processStatus"\r
                        (emitPatientDetails)="submitPatientDetails($event)" (emitThreadOption)="chooseOption($event)"\r
                        [componentType]="'Form'"></app-patient-form>\r
                    <!-- } -->\r
                    }\r
                </ul>\r
            </div>\r
            }@else if(isUserFound && !isShowResult) {\r
            <ng-container>\r
                <button class="btn d-flex align-items-center justify-content-between" id="backToSearch">\r
                    <img src="../../../../assets/icons/backbtn.svg" alt="backbtn" (click)="backtoSearch()">\r
                    <img src="../../../../assets/icons/close.svg" alt="backbtn">\r
                </button>\r
                @if(existingPatient){\r
                <div class="patientFoundWrapper">\r
                    <div class="resultCard">\r
                        <div class="patientCard d-flex align-items-start">\r
                            <div class="profileImg">\r
\r
                            </div>\r
                            <div class="details">\r
                                <p class="headline-medium m-0">{{existingPatient?.name}}</p>\r
                                <p class="subtitle m-0">{{existingPatient?.gender | titlecase }},\r
                                    {{existingPatient?.age}} Yrs,\r
                                    {{existingPatient?.location}}</p>\r
                                <p class="subtitle m-0">ID : {{existingPatient?.patient_id}}</p>\r
                            </div>\r
                        </div>\r
                        <div class="doctorCard d-flex align-items-center">\r
                            <div class="profileImg">\r
\r
                            </div>\r
                            <div class="details">\r
                                <p class="body-medium m-0">{{existingPatient?.doctor_name}}</p>\r
                                <p class="subtitle m-0">Physical Medicine and Rehabilitation</p>\r
                            </div>\r
                        </div>\r
\r
                    </div>\r
                    <p class="body">Well, <span class="body-bold">{{existingPatient?.name}}</span> has a followup\r
                        session with <span class="body-bold">{{existingPatient?.doctor_name}}</span>. Would like start\r
                        the followup session?</p>\r
\r
                    <ul class="optionList">\r
                        @if (existingUserOptionsList && existingUserOptionsList.length) {\r
                        @for (option of existingUserOptionsList; track $index) {\r
                        <li class="optionlistItem">\r
                            <button class="optioncta body-medium"\r
                                (click)="chooseOption(option.value)">{{option.label}}</button>\r
                        </li>\r
                        }\r
                        }\r
                    </ul>\r
                </div>\r
                }\r
            </ng-container>\r
            }@else if(!isUserFound && !isShowResult) {\r
            <div class="noResultWrapper">\r
                <img src="../../../../assets/icons/noResult.svg" alt="no result">\r
            </div>\r
            }\r
\r
        </div>\r
    </div>\r
</ng-container>`;var vt=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.suggestionBoxBorderWrapper{border:2px solid #827198;padding:8px;border-radius:8px;background:#fff;width:100%;height:100%}.suggestionBoxBorderWrapper .suggestionBoxWrapper{background:#fcfcfd;width:100%;padding:12px;border-radius:8px;overflow:hidden}.suggestionBoxBorderWrapper .suggestionBoxWrapper .clear-all-inputs{display:flex;gap:20px;justify-content:flex-end;margin-top:16px}.suggestionBoxBorderWrapper .suggestionBoxWrapper .clear-all-inputs button{padding:0;border:none;background:transparent}.suggestionBoxBorderWrapper .suggestionBoxWrapper .clear-all-inputs .clear-all{font-family:Poppins;font-size:14px;font-weight:600;line-height:23.8px;color:#4121b3;text-align:left}.suggestionBoxBorderWrapper .searchWrapper,.suggestionBoxBorderWrapper .search{width:100%}.suggestionBoxBorderWrapper .searchWrapper{display:flex;align-items:center}.suggestionBoxBorderWrapper .search{padding:9px;border:none;background:#fcfcfd}.suggestionBoxBorderWrapper .search:focus,.suggestionBoxBorderWrapper .search:focus-visible{outline:none;border:none}.suggestionBoxBorderWrapper .resultWrapper{height:calc(100% - 90px);overflow-y:auto;overflow-x:hidden}.suggestionBoxBorderWrapper .noResultWrapper{display:flex;align-items:center;justify-content:center;height:calc(100% - 45px)}.suggestionBoxBorderWrapper .resultList{padding:0}.suggestionBoxBorderWrapper .resultList .resultListItem{list-style:none;display:flex;align-items:center;justify-content:space-between;padding:6px;margin:12px 0;border:1px solid transparent;cursor:pointer}.suggestionBoxBorderWrapper .resultList .resultListItem .arrowIcon{display:none}.suggestionBoxBorderWrapper .resultList .resultListItem:hover{background:#f7f4fe;border-radius:12px;border:1px solid #D6C4F7}.suggestionBoxBorderWrapper .resultList .resultListItem:hover .arrowIcon{display:block}.suggestionBoxBorderWrapper .resultList .resultListItem .resultItem{flex:0 0 calc(100% - 27px)}.suggestionBoxBorderWrapper .resultList .userAvatar{flex:0 0 50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative;background-color:#dddbdd;margin-right:10px;overflow:hidden}.suggestionBoxBorderWrapper .resultList .userAvatar:is(.skeleton):after{content:"";position:absolute;inset:0;background-image:linear-gradient(90deg,#fff0 0,#fff3 20%,#ffffff80 60%,#fff0);z-index:999;animation:shimmer 5s infinite;transform:translate(-100%)}.suggestionBoxBorderWrapper .resultList .userAvatar:not(.skeleton){border:1px solid #EAE7EE;background:#40aadf33;background-image:linear-gradient(163deg,#d7a6e3,#a494f2 23%,#592de8 94%);color:#fff}.suggestionBoxBorderWrapper .resultList .userInfo{position:relative;flex:0 0 50%}.suggestionBoxBorderWrapper .resultList .userInfo .patientName{position:relative;overflow:hidden;background-color:#dddbdd;height:10px}.suggestionBoxBorderWrapper .resultList .userInfo .patientName:is(.skeleton){margin-bottom:8px;width:50%}.suggestionBoxBorderWrapper .resultList .userInfo .patientName:is(.skeleton):after{content:"";position:absolute;inset:0;background-image:linear-gradient(90deg,#fff0 0,#fff3 20%,#ffffff80 60%,#fff0);z-index:999;animation:shimmer 5s infinite;transform:translate(-100%)}.suggestionBoxBorderWrapper .resultList .userInfo .patientName:not(.skeleton){height:100%;background-color:transparent;margin-bottom:0}.suggestionBoxBorderWrapper .resultList .userInfo .patientInfo{color:#554864;position:relative;overflow:hidden;background-color:#dddbdd;height:10px}.suggestionBoxBorderWrapper .resultList .userInfo .patientInfo:is(.skeleton){margin-bottom:8px}.suggestionBoxBorderWrapper .resultList .userInfo .patientInfo:is(.skeleton):after{content:"";position:absolute;inset:0;background-image:linear-gradient(90deg,#fff0 0,#fff3 20%,#ffffff80 60%,#fff0);z-index:999;animation:shimmer 5s infinite;transform:translate(-100%)}.suggestionBoxBorderWrapper .resultList .userInfo .patientInfo:not(.skeleton){height:100%;background-color:transparent;margin-bottom:0}.suggestionBoxBorderWrapper .resultList .userInfo .patientInfo .divider{color:#afa3bc}.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard{background:#f2f0f4;border:1px solid #EAE7EE;width:50%;border-radius:12px;margin-bottom:8px;margin-top:24px}.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard .patientCard,.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard .doctorCard{padding:20px 24px}.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard .patientCard .profileImg,.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard .doctorCard .profileImg{width:50px;height:50px;border-radius:50%;background:red;margin-right:8px}.suggestionBoxBorderWrapper .patientFoundWrapper .resultCard .patientCard{border-bottom:1px solid #EAE7EE}.optionList{padding:0;list-style:none}.optionList .optionlistItem{margin:9px 0}.optionList .optioncta{background:none;border:none;padding:0;color:#4b26d2}.formControl{all:unset;width:100%}.formControl::placeholder{color:#afa3bc}.submitCta{all:unset}.error-msg{font-size:12px}.hr-text{line-height:1em;position:relative;outline:0;border:0;color:#000;text-align:center;height:1.5em;opacity:.5}.hr-text:before{content:"";background:linear-gradient(to right,transparent,#818078,transparent);position:absolute;left:0;top:50%;width:100%;height:1px}.hr-text:after{content:attr(data-content);position:relative;display:inline-block;color:#000;padding:0 .5em;line-height:1.5em;color:#818078;background-color:#fcfcfa}@keyframes shimmer{to{transform:translate(100%)}}
`;var I=class{constructor(t){this.mat_date_locale=t,this.isShowResult=!1,this.isAddNewPatient=!1,this.isUserFound=!1,this.isShowForm=!1,this.isLoading=!1,this.bloodGroup=["A+","A-","B+","B-","AB+","AB-","O+","O-"],this.symtomsArray=["Acid and chemical burns","Allergies","Animal and human bites","Ankle problems","Back problems","Blisters","Bowel incontinence","Breast pain","Breast swelling in men","Breathlessness and cancer","Burns and scalds","Calf problems","Cancer related fatigue","Catarrh","Chronic pain","Constipation","Cold sore","Cough","Cuts and grazes","Chest pain","Dehydration","Diarrhoea","Dizziness (lightheadedness)","Dry mouth","Earache","Eating and digestion with cancer","Elbow problems","Farting","Feeling of something in your throat (Globus)","Fever in adults","Fever in children","Flu","Foot problems","Genital symptoms","Hair loss and cancer","Hay fever","Headaches","Hearing loss","Hip problems","Indigestion","Insect bites and stings","Itchy bottom","Itching","Knee problems","Living well with COPD","Living with chronic pain","Migraine","Mouth ulcer","Neck problems","Nipple discharge","Nipple inversion (inside out nipple)","Nosebleed","Pain and cancer","Skin rashes in children","Shortness of breath","Shoulder problems","Skin rashes in children","Soft tissue injury advice","Sore throat","Stomach ache and abdominal pain","Sunburn","Swollen glands","Testicular lumps and swellings","Thigh problems","Tick bites","Tinnitus","Toothache","Urinary incontinence","Urinary incontinence in women","Urinary tract infection (UTI)","Urinary tract infection (UTI) in children","Vaginal discharge","Vertigo","Vomiting in adults","Vomiting in children and babies","Warts and verrucas","Warts and verrucas","Wrist, hand and finger problems"],this.emitoption=new F,this.close=new F(!1),this.patientData=[{patientName:"Corbin Carroll",patientId:"GP-0162-HPRSC",patientDetails:"Male, 32 Yrs, California"},{patientName:"Corbin Carroll",patientId:"GP-0181-HPRSC",patientDetails:"Male, 32 Yrs, California"},{patientName:"Corbin Carroll",patientId:"GP-0111-HPRSC",patientDetails:"Male, 32 Yrs, California"},{patientName:"Corbin Carroll",patientId:"GP-0126-HPRSC",patientDetails:"Male, 32 Yrs, California"}],this.filteredResult=[],this.optionsList=[{label:"Start New Consultation",value:"Start New Consultation"}],this.existingUserOptionsList=[{label:"No! Start New Consultation",value:"Start New Consultation"}],this.patientCache={},this.cachedResults=[],this.conversationService=a(f),this.router=a(y),this.encryptionService=a(w),this.toasterService=a(S),this.minDate=new Date(1900,0,1),this.maxDate=new Date,this.switchPlaceholder()}switchPlaceholder(){switch(this.mat_date_locale){case"en-US":this.dobPlaceHolder="MM/DD/YYYY";return;case"en-GB":this.dobPlaceHolder="DD/MM/YYYY";return;case"jp-JP":default:this.dobPlaceHolder="YYYY/MM/DD"}}ngOnInit(){this.initForm(),this.userOption==="Start Consultation"&&this.fetchPatient(""),this.searchForm.get("searchControl")?.valueChanges.pipe(M(100),z(),G(t=>t?(this.isLoading=!0,this.searchPatients(t).pipe(H(()=>this.isLoading=!1))):(this.isShowResult=!1,this.isAddNewPatient=!1,this.filteredResult=[],D(this.filteredResult)))).subscribe()}onKeydown(t){if(t.key==="Enter"){t.preventDefault();let i=t.target.closest("form")?.querySelectorAll('input, select, textarea, button, [tabindex]:not([tabindex="-1"])');if(i){let o=Array.prototype.slice.call(i),r=o.indexOf(t.target),c=o[r+1];c&&c.focus()}}}isSearchingForName(t){/^[a-zA-Z\s]*$/.test(t)?(this.addPatientForm.get("patientName")?.setValue(t),this.addPatientForm.get("patientId")?.setValue("")):(this.addPatientForm.get("patientName")?.setValue(""),this.addPatientForm.get("patientId")?.setValue(t))}isInvalidInput(t,e){return!!(this.addPatientForm.get(t)?.hasError(e)&&this.addPatientForm.get(t)?.touched)}initForm(){this.searchForm=new x({searchControl:new v("")})}submitPatientDetails(t){t&&(this.emitoption.emit(s.Start_New_Conversation),this.conversationService.conversationType.set(s.Start_New_Conversation),this.conversationService.patientDetails$.set(R({},t)))}searchPatients(t){return new E(e=>{let i=this.filteredResult;t?this.patientCache[t]?(this.filteredResult=this.patientCache[t],e.next(),setTimeout(()=>this.isLoading=!1,1e3)):this.fetchPatient(t).subscribe({next:o=>{this.patientCache[t]=o?.data||[],this.filteredResult=this.patientCache[t],e.next()},error:o=>{this.filteredResult=[],e.error(o)},complete:()=>{setTimeout(()=>this.isLoading=!1,1e3)}}):(this.filteredResult=i,e.next(),setTimeout(()=>this.isLoading=!1,1e3))})}fetchPatient(t){return this.conversationService.searchPatient({search_key:t}).pipe($(e=>{if(e){let i=this.encryptionService.encrypt(e?.data?.lastconsultation_id);localStorage.setItem("last_consultation_id",i),e?.data?.length?this.isShowResult=!0:(this.isAddNewPatient=!0,this.isShowResult=!0)}return setTimeout(()=>this.isLoading=!1,1e3),e}),O(e=>(this.isShowResult=!0,D({data:[]}))))}showExistingPatient(t){console.log(t,"patientDetails"),this.isUserFound=!1,this.isShowResult=!1,this.existingPatient=t,this.conversationService.patientId$.set(this.existingPatient.patient_id),this.conversationService.existingPatientDetails$.set(this.existingPatient);let e={patient_id:t?.patient_id,uuid:t?.uuid,name:t?.name,gender:t?.gender,age:t?.age,location:"",doctor_id:+localStorage.getItem("doctorId"),time_slot:"",height:t?.height,weight:t?.weight,symptoms:"",patient_type:"",blood:t?.bloodGroup,avatar:null,current_medication:null,policy_enrolled:!1,assign_to:null,session_type:1,disableValidation:0};this.conversationService.startConsultation(e).subscribe({next:i=>{if(i&&i?.status===200){localStorage.removeItem("last_consultation_id");let o=this.encryptionService.encrypt(i.data?.consultation_model_id);localStorage.setItem("last_consultation_id",o);let r=t?.uuid?t?.uuid:this.encryptionService.getDecryptedData("patientId"),c=this.encryptionService.encrypt(s.Start_New_Conversation);localStorage.setItem("session_type",c),this.conversationService.selectedLangugae.set("en"),this.router.navigate([`/doctor/new-consultation/${r}`])}},error:i=>{this.toasterService.showToaster({title:"Error",message:i?.error?.message},"error-light")},complete:()=>{}})}startConsultation(t,e){let i={patient_id:t?.patient_id,uuid:t?.uuid,name:t?.name,gender:t?.gender,age:t?.age,location:"",doctor_id:+localStorage.getItem("doctorId"),time_slot:"",height:t?.height,weight:t?.weight,symptoms:"",patient_type:"",blood:t?.bloodGroup,avatar:null,current_medication:null,policy_enrolled:!1,assign_to:null,session_type:e,disableValidation:0};this.conversationService.startConsultation(i).subscribe({next:o=>{if(o&&o?.status===200){localStorage.removeItem("last_consultation_id");let r=this.encryptionService.encrypt(o.data?.consultation_model_id);localStorage.setItem("last_consultation_id",r);let c=t?.uuid?t?.uuid:this.encryptionService.getDecryptedData("patientId"),Pt=this.encryptionService.encrypt(e===1?s.Start_New_Conversation:s.Follow_Up_Conversation);localStorage.setItem("session_type",Pt),this.conversationService.selectedLangugae.set("en"),e===1?this.router.navigate([`/doctor/new-consultation/${c}`]):this.router.navigate([`/doctor/home/${c}`])}},error:o=>{this.toasterService.showToaster({title:"Error",message:o?.error?.message},"error-light")},complete:()=>{}})}searchPatient(t){let e=t.target.value;e?(this.patientId=e,this.conversationService.patientId$.set(this.patientId),this.filteredResult=this.patientData.filter(i=>{if(i.patientId.toLocaleLowerCase().includes(e.toLowerCase()))return i}),this.filteredResult.length?this.isShowResult=!0:(this.isAddNewPatient=!0,this.isShowResult=!0)):(this.isShowResult=!1,this.isAddNewPatient=!1)}chooseOption(t){t===s.Start_New_Conversation?(this.isShowResult=!0,this.isUserFound=!1,this.filteredResult=[],this.emitoption.emit(s.Start_New_Conversation),this.conversationService.conversationType.set(s.Start_New_Conversation)):(this.emitoption.emit(t),this.conversationService.conversationType.set(s.Follow_Up_Conversation))}closeSuggestionBox(){this.close.emit(!1)}backtoSearch(){this.isUserFound=!1,this.isShowResult=!0}clearAll(){this.addPatientForm.reset()}showAddForm(){this.isShowForm=!0,this.isUserFound=!1,this.patientFormStatus=g.ADD_PATIENT,this.processStatus=u.START_CONSULTATION}checkHeight(t){}static{this.ctorParameters=()=>[{type:String,decorators:[{type:j,args:[it]}]}]}static{this.propDecorators={isShowResult:[{type:d}],isUserFound:[{type:d}],isShowForm:[{type:d}],userOption:[{type:d}],emitoption:[{type:N}],close:[{type:N}],patientFormStatus:[{type:d}],processStatus:[{type:d}]}}};I=l([p({selector:"app-suggestion-box",standalone:!0,imports:[X,et,tt,nt,lt,J,st,Q,ot,pt,ct,C,rt,P,mt],template:ut,styles:[vt]})],I);var bt=`<div class="dr-history">
    <div class="header">
        <div class="name"><span>History</span></div>
    </div>
    <div class="content">
        @for (history of historyList; track $index) {
        <div class="info-text">
            <div class="text"><span>{{history?.name}}</span></div>
            <div class="info"><img src="assets/icons/sidebar/more.svg" alt="more"></div>
        </div>
        }
    </div>
</div>`;var yt=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.dr-history .header .name{font-size:1.8rem;font-weight:500;color:#17121b;margin-top:12px}.dr-history .content{margin-top:12px}.dr-history .content .info-text{display:flex;width:216px;border:1px solid #EAE7EE;padding:10px 14px;border-radius:12px;margin-bottom:8px}.dr-history .content .info-text .text{flex:1;overflow:hidden;text-overflow:ellipsis;margin-right:8px;white-space:nowrap;font-size:1.4rem;font-weight:400}.dr-history .content .info-text .info{cursor:pointer}
`;var k=class{constructor(){this.historyList=[{id:1,name:"Show today\u2019s appointments "},{id:2,name:"Show medical history of patientID "},{id:3,name:"Consultation summary of patient ID GP-10023-HPRSC Consultation summary of patient ID GP-10023-HPRSC "},{id:4,name:"Add new appointment for ID GP-0103-HPRSC Add new appointment for ID GP-0103-HPRSC "},{id:5,name:"Show all the active inpatients "},{id:6,name:"Add new appointment for ID GP-0103-HPRSC "}]}ngOnInit(){}};k=l([p({selector:"app-dr-history",standalone:!0,imports:[h],template:bt,styles:[yt]})],k);var wt=`<div class="conversationWraperr">
    <ng-content></ng-content>
</div>`;var xt=`.conversationWraperr{margin-bottom:40px}
`;var W=class{};W=l([p({selector:"app-conversation-thread",standalone:!0,imports:[],template:wt,styles:[xt]})],W);var St=`<div *ngFor="let message of messages">\r
  <ng-container [ngTemplateOutlet]="getTemplate(message.type)"\r
    [ngTemplateOutletContext]="{ $implicit: message }"></ng-container>\r
</div>\r
<!-- User Tempalate -->\r
\r
<ng-template #defaultTemplate let-message>\r
  <div class="user-message">\r
    <p class="body m-0">{{message.message}}</p>\r
  </div>\r
</ng-template>\r
\r
<ng-template #botSuccessTemplate let-message>\r
  <div class="botSuccess">\r
    <p class="successMessage m-0 body"> <span class="body-medium">Success! </span>{{message.message}}</p>\r
   \r
  </div>\r
</ng-template>\r
<!-- Template for message with patient details prompt -->\r
\r
<ng-template #patientDetailsPrompt let-message>\r
  <div class="aiChatWrapper" id="step2">\r
    <p>Sure! It seems like there is no patient registered with this ID <span\r
        class="body-bold">{{message.patientId}}</span>.\r
      To \u201C<span class="body-bold"> Add New Patient</span>\u201D, please enter the patient details. </p>\r
\r
    <ul class="optionList">\r
      <li class="optionlistItem" *ngFor="let option of message.optionList">\r
        <button class="optioncta body-medium" (click)="emitUserOption(option)">{{option}}</button>\r
      </li>\r
    </ul>\r
  </div>\r
</ng-template>\r
\r
<!-- Template for patient profile message -->\r
<ng-template #patientProfile let-message>\r
  <div class="aiChatWrapper profile">\r
    <div class="patientProfile">\r
      <div class="d-flex">\r
        <div class="patientProfileImg">\r
          <span class="body-medium">{{message.patientName | initials}}</span>\r
        </div>\r
        <div class="patientDetails">\r
          <p class="patientName headline-medium m-0">{{message.patientName}}</p>\r
          <p class="subtitle m-0">{{message.gender}}, {{message.age?message.age:'0'}} Yrs, {{message.location}}</p>\r
          <p class="subtitle m-0">ID : {{message.patientId}}</p>\r
        </div>\r
      </div>\r
      <div class="meta-data">\r
        <div class="meta">\r
          <div class="meta-name"><span>Blood</span></div>\r
          <div class="meta-value"><span>{{message?.blood?message?.blood:'--'}}</span></div>\r
        </div>\r
        <div class="meta">\r
          <div class="meta-name"><span>Height</span></div>\r
          <div class="meta-value"><span>{{message?.height?message?.height:'-- '}}cm</span></div>\r
        </div>\r
        <div class="meta">\r
          <div class="meta-name"><span>Weight</span></div>\r
          <div class="meta-value"><span>{{message?.weight?message?.weight:'-- '}}kg</span></div>\r
        </div>\r
      </div>\r
\r
      @if(message.doctorName){\r
      <div class="d-flex doctorCard">\r
        <div class="row align-items-center w-100">\r
          <div [ngClass]="message?.lastvisit ? 'col-6' : 'col-12'">\r
            <div class="patientDetails d-flex">\r
              <div class="patientProfileImg">\r
                <span class="body-medium">{{message.doctorName | initials}}</span>\r
              </div>\r
              <div class="w-100 overflow-hidden">\r
                <p class="patientName truncate headline-medium m-0">{{message.doctorName}}</p>\r
                @if(message?.doctorSpel){\r
                <p class="patientSymptoms m-0" [matTooltip]="message?.doctorSpel.join(', ')">\r
                  @for (item of message?.doctorSpel; track $index;let last = $last) {\r
                  <span class="subtitle m-0">{{item}}{{last?'':','}} </span>\r
                  }\r
                </p>\r
                }\r
              </div>\r
            </div>\r
          </div>\r
\r
          @if(message?.lastvisit){\r
          <div class="col-6 d-flex align-items-end flex-column">\r
            <p class="subtitle-medium m-0">Last Visit</p>\r
            <p class="subtitle m-0">\r
              {{message?.lastvisit ? (message?.lastvisit | date:'MMMM d, y'):'---' }}\r
            </p>\r
          </div>\r
          }\r
        </div>\r
\r
      </div>\r
      <div class="row">\r
\r
      </div>\r
      <p class="subtitle-medium m-0">Patient-Type</p>\r
      <span class="patientTypePill subtitle-medium">{{message.patientType === 1 ? 'In-Patient' : 'Out-Patient'}}</span>\r
\r
      @if(message.symptoms && message.symptoms.length){\r
      <div class="symptomsWrapper">\r
        <p class="subtitle-medium">Symptoms</p>\r
        <div class="symptomsPillWrapper">\r
          @for (item of message.symptoms; track $index;) {\r
          <span class="symptomspil subtitle-medium">{{item}}</span>\r
          }\r
        </div>\r
      </div>\r
      }\r
      }\r
    </div>\r
    <ul class="optionList">\r
      @if(message.profileOption && message.profileOption.length){\r
      <li class="optionlistItem mb-0" *ngFor="let option of message.profileOption">\r
        <button class="optioncta body-medium" (click)="emitUserOption(option)"\r
          [disabled]="conversationService.disableControl$()">{{option}}</button>\r
      </li>\r
      }\r
    </ul>\r
\r
    @if(!message.followUp){\r
      @if(!message.isEdited){\r
        <div>\r
          <button class="optioncta body-medium" (click)="emitUserOption('Add Patient Details')" [disabled]="conversationService.disableControl$()">Add Patient\r
            Details {{message.isEdited}}</button>\r
        </div>\r
      }\r
      <div>\r
        <button class="optioncta body-medium" (click)="emitUserOption('Set an Appointment')">Start new consultation</button>\r
      </div>\r
    }\r
    <!-- @if(message.doctorName && message.symptoms && message.symptoms.length && !message.followUp){\r
      } -->\r
    @if(message.doctorName && message.symptoms && message.symptoms.length && message.submitFollowUp){\r
    <button class="optioncta body-medium" (click)="emitUserOption('submit followup')">Start Followup\r
      consultation</button>\r
    }\r
  </div>\r
</ng-template>\r
\r
<ng-template #successTemplate let-message>\r
  <div class="successTemaplate">\r
    <div class="d-flex">\r
      <div class="successIcon">\r
        <img src="../../../../assets/icons/tick-circle.svg" alt="success">\r
      </div>\r
      <div>\r
        <p class="body-medium m-0">Success!</p>\r
        <p class="subtitle m-0">Appointment for {{message.patientName}} has been saved.</p>\r
      </div>\r
    </div>\r
  </div>\r
</ng-template>`;var Ct=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.aiChatWrapper{text-align:left;width:75%;background:#fff;padding:24px;border-radius:12px;position:relative;margin:24px 0}.aiChatWrapper:before{content:"";display:block;background:url("./media/aibotlogo-GJL5XXU6.svg") no-repeat;background-size:cover;width:44px;height:44px;position:absolute;left:-52px;bottom:0}.aiChatWrapper.profile{width:55%;margin-bottom:24px}@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape){.aiChatWrapper.profile{width:75%}}.aiChatWrapper.profile .patientProfile{padding:20px 24px;background:#f2f0f4;border-top-left-radius:12px;border-top-right-radius:12px;border:1px solid #EAE7EE}.aiChatWrapper.profile .patientProfile .patientProfileImg{margin-right:8px;width:50px;height:50px;flex:0 0 50px;border-radius:50%;background:linear-gradient(163deg,#d7a6e3,#a494f2 23%,#592de8 94%);display:flex;align-items:center;justify-content:center;color:#fff;border:2px solid #FCFCFD}.aiChatWrapper.profile .patientProfile .symptomsWrapper{padding-top:18px;border-top:1px solid #E3DFE7}.aiChatWrapper.profile .patientProfile .symptomsWrapper .symptomsPillWrapper{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:18px}.aiChatWrapper.profile .patientProfile .symptomsWrapper .symptomsPillWrapper .symptomspil{background:#fae4e4;border:1px solid #F5C6C5;flex:0 0 auto;padding:8px 18px;border-radius:64px;text-wrap:nowrap}.aiChatWrapper.profile .patientProfile .patientDetails{word-break:break-all}.aiChatWrapper.profile .patientProfile .patientDetails .patientSymptoms{overflow:hidden;width:80%;white-space:nowrap;text-overflow:ellipsis}.aiChatWrapper.profile .patientProfile .patientTypePill{border:1px solid #DDB035;flex:0 0 70px;padding:8px 18px;border-radius:64px;background:#fcecb2;margin-top:12px;margin-bottom:18px;display:inline-block}.aiChatWrapper.profile .patientProfile .doctorCard{margin:18px 0}.aiChatWrapper.profile .patientProfile .meta-data{display:flex;gap:10px;margin-top:12px;justify-content:center}@media only screen and (min-device-width: 768px) and (max-device-width: 1366px) and (orientation: landscape){.aiChatWrapper.profile .patientProfile .meta-data{justify-content:flex-start}}.aiChatWrapper.profile .patientProfile .meta-data .meta{padding:10px;width:110px;border-radius:12px;background-color:#fff}.aiChatWrapper.profile .patientProfile .meta-data .meta .meta-name{font-size:1.2rem;font-weight:500}.aiChatWrapper.profile .patientProfile .meta-data .meta .meta-value{font-size:1.8rem;font-weight:500}.aiChatWrapper.profile .appoitnmentOption{border-top:1px solid #E3DFE7;padding:12px;background:#f2f0f4;border-bottom-left-radius:12px;border-bottom-right-radius:12px;text-align:right}.successTemaplate{background:#e0f8c4;border:1px solid #95E848;border-radius:12px;width:300px;padding:6px 10px;margin:24px 0;position:fixed;right:24px;top:60px;z-index:999}.successTemaplate .successIcon{margin-right:8px}.user-message{text-align:right;padding:24px;border-radius:12px;width:fit-content;background:#fffbef;margin-left:auto;margin-top:24px;margin-bottom:24px}.botSuccess{padding:12px;border-radius:12px;width:60%;background:#fff;margin-top:24px;margin-bottom:24px;margin-right:auto}.botSuccess .successMessage{padding:inherit;border-radius:inherit;background:#e0f8c4}.optionList{padding:0;list-style:none}.optionList .optionlistItem{margin:9px 0}.optioncta{border:none;outline:none;background:none;color:#4b26d2}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
`;var B=class{getTemplate(t){switch(t){case"patientDetailsPrompt":return this.patientDetailsPrompt;case"patientProfile":return this.patientProfile;case"success":return this.successTemplate;case"botSuccess":return this.botSuccessTemplate;default:return this.defaultTemplate}}constructor(t){this.cdr=t,this.messages=[],this.conversationService=a(f)}ngOnChanges(){}ngOnInit(){}emitUserOption(t){this.conversationService.userChoice$.set(""),this.conversationService.userChoice$.set(t),this.conversationService.disableControl$.set(!0)}set detailsPrompt(t){this.patientDetailsPrompt=t}set profile(t){this.patientProfile=t}set default(t){this.defaultTemplate=t}set success(t){this.successTemplate=t}set botSuccess(t){this.botSuccessTemplate=t}static{this.ctorParameters=()=>[{type:Y}]}static{this.propDecorators={messages:[{type:d}],detailsPrompt:[{type:m,args:["patientDetailsPrompt",{static:!0}]}],profile:[{type:m,args:["patientProfile",{static:!0}]}],default:[{type:m,args:["defaultTemplate",{static:!0}]}],success:[{type:m,args:["successTemplate",{static:!0}]}],botSuccess:[{type:m,args:["botSuccessTemplate",{static:!0}]}]}}};B=l([p({selector:"app-conversation-message",standalone:!0,imports:[q,K,Z,h,C],template:St,styles:[Ct]})],B);var _t=class{constructor(){this.doctorName="Esther",this.isHistory=!1,this.isSessionStart=!1,this.isThreadStart=!1,this.totalSteps=10,this.startStep=1,this.patientDetails={},this.isFollowUpForm=!1,this.isHighlightOption=[],this.isFollowUpConversation=!1,this.isShowForm=!1,this.isShowResult=!1,this.symtomsArray=["Acid and chemical burns","Allergies","Animal and human bites","Ankle problems","Back problems","Blisters","Bowel incontinence","Breast pain","Breast swelling in men","Breathlessness and cancer","Burns and scalds","Calf problems","Cancer-related fatigue","Catarrh","Chronic pain","Constipation","Cold sore","Cough","Cuts and grazes","Chest pain","Dehydration","Diarrhoea","Dizziness (lightheadedness)","Dry mouth","Earache","Eating and digestion with cancer","Elbow problems","Farting","Feeling of something in your throat (Globus)","Fever in adults","Fever in children","Flu","Foot problems","Genital symptoms","Hair loss and cancer","Hay fever","Headaches","Hearing loss","Hip problems","Indigestion","Insect bites and stings","Itchy bottom","Itching","Knee problems","Living well with COPD","Living with chronic pain","Migraine","Mouth ulcer","Neck problems","Nipple discharge","Nipple inversion (inside out nipple)","Nosebleed","Pain and cancer","Skin rashes in children","Shortness of breath","Shoulder problems","Skin rashes in children","Soft tissue injury advice","Sore throat","Stomach ache and abdominal pain","Sunburn","Swollen glands","Testicular lumps and swellings","Thigh problems","Tick bites","Tinnitus","Toothache","Urinary incontinence","Urinary incontinence in women","Urinary tract infection (UTI)","Urinary tract infection (UTI) in children","Vaginal discharge","Vertigo","Vomiting in adults","Vomiting in children and babies","Warts and verrucas","Warts and verrucas","Wrist, hand and finger problems"],this.conversationService=a(f),this.encryptionService=a(w),this.router=a(y),this.modalService=a(at),this.ngZone=a(V),this.toasterService=a(S),this.authService=a(dt),this.dummyMessages=[],this.userSymtopms=[],this.userOption=[{label:"Add New Patient",description:"Get started with daily patient consultations easily while our AI assistant will\xA0take notes"},{label:"Start Consultation",description:"Get started with daily patient consultations easily while our AI assistant will\xA0take notes",isComingSoon:!1},{label:"Quick Referral Letter",description:"Our AI agent will help you generate a referral letter tailored to your needs in just about 3 clicks!",isComingSoon:!0},{label:"Nurse Copilot",description:"Our AI agent will speak to your new patients and pre-fill all the data required to add a new patient",isComingSoon:!0},{label:"Clinical Trials",description:"Get AI recommendations for the most recent research publications & clinical trials in your area",isComingSoon:!0},{label:"Summarize",description:"Insights on the trends across patients that have visited you recently.",isComingSoon:!0}],this.destroy$=new U,this.resetConversation(),this.setupUserOptionEffect(),this.setupConversationEffect(),this.conversationService.existingPatientDetails$.set(null)}setupUserOptionEffect(){A(()=>{let t=this.conversationService.userChoice$();if(!t)return;let e=document.querySelector(".promptinput");switch(t){case n.Add_Patient:case n.Add_Symptoms:case n.Add_Appointment:let i={[n.Add_Patient]:_.Add_Patient_value,[n.Add_Symptoms]:_.Add_Symtomps,[n.Add_Appointment]:_.Add_Appointment};e&&(e.innerHTML=i[t],this.adjustHeight(e));break;case n.Show_HIstory:this.handleShowHistory();break;case n.ADD_Patient_Details:this.isSessionStart=!0,this.isShowForm=!0,this.isShowResult=!0,this.isHighlightOption=[],this.patientFormStatus=g.PATIENT_DETAILS,this.processStatus=u.START_CONSULTATION;break;case n.Follow_UP:this.delayUserResponse().then(()=>{this.dummyMessages.push({sender:"user",type:"",message:"Start Followup Consultation for "+this.conversationService.existingPatientDetails$()?.name}),this.isFollowUpForm=!0}).then(()=>this.scrollToBottom());break;case n.Set_Appointment:this.conversationService.disableControl$(),this.isSessionStart=!0,this.isShowForm=!0,this.isShowResult=!0,this.processStatus=u.START_CONSULTATION,this.patientFormStatus=g.CONSULTATION;break;case n.submit_Followup:this.delayBotResponse().then(()=>{let o=this.encryptionService.getDecryptedData("userData"),r=this.conversationService.existingPatientDetails$()?.patientId;if(this.submitPatient={patient_id:r,name:this.conversationService.existingPatientDetails$()?.patientName,gender:this.conversationService.existingPatientDetails$()?.gender,age:this.conversationService.existingPatientDetails$()?.age,location:"",symptoms:this.conversationService.existingPatientDetails$()?.symptoms.join(","),patient_type:this.conversationService.existingPatientDetails$()?.patientType,doctor_id:o?.id,time_slot:"",height:this.conversationService.existingPatientDetails$()?.height,weight:this.conversationService.existingPatientDetails$()?.weight,blood:this.conversationService.existingPatientDetails$()?.bloodGroup,avatar:null,current_medication:null,policy_enrolled:!1,assign_to:null,session_type:this.conversationService.conversationType()===s.Start_New_Conversation?1:2,disableValidation:0},r){this.savePatientDetails(r),this.submitPatientWithDetails(this.submitPatient);return}});break;default:console.warn("Unexpected Error");break}})}setupConversationEffect(){A(()=>{this.conversationService.startstep()&&this.conversationService.conversationType()===s.Start_New_Conversation?this.startNewConversation():this.conversationService.startstep()&&this.conversationService.conversationType()===s.Follow_Up_Conversation&&this.followConversation()})}savePatientDetails(t){let e=this.encryptionService.encrypt(t);localStorage.setItem("patientId",e);let i=this.encryptionService.encrypt(this.conversationService.conversationType());localStorage.setItem("session_type",i)}handleShowHistory(){this.modalService.open(ht,{width:"80vw",height:"80vh",disableClose:!0,data:{modalType:"follow-up",id:this.conversationService.existingPatientDetails$()?.id}}).afterClosed().pipe(T(this.destroy$)).subscribe(e=>{this.conversationService.disableControl$.update(o=>o=!1);let i=this.conversationService.existingPatientDetails$()?.patient_id;this.conversationService.userChoice$.update(o=>o=""),e&&this.router.navigateByUrl(`/doctor/home/${i}`)})}startNewConversation(){switch(this.conversationService.startstep()){case 2:this.delayBotResponse().then(()=>{this.dummyMessages.push({sender:"bot",type:"botSuccess",message:"New patient is added successfully!"}),this.conversationService.startstep.update(i=>i+1)}),this.scrollToBottom();break;case 3:this.delayBotResponse().then(()=>{let i=this.encryptionService.getDecryptedData("userData"),o=this.conversationService.patientDetails$();this.dummyMessages.push({sender:"bot",type:"patientProfile",patientId:o?.patient_id,patientName:o?.name,gender:o?.gender,age:o?.age,height:o?.height,weight:o?.weight,patientType:o?.patientType,blood:o?.bloodGroup,symptoms:o?.symptoms,doctorName:i?.full_name&&i?.full_name,doctorSpel:i?.specialities&&i?.specialities.map(r=>r?.name),followUp:!1}),this.scrollToBottom()});break;case 4:this.isSessionStart=!1,this.isThreadStart=!0,this.delayBotResponse().then(()=>{this.dummyMessages.push({sender:"bot",type:"botSuccess",message:"Patient Details  updated successfully!"}),this.conversationService.startstep.update(i=>i+1),this.scrollToBottom()});break;case 5:let t=this.encryptionService.getDecryptedData("userData"),e=this.conversationService.patientDetails$();this.delayBotResponse().then(()=>{this.dummyMessages.push({sender:"bot",type:"patientProfile",patientId:e?.patient_id,patientName:e?.name,gender:e?.gender,age:e?.age,height:e?.height,weight:e?.weight,patientType:e?.patientType,blood:e?.blood,symptoms:e?.symptoms,doctorName:t?.full_name&&t?.full_name,doctorSpel:t?.specialities&&t?.specialities.map(i=>i?.name),followUp:!1,isEdited:!0}),this.scrollToBottom()});break;default:return}}followConversation(){let t=this.conversationService.existingPatientDetails$();if(t)switch(this.conversationService.startstep()){case 2:this.delayBotResponse().then(()=>{this.dummyMessages.push({sender:"bot",type:"patientProfile",profileImg:"",patientName:t.name,gender:t.gender,age:t.age,location:t.location,patientId:t.patient_id,doctorName:t?.doctor_name,patientType:t?.patient_type,doctorSpel:t?.specialization,height:t?.height,weight:t?.weight,blood:t?.blood,symptoms:t?.symptoms&&t?.symptoms?.split(","),lastvisit:t?.lastvisit,followUp:!0,profileOption:["Show Consultation History","Start Followup Consultation"]})}).then(()=>this.scrollToBottom());break;case 3:break}}ngOnInit(){this.doctorName=this.encryptionService.getDecryptedData("userData")?.full_name,this.isFollowUpForm=!1,this.initFollowUpForm()}resetConversation(){this.conversationService.startstep.set(1),this.isFollowUpForm=!1,this.dummyMessages=[],this.conversationService.startNewSession$.set("0"),this.conversationService.disableControl$.set(!1),this.conversationService.patientDetails$.set({}),this.conversationService.conversationMessage$.set([]),this.conversationService.conversationType.set(""),this.conversationService.showSummary$.set(!1),this.conversationService.createSummary$.set(!1),this.conversationService.selectedLangugae.set("en"),this.conversationService.selectConversation$.set(1),this.conversationService.isTranslate.set(!1),this.conversationService.isTranslate.set(!0),this.conversationService.userChoice$.set(null);let t=this.encryptionService.encrypt(s.Start_New_Conversation);localStorage.setItem("session_type",t)}initFollowUpForm(){this.followUpForm=new x({patientType:new v("",[L.required]),symptoms:new v("",[L.required])})}startSession(t,e){this.userSelectOption=e,!(e==="Quick Referral Letter"||e==="Nurse Copilot"||e==="Clinical Trials"||e==="Summarize")&&(e==="Add New Patient"?(this.isSessionStart=!0,this.isShowForm=!0,this.isShowResult=!0,this.isHighlightOption=[],this.activeIndex=t,this.patientFormStatus=g.ADD_PATIENT,this.processStatus=u.ADD_NEW_PATIENT):(this.isSessionStart=!0,this.activeIndex=t,this.isShowForm=!1,this.isShowResult=!1,this.isHighlightOption=[]))}closeSession(t){this.isSessionStart=t,this.activeIndex=null}selectOption(t){t===s.Start_New_Conversation&&(this.conversationService.userChoice$.set(t),this.isSessionStart=!1,this.isThreadStart=!0,this.delayUserResponse().then(()=>{this.dummyMessages.push({sender:"user",message:`Add patient Detail & Start New Consultation for Patient ID : ${this.conversationService.patientDetails$()?.patient_id}`,type:""}),this.conversationService.startstep.update(e=>e+1)}))}startConversation(){this.isHighlightOption=[0,1]}adjustTextareaSize(t){let e=t.target;this.adjustHeight(e)}adjustHeight(t){t.style.height="auto",t.style.height=`${t.scrollHeight}px`}resetTextArea(){document.querySelector(".promptinput").innerHTML=""}resetTextAreaHeight(){document.querySelector(".promptinput").style.height="auto"}retrievePatientDetails(){return document.querySelectorAll(".hiddenFormControl").forEach((e,i)=>{let o=e.getAttribute("id");o&&(this.patientDetails[o]=e?.value)}),`
          Patient Personal details :
          Patient Name - ${this.patientDetails.patientName}

          Gender - ${this.patientDetails.gender}

          Age - ${this.patientDetails.age}

          Location - ${this.patientDetails.location}
          Patient Type - ${this.patientDetails.patientType}
    `}retireveSympotms(){let t=document.querySelector(".hiddenFormControl")?.value;return t&&(this.userSymtopms=t.split(",")),this.patientDetails.symptoms=this.userSymtopms,`Add symptoms (separated by comma) - ${t}`}retrieveDoctorDetails(){return document.querySelectorAll(".hiddenFormControl").forEach((e,i)=>{let o=e.getAttribute("id");o&&(this.patientDetails[o]=e?.value)}),`
          Patient appointment details :
          Patient Type - ${this.patientDetails.patientType}

          Doctor Name - ${this.patientDetails.docterName}

          Time Slot - ${this.patientDetails.timeSlot}

    `}showSuccessMsg(){this.conversationService.startstep.update(t=>t+1)}delayUserResponse(){return new Promise((t,e)=>{setTimeout(()=>{t()},1e3)})}delayBotResponse(){return new Promise((t,e)=>{setTimeout(()=>{t()},2e3)})}submitPatientWithDetails(t){let e=this.encryptionService.getDecryptedData("patientId");this.conversationService.addPatient(this.submitPatient).pipe(T(this.destroy$)).subscribe({next:i=>{if(i&&i?.status===200){localStorage.removeItem("last_consultation_id");let o=this.encryptionService.encrypt(i.data?.consultation_model_id);localStorage.setItem("last_consultation_id",o)}},error:i=>{console.error(i),this.toasterService.showToaster({title:"Error",message:i?.error?.message},"error-light"),window.location.reload()},complete:()=>{this.dummyMessages.push({sender:"bot",type:"success",message:"",patientName:this.patientDetails.patientName}),this.router.navigateByUrl(`/doctor/home/${e}`),this.conversationService.startstep.set(1),this.conversationService.userChoice$.set(""),this.conversationService.isTranslate.set(!0),this.conversationService.disableControl$.set(!1)}})}hasAnyValue(){return Object.values(this.followUpForm.controls).some(t=>t.value)}clearAll(){this.followUpForm.reset()}scrollToBottom(){this.ngZone.runOutsideAngular(()=>{setTimeout(()=>{let t=document.querySelector(".startWrapper")?.scrollHeight,e=document.querySelector(".startWrapper");t&&e&&(e.scrollTop=t,this.ngZone.run(()=>{}))},500)})}createFollowUpCard(){if(this.followUpForm.valid){this.isFollowUpConversation=!0,this.conversationService.conversationType.update(e=>e=s.Follow_Up_Conversation);let t=this.conversationService.existingPatientDetails$();t&&this.delayBotResponse().then(()=>{let e={sender:"bot",type:"patientProfile",profileImg:"",patientName:t.name,gender:t.gender,age:t.age,location:t.location,patientId:t.patient_id,doctorName:t?.doctor_name,patientType:this.followUpForm.get("patientType")?.value,doctorSpel:t?.specialization,height:t?.height,weight:t?.weight,blood:t?.blood,symptoms:this.followUpForm.get("symptoms")?.value,followUp:!0,submitFollowUp:!0};this.dummyMessages.push(e),this.conversationService.existingPatientDetails$.update(i=>i=e),this.isFollowUpForm=!1,this.scrollToBottom()})}}ngOnDestroy(){this.destroy$.next(),this.destroy$.complete(),this.destroy$.unsubscribe()}static{this.ctorParameters=()=>[]}};_t=l([p({selector:"app-create-conversation",standalone:!0,imports:[h,I,k,W,B,P],template:ft,styles:[gt]})],_t);export{_t as CreateConversationComponent};
