import{a as st}from"./chunk-2UPRJZZV.js";import{a as T}from"./chunk-ZV7UQ3PF.js";import{b as nt}from"./chunk-B2D4CB23.js";import{a as S}from"./chunk-T5RAYPEI.js";import{A as ot,a as p,b as M,c as n,f as J,g as X,k as Z,p as Q,q as tt,r as et,w as at,x as it,z as N}from"./chunk-2H3HX4TH.js";import{a as q,j as B,n as _}from"./chunk-PZQVK5UF.js";import{s as U}from"./chunk-7IWRDXS4.js";import{Ab as j,Ba as G,F as O,Rb as K,W as F,db as R,f as I,fb as H,ha as r,ia as C,ja as V,jb as Y,l as u,ub as z,va as W,vb as y,xb as m,ya as P,yb as b}from"./chunk-OPMJ6RVE.js";import{a as c,b as h,d as L}from"./chunk-WWX6BADO.js";var rt;(function(i){i.Add_Patient="Add patient personal details",i.Add_Symptoms="Add symptoms",i.Add_Appointment="Add appointment details",i.Set_Appointment="Set an Appointment",i.Follow_UP="Start Followup Consultation",i.Show_HIstory="Show Consultation History",i.submit_Followup="submit followup",i.ADD_Patient_Details="Add Patient Details"})(rt||(rt={}));var lt;(function(i){i.Add_Patient_value=`<form>
                    <p class="body m-0">Patient personal details :</p>
                    <p class="body m-0"><label for="patientName">Patient Name - <input type="text" class="hiddenFormControl" id="patientName" name="patientName"/></label></p>
                    <p class="body m-0"><label for="gender">Gender - <input type="text" class="hiddenFormControl" id="gender" name="gender"/></label></p>
                    <p class="body m-0"><label for="age">Age - <input type="text" class="hiddenFormControl" id="age" name="age"/></label></p>
                    <p class="body m-0"><label for="location">Location - <input type="text" class="hiddenFormControl" id="location" name="location"/></label></p>
                    <p class="body m-0"><label for="patientType">Patient Type - <input type="text" class="hiddenFormControl" id="patientType" name="patientType"/></label></p>
                </form>`,i.Add_Symtomps='<form><p class="body m-0"><label for="symptoms">Add symptoms (separated by comma) - <input type="text" class="hiddenFormControl" id="symptoms" name="symptoms"/></label></p></form>',i.Add_Appointment=`<form>
                    <p class="body m-0">Patient appointment details :</p>
                    <p class="body m-0"><label for="patientType">Patient Type - <input type="text" class="hiddenFormControl" id="patientType" name="patientType"/></label></p>
                    <p class="body m-0"><label for="docterName">Doctor Name (Use &#64; to see the list of doctors) - <input type="text" class="hiddenFormControl" id="docterName" name="docterName"/></label></p>
                    <p class="body m-0"><label for="timeSlot">Time Slot - <input type="text" class="hiddenFormControl" id="timeSlot" name="timeSlot"/></label></p>
                </form>`})(lt||(lt={}));var w;(function(i){i.Start_New_Conversation="Start New Consultation",i.Follow_Up_Conversation="Follow up Conversation"})(w||(w={}));var dt=`<div [formGroup]="formgroup">\r
  <mat-form-field class="custom-form-field w-100 p-0">\r
    <mat-label>Symptoms (Please press Enter after typing your symptom or select one from the provided list)</mat-label>\r
    <mat-chip-grid #chipGrid aria-label="Fruit selection" [formControlName]="formcontrolname">\r
      @for (symptom of symptomsArrayselected(); track $index) {\r
      @if(symptom){\r
      <mat-chip-row (removed)="remove($index)">\r
        {{symptom}}\r
        <button matChipRemove [attr.aria-label]="'remove ' + symptom">\r
          X\r
        </button>\r
      </mat-chip-row>\r
      }\r
\r
      }\r
      <input placeholder="Select or enter symptoms" [matChipInputFor]="chipGrid" [matAutocomplete]="auto"\r
        (matChipInputTokenEnd)="add($event)" (input)="onInputChange($event.target)" #symptomInput  />\r
    </mat-chip-grid>\r
    <mat-autocomplete #auto="matAutocomplete" (optionSelected)="selected($event)">\r
      @for (item of filteredSymptoms; track $index) {\r
      <mat-option [value]="item" [disabled]="symptomsArrayselected().includes(item)">{{item}}</mat-option>\r
      }\r
    </mat-autocomplete>\r
  </mat-form-field>\r
</div>`;var mt="";var k=class{constructor(){this.inputChangeSubject=new I,this.changedetectionRef=r(K),this.symtomsArray=["Aid and chemical burns","Allergies","Animal and human bites","Ankle problems","Back problems","Blisters","Bowel incontinence","Breast pain","Breast swelling in men","Breathlessness and cancer","Burns and scalds","Calf problems","Cancer related fatigue","Catarrh","Chronic pain","Constipation","Cold sore","Cough","Cuts and grazes","Chest pain","Dehydration","Diarrhoea","Dizziness (lightheadedness)","Dry mouth","Earache","Eating and digestion with cancer","Elbow problems","Farting","Feeling of something in your throat (Globus)","Fever in adults","Fever in children","Flu","Foot problems","Genital symptoms","Hair loss and cancer","High fever","Headaches","Hearing loss","Hip problems","Indigestion","Insect bites and stings","Itchy bottom","Itching","Knee problems","Living well with COPD","Living with chronic pain","Migraine","Mouth ulcer","Neck problems","Nipple discharge","Nipple inversion (inside out nipple)","Nosebleed","Pain and cancer","Skin rashes in children","Shortness of breath","Shoulder problems","Skin rashes in children","Soft tissue injury advice","Sore throat","Stomach ache and abdominal pain","Sunburn","Swollen glands","Testicular lumps and swellings","Thigh problems","Tick bites","Tinnitus","Toothache","Urinary incontinence","Urinary incontinence in women","Urinary tract infection (UTI)","Urinary tract infection (UTI) in children","Vaginal discharge","Vertigo","Vomiting in adults","Vomiting in children and babies","Warts and verrucas","Warts and verrucas","Wrist, hand and finger problems"],this.selectedSymptoms=H(""),this.symptomsArrayselected=R([]),this.filteredSymptoms=[],this.inputChangeSubject.pipe(O(0)).subscribe(t=>this.filterSymptoms(t))}onInputChange(t){let e=t?.value||"";this.inputChangeSubject.next(e)}filterSymptoms(t){let e=t.split(",").pop()?.trim().toLowerCase();e?this.filteredSymptoms=this.symtomsArray.filter(a=>a.toLowerCase().includes(e)):this.filteredSymptoms=[...this.symtomsArray]}ngOnInit(){this.getControl(),this.filteredSymptoms=[...this.symtomsArray]}add(t){let e=(t.value||"").trim();e&&this.symptomsArrayselected.update(a=>[...a,e]),this.selectedSymptoms.set(""),this.symptomInput.nativeElement.value=""}remove(t){this.symptomsArrayselected().splice(t,1),this.symptomsArrayselected().length||this.control.setValue(null)}selected(t){this.symptomsArrayselected.update(e=>[...e,t.option.viewValue]),t.option.deselect(),this.symptomInput.nativeElement.value="",this.control.setValue(this.symptomsArrayselected())}getControl(){this.control=this.formgroup.get(this.formcontrolname)}static{this.ctorParameters=()=>[]}static{this.propDecorators={formgroup:[{type:m}],formcontrolname:[{type:m}],symptomInput:[{type:Y,args:["symptomInput"]}],selectedSymptoms:[{type:m,args:[{isSignal:!0,alias:"selectedSymptoms",required:!1}]},{type:b,args:["selectedSymptomsChange"]}]}}};k=u([y({selector:"app-search-dropdown",standalone:!0,imports:[J,U,it,at,Z],template:dt,styles:[mt]})],k);var d;(function(i){i.ADD_PATIENT="new patient",i.PATIENT_DETAILS="patient details",i.CONSULTATION="consultation start"})(d||(d={}));var f;(function(i){i.ADD_NEW_PATIENT="Add New Patient",i.START_CONSULTATION="Start Consultation",i.EDIT_PATIENT="Edit Patient"})(f||(f={}));var A=class{constructor(){this.ADD_PATIENT="add-patient/separate",this.CHECK_EXISTING_PATIENT="patient",this.EDIT_PATIENT="update-patient",this.httpClient=r(q)}addNewPatient(t){return this.httpClient.post(`${_.url}${this.ADD_PATIENT}`,t)}checkExistingPatient(t=""){return this.httpClient.get(`${_.url}${this.CHECK_EXISTING_PATIENT}/${t}`)}updateExistingPatient(t){return this.httpClient.post(`${_.url}${this.EDIT_PATIENT}`,t)}static{this.ctorParameters=()=>[]}};A=u([W({providedIn:"root"})],A);var pt=`@if(componentType === 'Form'){\r
<ng-container>\r
    <form [formGroup]="addPatientForm">\r
        <div class="row">\r
            @switch (processStatus) {\r
            @case (flowProcessStatus.EDIT_PATIENT) {\r
            <div class="col-12">\r
                <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                    <mat-label> Patient Id</mat-label>\r
                    <input type="text" name="patientId" id="patientId" class="formControl patientId"\r
                        placeholder="GP-0103-HPRSC" formControlName="patient_id" matInput id="patientId"\r
                        (keydown)="onKeydown($event)" (input)="isExistingPatient = false; responseMessage = '';">\r
                </mat-form-field>\r
                @if(isInvalidInput('patientId', 'required')){\r
                <mat-error class="error-msg">Patient id is required</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'invalidId')){\r
                <mat-error class="error-msg">Invalid patient id</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'maxlength')){\r
                <mat-error class="error-msg">Patient id is too long</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'minlength')){\r
                <mat-error class="error-msg">Patient id is too short</mat-error>\r
                }\r
                @if(isExistingPatient){\r
                <p class="subtitle-medium" style="color: red;">{{responseMessage}}</p>\r
                }\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Name (Enter first and last name)</mat-label>\r
                        <input type="text" name="patientName" id="patientName" class="formControl NewPatientplaceholder"\r
                            placeholder="e.g. Rochelle Peterson *" formControlName="name" id="patientName" matInput\r
                            (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientName', 'required')){\r
                    <mat-error class="error-msg">Patient name is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'invalidName')){\r
                    <mat-error class="error-msg">Invalid patient name</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'maxlength')){\r
                    <mat-error class="error-msg">Patient name is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'minlength')){\r
                    <mat-error class="error-msg">Patient name is too short</mat-error>\r
                    }\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Gender</mat-label>\r
                        <mat-select placeholder="e.g Female *" class="selectSymptomes" formControlName="gender"\r
                            id="gender" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="'male'">Male</mat-option>\r
                            <mat-option [value]="'female'">Female</mat-option>\r
                            <mat-option [value]="'other'">Other</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Date of birth</mat-label>\r
                        <input matInput [matDatepicker]="picker" formControlName="date"\r
                            (dateChange)="onDateChange($event)" [min]="minDate" [max]="maxDate" (focus)="picker.open()"\r
                            id="dob" (keydown)="onKeydown($event)" [placeholder]="dobPlaceHolder">\r
                        <mat-hint>YYYY/MM/DD</mat-hint>\r
                        <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>\r
                        <mat-datepicker #picker></mat-datepicker>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Age (Yrs)</mat-label>\r
                        <input type="number" name="age" id="age\r
                                                " class="formControl patientId" placeholder="e.g. 42 *"\r
                            formControlName="age" matInput [(ngModel)]="age" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Height (cm)</mat-label>\r
                        <input type="number" name="height" id="height\r
                                            " class="formControl patientId" placeholder="e.g. 170 * "\r
                            formControlName="height" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Weight (kg)</mat-label>\r
                        <input type="number" name="weight" id="weight\r
                                        " class="formControl patientId" placeholder="e.g. 70  *"\r
                            formControlName="weight" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Blood Group</mat-label>\r
                        <mat-select placeholder="e.g. O+" class="selectSymptomes" formControlName="blood"\r
                            id="bloodGroup" (keydown)="onKeydown($event)">\r
                            @for (blood of bloodGroup; track $index) {\r
                            <mat-option [value]="blood">{{blood}}</mat-option>\r
                            }\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Patient Type</mat-label>\r
                        <mat-select placeholder="e.g In-patient *" class="selectSymptomes"\r
                            formControlName="patient_type" id="patientType" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="1">In-Patient</mat-option>\r
                            <mat-option [value]="2">Out-Patient</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <app-search-dropdown [formgroup]="addPatientForm"\r
                        [formcontrolname]="'symptoms'"></app-search-dropdown>\r
                </div>\r
            </div>\r
            }\r
            @case (flowProcessStatus.ADD_NEW_PATIENT) {\r
            @if(formStatus === patientStatus.ADD_PATIENT){\r
            <!-- <div class="col-12">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Id</mat-label>\r
                        <input type="text" name="patientId" id="patientId" class="formControl patientId"\r
                            placeholder="GP-0103-HPRSC" formControlName="patient_id" matInput id="patientId"\r
                            (keydown)="onKeydown($event)" (input)="isExistingPatient = false; responseMessage = '';"> \r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientId', 'required')){\r
                    <mat-error class="error-msg">Patient id is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'invalidId')){\r
                    <mat-error class="error-msg">Invalid patient id</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'maxlength')){\r
                    <mat-error class="error-msg">Patient id is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'minlength')){\r
                    <mat-error class="error-msg">Patient id is too short</mat-error>\r
                    }\r
                    @if(isExistingPatient){\r
                    <p class="subtitle-medium" style="color: red;">{{responseMessage}}</p>\r
                    }\r
                </div> -->\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Name (Enter first and last name)</mat-label>\r
                        <input type="text" name="patientName" id="patientName" class="formControl NewPatientplaceholder"\r
                            placeholder="e.g. Rochelle Peterson *" formControlName="name" id="patientName" matInput\r
                            (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientName', 'required')){\r
                    <mat-error class="error-msg">Patient name is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'invalidName')){\r
                    <mat-error class="error-msg">Invalid patient name</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'maxlength')){\r
                    <mat-error class="error-msg">Patient name is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'minlength')){\r
                    <mat-error class="error-msg">Patient name is too short</mat-error>\r
                    }\r
                </div>\r
            </div>\r
\r
            }@else if(formStatus === patientStatus.PATIENT_DETAILS){\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Gender</mat-label>\r
                        <mat-select placeholder="e.g Female *" class="selectSymptomes" formControlName="gender"\r
                            id="gender" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="'male'">Male</mat-option>\r
                            <mat-option [value]="'female'">Female</mat-option>\r
                            <mat-option [value]="'other'">Other</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Date of birth</mat-label>\r
                        <input matInput [matDatepicker]="picker" formControlName="date"\r
                            (dateChange)="onDateChange($event)" [min]="minDate" [max]="maxDate" (focus)="picker.open()"\r
                            id="dob" (keydown)="onKeydown($event)" [placeholder]="dobPlaceHolder">\r
                        <mat-hint>YYYY/MM/DD</mat-hint>\r
                        <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>\r
                        <mat-datepicker #picker></mat-datepicker>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Age (Yrs)</mat-label>\r
                        <input type="number" name="age" id="age\r
                                                    " class="formControl patientId" placeholder="e.g. 42 *"\r
                            formControlName="age" matInput [(ngModel)]="age" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Height (cm)</mat-label>\r
                        <input type="number" name="height" id="height\r
                                                " class="formControl patientId" placeholder="e.g. 170 * "\r
                            formControlName="height" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Weight (kg)</mat-label>\r
                        <input type="number" name="weight" id="weight\r
                                            " class="formControl patientId" placeholder="e.g. 70  *"\r
                            formControlName="weight" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Blood Group</mat-label>\r
                        <mat-select placeholder="e.g. O+" class="selectSymptomes" formControlName="blood"\r
                            id="bloodGroup" (keydown)="onKeydown($event)">\r
                            @for (blood of bloodGroup; track $index) {\r
                            <mat-option [value]="blood">{{blood}}</mat-option>\r
                            }\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Patient Type</mat-label>\r
                        <mat-select placeholder="e.g In-patient *" class="selectSymptomes"\r
                            formControlName="patient_type" id="patientType" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="1">In-Patient</mat-option>\r
                            <mat-option [value]="2">Out-Patient</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <app-search-dropdown [formgroup]="addPatientForm"\r
                        [formcontrolname]="'symptoms'"></app-search-dropdown>\r
                </div>\r
            </div>\r
            }@else if(formStatus === patientStatus.CONSULTATION) {\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Patient Type</mat-label>\r
                        <mat-select placeholder="e.g In-patient *" class="selectSymptomes"\r
                            formControlName="patient_type" id="patientType" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="1">In-Patient</mat-option>\r
                            <mat-option [value]="2">Out-Patient</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <app-search-dropdown [formgroup]="addPatientForm"\r
                        [formcontrolname]="'symptoms'"></app-search-dropdown>\r
                </div>\r
            </div>\r
            }\r
            }\r
\r
            @case (flowProcessStatus.START_CONSULTATION) {\r
            @if(formStatus === patientStatus.ADD_PATIENT){\r
            <!-- <div class="col-12">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Id</mat-label>\r
                        <input type="text" name="patientId" id="patientId" class="formControl patientId"\r
                            placeholder="GP-0103-HPRSC" formControlName="patient_id" matInput id="patientId"\r
                            (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientId', 'required')){\r
                    <mat-error class="error-msg">Patient id is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'invalidId')){\r
                    <mat-error class="error-msg">Invalid patient id</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'maxlength')){\r
                    <mat-error class="error-msg">Patient id is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientId', 'minlength')){\r
                    <mat-error class="error-msg">Patient id is too short</mat-error>\r
                    }\r
                    @if(isExistingPatient){\r
                    <p class="subtitle-medium" style="color: red;">{{responseMessage}}</p>\r
                    }\r
                </div> -->\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Name (Enter first and last name)</mat-label>\r
                        <input type="text" name="patientName" id="patientName" class="formControl NewPatientplaceholder"\r
                            placeholder="e.g. Rochelle Peterson *" formControlName="name" id="patientName" matInput\r
                            (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientName', 'required')){\r
                    <mat-error class="error-msg">Patient name is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'invalidName')){\r
                    <mat-error class="error-msg">Invalid patient name</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'maxlength')){\r
                    <mat-error class="error-msg">Patient name is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'minlength')){\r
                    <mat-error class="error-msg">Patient name is too short</mat-error>\r
                    }\r
                </div>\r
            </div>\r
\r
            }@else if(formStatus === patientStatus.PATIENT_DETAILS){\r
            <div class="col-12">\r
                <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                    <mat-label> Patient Id</mat-label>\r
                    <input type="text" name="patientId" id="patientId" class="formControl patientId"\r
                        placeholder="GP-0103-HPRSC" formControlName="patient_id" matInput id="patientId"\r
                        (keydown)="onKeydown($event)">\r
                </mat-form-field>\r
                @if(isInvalidInput('patientId', 'required')){\r
                <mat-error class="error-msg">Patient id is required</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'invalidId')){\r
                <mat-error class="error-msg">Invalid patient id</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'maxlength')){\r
                <mat-error class="error-msg">Patient id is too long</mat-error>\r
                }\r
                @if(isInvalidInput('patientId', 'minlength')){\r
                <mat-error class="error-msg">Patient id is too short</mat-error>\r
                }\r
                @if(isExistingPatient){\r
                <p class="subtitle-medium" style="color: red;">{{responseMessage}}</p>\r
                }\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Patient Name</mat-label>\r
                        <input type="text" name="patientName" id="patientName" class="formControl"\r
                            placeholder="e.g. Rochelle Peterson *" formControlName="name" id="patientName" matInput\r
                            (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                    @if(isInvalidInput('patientName', 'required')){\r
                    <mat-error class="error-msg">Patient name is required</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'invalidName')){\r
                    <mat-error class="error-msg">Invalid patient name</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'maxlength')){\r
                    <mat-error class="error-msg">Patient name is too long</mat-error>\r
                    }\r
                    @if(isInvalidInput('patientName', 'minlength')){\r
                    <mat-error class="error-msg">Patient name is too short</mat-error>\r
                    }\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label> Gender</mat-label>\r
                        <mat-select placeholder="e.g Female *" class="selectSymptomes" formControlName="gender"\r
                            id="gender" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="'male'">Male</mat-option>\r
                            <mat-option [value]="'female'">Female</mat-option>\r
                            <mat-option [value]="'other'">Other</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Date of birth</mat-label>\r
                        <input matInput [matDatepicker]="picker" formControlName="date"\r
                            (dateChange)="onDateChange($event)" [min]="minDate" [max]="maxDate" (focus)="picker.open()"\r
                            id="dob" (keydown)="onKeydown($event)" [placeholder]="dobPlaceHolder">\r
                        <mat-hint>YYYY/MM/DD</mat-hint>\r
                        <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>\r
                        <mat-datepicker #picker></mat-datepicker>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Age (Yrs)</mat-label>\r
                        <input type="number" name="age" id="age\r
                                                            " class="formControl patientId" placeholder="e.g. 42 *"\r
                            formControlName="age" matInput [(ngModel)]="age" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Height (cm)</mat-label>\r
                        <input type="number" name="height" id="height\r
                                                        " class="formControl patientId" placeholder="e.g. 170 * "\r
                            formControlName="height" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Weight (kg)</mat-label>\r
                        <input type="number" name="weight" id="weight\r
                                                    " class="formControl patientId" placeholder="e.g. 70  *"\r
                            formControlName="weight" matInput [appMaxLength]="3" (keydown)="onKeydown($event)">\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Blood Group</mat-label>\r
                        <mat-select placeholder="e.g. O+" class="selectSymptomes" formControlName="blood"\r
                            id="bloodGroup" (keydown)="onKeydown($event)">\r
                            @for (blood of bloodGroup; track $index) {\r
                            <mat-option [value]="blood">{{blood}}</mat-option>\r
                            }\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            }@else if(formStatus === patientStatus.CONSULTATION) {\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                        <mat-label>Patient Type</mat-label>\r
                        <mat-select placeholder="e.g In-patient *" class="selectSymptomes"\r
                            formControlName="patient_type" id="patientType" (keydown)="onKeydown($event)">\r
                            <mat-option [value]="1">In-Patient</mat-option>\r
                            <mat-option [value]="2">Out-Patient</mat-option>\r
                        </mat-select>\r
                    </mat-form-field>\r
                </div>\r
            </div>\r
            <div class="col-12">\r
                <div class="form-group">\r
                    <app-search-dropdown [formgroup]="addPatientForm"\r
                        [formcontrolname]="'symptoms'"></app-search-dropdown>\r
                </div>\r
            </div>\r
            }\r
            }\r
            }\r
\r
            <div class="clear-all-inputs">\r
                @if (hasAnyValue()) {\r
                <button class="clear-all" (click)="addPatientForm.reset()">Clear All</button>\r
                }\r
                <button class="start-consultation" (click)="addNewPatientValidation()"\r
                    [disabled]="addPatientForm.invalid">\r
                    @if (addPatientForm.valid) {\r
                    <img src="../../../../assets/icons/dr-home/patient-session/go-active.svg" alt="go">\r
                    }@else {\r
                    <img src="../../../../assets/icons/dr-home/patient-session/go.svg" alt="go">\r
                    }\r
                </button>\r
            </div>\r
\r
        </div>\r
    </form>\r
</ng-container>\r
}@else {\r
\r
\r
<div class="editPatientModalWrapper">\r
    <div class="modalHeader">\r
        <h1 class="headline-medium">Update Patient Details</h1>\r
        <button class="btn" mat-dialog-close>\r
            <img src="../../../../assets/icons/close.svg" alt="close" />\r
        </button>\r
    </div>\r
        <mat-dialog-content class="modalContent">\r
            <form [formGroup]="editForm" class="editForm">\r
                <div class="row">\r
                    <div class="col-12">\r
                        <div class="form-control-group">\r
                            <mat-label class="custom-label body-medium">Patient ID</mat-label>\r
                            <mat-form-field appearance="outline" class="custom-form-field">\r
                                <input type="text" name="patient_id" matInput id="patient_id" class="custom-form-control body"\r
                                    formControlName="patient_id">\r
                            </mat-form-field>\r
                        </div>\r
                    </div>\r
                    <div class="col-12">\r
                        <div class="form-control-group">\r
                            <mat-label class="custom-label body-medium">Patient Name (Enter first and last name) <span\r
                                    class="text-danger">*</span></mat-label>\r
                            <mat-form-field appearance="outline" class="custom-form-field">\r
                                <input type="text" name="name" id="name" matInput class="custom-form-control body"\r
                                    formControlName="name">\r
                            </mat-form-field>\r
                        </div>\r
                    </div>\r
                    <div class="col-12">\r
                        <div class="row">\r
                            <div class="col-6">\r
                                <div class="form-control-group">\r
                                    <mat-label class="custom-label body-medium">Gender</mat-label>\r
                                    <mat-form-field class="custom-form-field">\r
                                        <mat-select class="custom-form-control body" formControlName="gender">\r
                                            <mat-option value="male">Male</mat-option>\r
                                            <mat-option value="female">Female</mat-option>\r
                                            <mat-option value="other">other</mat-option>\r
                                        </mat-select>\r
                                    </mat-form-field>\r
                                </div>\r
                            </div>\r
                            <div class="col-6">\r
                                <div class="form-control-group">\r
                                    <mat-label class="custom-label body-medium">Blood Group</mat-label>\r
                                    <mat-form-field class="custom-form-field">\r
                                        <mat-select class="custom-form-control body" formControlName="blood">\r
                                            @for (blood of bloodGroup; track $index) {\r
                                            <mat-option [value]="blood">{{blood}}</mat-option>\r
                                            }\r
                                        </mat-select>\r
                                    </mat-form-field>\r
                                </div>\r
        \r
                            </div>\r
                        </div>\r
                    </div>\r
                    <div class="col-12">\r
                        <div class="row">\r
                            <div class="col-6">\r
                                <div class="form-control-group">\r
                                    <mat-label class="custom-label body-medium">Date of Birth</mat-label>\r
                                    <mat-form-field appearance="outline" class="custom-form-field">\r
                                        <input matInput [matDatepicker]="picker" formControlName="date"\r
                                            (dateChange)="onDateChange($event)" [min]="minDate" [max]="maxDate"\r
                                            (focus)="picker.open()" id="dob" (keydown)="onKeydown($event)"\r
                                            [placeholder]="dobPlaceHolder" class="custom-form-control body">\r
                                        <mat-hint>YYYY/MM/DD</mat-hint>\r
                                        <mat-datepicker-toggle matIconSuffix [for]="picker"></mat-datepicker-toggle>\r
                                        <mat-datepicker #picker></mat-datepicker>\r
                                    </mat-form-field>\r
                                </div>\r
                            </div>\r
                            <div class="col-6">\r
                                <div class="form-control-group">\r
                                    <mat-label class="custom-label body-medium">Age</mat-label>\r
                                    <mat-form-field appearance="outline" class="custom-form-field">\r
                                        <input type="number" name="age" id="age" matInput class="custom-form-control body"\r
                                            formControlName="age" [(ngModel)]="age">\r
                                    </mat-form-field>\r
                                </div>\r
                            </div>\r
                        </div>\r
                    </div>\r
                    <div class="col-12">\r
                        <div class="row">\r
                            <div class="col-6">\r
                                <div class="col-12">\r
                                    <div class="form-control-group">\r
                                        <mat-label class="custom-label body-medium">Height (cm)</mat-label>\r
                                        <mat-form-field appearance="outline" class="custom-form-field">\r
                                            <input type="number" name="name" id="name" matInput class="custom-form-control body"\r
                                                formControlName="height">\r
                                        </mat-form-field>\r
                                    </div>\r
                                </div>\r
                            </div>\r
                            <div class="col-6">\r
                                <div class="form-control-group">\r
                                    <mat-label class="custom-label body-medium">Weight (kg)</mat-label>\r
                                    <mat-form-field appearance="outline" class="custom-form-field">\r
                                        <input type="number" name="name" id="name" matInput class="custom-form-control body"\r
                                            formControlName="weight">\r
                                    </mat-form-field>\r
                                </div>\r
                            </div>\r
                        </div>\r
                    </div>\r
                </div>\r
            </form>\r
    </mat-dialog-content>\r
    <div class="modalFooter">\r
        <div class="ctaWrapper">\r
            <button class="clearAll">\r
                <p class="mb-0 body-medium" mat-dialog-close>Clear All</p>\r
            </button>\r
            <button class="updateCta" (click)="sendEditPayload()">\r
                <p class="mb-0 body-medium">Update</p>\r
            </button>\r
        </div>\r
    </div>\r
</div>\r
\r
}`;var ct=`.clear-all-inputs{display:flex;gap:20px;justify-content:flex-end;margin-top:16px}.clear-all-inputs button{padding:0;border:none;background:transparent}.clear-all-inputs .clear-all{font-family:Poppins;font-size:14px;font-weight:600;line-height:23.8px;color:#4121b3;text-align:left}.editPatientModalWrapper .modalHeader{padding:10px 12px;border-bottom:1px solid #E3DFE7;display:flex;align-items:center;justify-content:space-between}.editPatientModalWrapper .modalContent{color:#000!important;font-family:Poppins}.editPatientModalWrapper .modalContent .editForm{padding:24px}.editPatientModalWrapper .modalContent .editForm .form-control-group{margin-bottom:18px}.editPatientModalWrapper .modalContent .editForm .custom-label{display:block}.editPatientModalWrapper .modalContent .editForm .custom-form-field,.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper,.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper.mdc-text-field{width:100%}.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper.mdc-text-field--focused.mdc-text-field{border:none!important}.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix{padding:0!important}.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix input{width:100%}.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mat-mdc-select{width:100%;border:1px solid #DBD6E1!important;outline:none;border-radius:8px;background:#fcfcfd;padding:10px 12px}.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mdc-floating-label.mat-mdc-floating-label{color:#2b2532;font-family:Poppins,sans-serif}.editPatientModalWrapper .modalContent .editForm .custom-form-field .mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-form-field-infix .mat-mdc-input-element::placeholder{color:#554864;font-family:Poppins,sans-serif}.editPatientModalWrapper .modalContent .editForm .custom-form-field .custom-form-control{width:100%;border:1px solid #DBD6E1!important;outline:none;border-radius:8px;background:#fcfcfd;padding:10px 12px;font-size:1.4rem!important;font-weight:400!important;color:#000!important}.editPatientModalWrapper .modalFooter{border-top:1px solid #E3DFE7;padding:15px 12px}.editPatientModalWrapper .modalFooter .ctaWrapper{display:flex;align-items:center;justify-content:flex-end;gap:10px}.editPatientModalWrapper .modalFooter .ctaWrapper .clearAll,.editPatientModalWrapper .modalFooter .ctaWrapper .updateCta{padding:10px 20px;border:none;border-radius:8px}.editPatientModalWrapper .modalFooter .ctaWrapper .clearAll{color:#4121b3;background:transparent}.editPatientModalWrapper .modalFooter .ctaWrapper .updateCta{color:#fff;background:#4121b3}.NewPatientplaceholder{padding:14px 0 0}
`;var E=class{constructor(t){this.el=t}onInputChange(t){let e=this.el.nativeElement,a=e.value,o=a.replace(/[^0-9]/g,"");o.length>this.maxLength?e.value=o.slice(0,this.maxLength):e.value=o,e.value!==a&&(t.stopPropagation(),e.dispatchEvent(new Event("input",{bubbles:!0})))}static{this.ctorParameters=()=>[{type:G}]}static{this.propDecorators={maxLength:[{type:m,args:["appMaxLength"]}],onInputChange:[{type:j,args:["input",["$event"]]}]}}};E=u([z({selector:"[appMaxLength]",standalone:!0})],E);var ft=class{constructor(t){this.mat_date_locale=t,this.dobPlaceHolder="YYYY/MM/DD",this.bloodGroup=["A+","A-","B+","B-","AB+","AB-","O+","O-"],this.patientStatus=d,this.flowProcessStatus=f,this.emitPatientDetails=new P,this.refereshPatientList=new P(!1),this.emitThreadOption=new P,this.patientService=r(A),this.router=r(B),this.conversationService=r(T),this.encryptionService=r(S),this.toasterService=r(ot),this.dialougeService=r(et),this.isExistingPatient=!1,this.minDate=new Date(1900,0,1),this.maxDate=new Date}ngOnInit(){this.initForm(),this.setFormValidation(this.formStatus),this.patchDetailsForEdit()}fetchExistingPatient(t){this.patientService.checkExistingPatient(t).subscribe({next:e=>{e&&e?.status===200&&(this.isExistingPatient=!0,this.responseMessage=e?.message)},error:e=>{},complete:()=>{}})}setFormValidation(t){if(t)switch(t){case d.ADD_PATIENT:this.addPatientForm.get("name")?.setValidators([p.required,p.minLength(3),p.maxLength(25)]),this.addPatientForm.updateValueAndValidity();break;case d.PATIENT_DETAILS:this.addPatientForm.get("gender")?.setValidators([p.required]),this.addPatientForm.get("age")?.setValidators([p.required]),this.addPatientForm.get("height")?.setValidators([p.required]),this.addPatientForm.get("weight")?.setValidators([p.required]),this.addPatientForm.get("date")?.setValidators([p.required]),this.addPatientForm.get("blood")?.setValidators([p.required]),this.addPatientForm.updateValueAndValidity();break;case d.CONSULTATION:this.addPatientForm.get("patient_type")?.setValidators([p.required]),this.addPatientForm.get("symptoms")?.setValidators([p.required]),this.addPatientForm.updateValueAndValidity();break;default:break}}patchDetailsForEdit(){if(this.componentType==="Form")if(this.processStatus===this.flowProcessStatus.EDIT_PATIENT&&this.patientDetails){let t={name:this.patientDetails?.name,gender:this.patientDetails?.gender||"",height:this.patientDetails?.height||"",weight:this.patientDetails?.weight||"",date:this.patientDetails?.date||"",blood:this.patientDetails?.blood||"",patient_id:this.patientDetails?.patient_id||"",age:this.patientDetails?.age||"",id:this.patientDetails?.id||""};this.addPatientForm.patchValue(t),this.age=this.patientDetails?.age||0}else this.processStatus===f.START_CONSULTATION&&this.formStatus===d.PATIENT_DETAILS&&(this.addPatientForm.get("name")?.setValue(this.conversationService.patientDetails$()?.name),this.addPatientForm.get("patient_id")?.setValue(this.conversationService.patientDetails$()?.patient_id));else this.patientDetails&&this.editForm.patchValue({patient_id:this.patientDetails?.patient_id||"",gender:this.patientDetails?.gender||"",height:this.patientDetails?.height||"",weight:this.patientDetails?.weight||"",date:this.patientDetails?.date||"",blood:this.patientDetails?.blood||"",age:this.patientDetails?.age||"",id:this.patientDetails?.id||"",name:this.patientDetails?.name||""}),this.age=this.patientDetails?.age||0}handlePatientEdit(){this.patientService.updateExistingPatient(h(c({},this.addPatientForm.value),{id:this.patientDetails?.id,age:this.age||0})).subscribe({next:t=>{t&&t?.status===200&&this.refereshPatientList.emit(!0)},error:t=>{}})}addNewPatientValidation(){switch(this.processStatus){case f.START_CONSULTATION:this.handleAddPatientWithThread();break;case f.ADD_NEW_PATIENT:this.handleAddNewPatient();break;case f.EDIT_PATIENT:this.handlePatientEdit();break}}handleAddPatientWithThread(){if(this.processStatus===f.START_CONSULTATION&&this.formStatus===d.ADD_PATIENT)if(this.isExistingPatient)this.router.navigateByUrl("doctor/home/"+this.addPatientForm.get("patient_id")?.value);else{let t={name:this.addPatientForm.get("name")?.value,patient_id:this.addPatientForm.get("patient_id")?.value||null};this.patientService.addNewPatient(t).pipe().subscribe({next:e=>{if(e)if(e?.data?.is_existing){this.isExistingPatient=!0,this.responseMessage=e?.message;return}else this.conversationService.patientDetails$.update(o=>{var a=L(o,[]);return h(c(c({},a),e?.data),{name:this.addPatientForm.get("name")?.value,patient_id:this.addPatientForm.get("patient_id")?.value,id:e?.data?.id})}),this.conversationService.startConsultation(h(c({},this.conversationService.patientDetails$()),{session_type:1})).subscribe({next:a=>{if(a&&a?.status===200){localStorage.removeItem("last_consultation_id");let o=this.encryptionService.encrypt(a.data?.consultation_model_id);localStorage.setItem("last_consultation_id",o);let s=this.conversationService.patientDetails$()?.uuid?this.conversationService.patientDetails$()?.uuid:this.encryptionService.getDecryptedData("patientId"),l=this.encryptionService.encrypt(w.Start_New_Conversation);localStorage.setItem("session_type",l),this.conversationService.selectedLangugae.set("en"),this.router.navigate([`/doctor/new-consultation/${s}`])}},error:a=>{this.toasterService.showToaster({title:"Error",message:a?.error?.message},"error-light")},complete:()=>{this.addPatientForm.reset()}})},error:e=>{e?.status===422&&(this.isExistingPatient=!0,this.responseMessage=e?.error?.message)}})}else if(this.processStatus===f.START_CONSULTATION&&this.formStatus===d.CONSULTATION){if(this.addPatientForm.valid){let t=h(c({},this.conversationService.patientDetails$()),{age:this.age||0,symptoms:(this.addPatientForm.get("symptoms")?.value).join(""),patient_type:this.addPatientForm.get("patient_type")?.value,name:this.conversationService.patientDetails$()?.name,patient_id:this.conversationService.patientDetails$()?.patient_id,session_type:1});this.conversationService.addPatient(t).subscribe({next:e=>{if(e&&e?.status===200){localStorage.removeItem("last_consultation_id");let a=this.encryptionService.encrypt(e.data?.consultation_model_id);localStorage.setItem("last_consultation_id",a);let o=this.conversationService.patientDetails$()?.patient_id?this.conversationService.patientDetails$()?.patient_id:this.encryptionService.getDecryptedData("patientId"),s=this.encryptionService.encrypt(w.Start_New_Conversation);localStorage.setItem("session_type",s),this.conversationService.selectedLangugae.set("en"),this.router.navigate([`/doctor/home/${o}`])}},error:e=>{this.toasterService.showToaster({title:"Error",message:e?.error?.message},"error-light")},complete:()=>{this.addPatientForm.reset()}})}}else this.processStatus===f.START_CONSULTATION&&this.formStatus===d.PATIENT_DETAILS&&(this.conversationService.patientDetails$.update(t=>t=h(c(c({},t),this.addPatientForm.value),{isEdited:!0,age:this.age})),this.patientService.updateExistingPatient(h(c({},this.addPatientForm.value),{age:this.age,id:this.conversationService.patientDetails$()?.id})).subscribe({next:t=>{t&&t?.status===200&&this.conversationService.startstep.update(e=>e+1)},error:t=>{}}))}handleAddNewPatient(){if(this.formStatus===d.ADD_PATIENT)if(this.isExistingPatient)this.router.navigateByUrl("doctor/home/"+this.addPatientForm.get("patient_id")?.value);else{let t={name:this.addPatientForm.get("name")?.value,patient_id:this.addPatientForm.get("patient_id")?.value};this.patientService.addNewPatient(t).pipe().subscribe({next:e=>{if(e)if(e?.data?.is_existing){this.isExistingPatient=!0,this.responseMessage=e?.message;return}else this.router.navigateByUrl("/doctor/patient-list")},error:e=>{e?.status===422&&(this.isExistingPatient=!0,this.responseMessage=e?.error?.message)}})}else if(this.formStatus===d.CONSULTATION&&this.addPatientForm.valid){let t=h(c({},this.patientDetails),{age:this.age||0,symptoms:(this.addPatientForm.get("symptoms")?.value).join(""),patient_type:this.addPatientForm.get("patient_type")?.value});this.conversationService.addPatient(t).subscribe({next:e=>{if(e&&e?.status===200){localStorage.removeItem("last_consultation_id");let a=this.encryptionService.encrypt(e.data?.consultation_model_id);localStorage.setItem("last_consultation_id",a);let o=this.patientDetails?.patient_id?this.patientDetails?.patient_id:this.encryptionService.getDecryptedData("patientId"),s=this.encryptionService.encrypt(w.Start_New_Conversation);localStorage.setItem("session_type",s),this.conversationService.selectedLangugae.set("en"),this.router.navigate([`/doctor/home/${o}`])}},error:e=>{this.toasterService.showToaster({title:"Error",message:e?.error?.message},"error-light")},complete:()=>{this.addPatientForm.reset()}})}}initForm(){this.componentType==="Form"?this.addPatientForm=new M({name:new n,patient_id:new n,gender:new n,age:new n({value:"",disabled:!0}),height:new n,weight:new n,date:new n,patient_type:new n,blood:new n,symptoms:new n}):this.editForm=new M({patient_id:new n(""),name:new n(""),gender:new n(""),age:new n({value:"",disabled:!0}),height:new n(""),weight:new n(""),date:new n,blood:new n("")})}hasAnyValue(){return Object.values(this.addPatientForm.controls).some(t=>t.value)}isInvalidInput(t,e){return!!(this.addPatientForm.get(t)?.hasError(e)&&this.addPatientForm.get(t)?.touched)}switchPlaceholder(){switch(this.mat_date_locale){case"en-US":this.dobPlaceHolder="MM/DD/YYYY";return;case"en-GB":this.dobPlaceHolder="DD/MM/YYYY";return;case"jp-JP":default:this.dobPlaceHolder="YYYY/MM/DD"}}onKeydown(t){if(t.key==="Enter"){t.preventDefault();let a=t.target.closest("form")?.querySelectorAll('input, select, textarea, button, [tabindex]:not([tabindex="-1"])');if(a){let o=Array.prototype.slice.call(a),s=o.indexOf(t.target),l=o[s+1];l&&l.focus()}}}calculateAge(t){let e=new Date,a=e.getFullYear()-t.getFullYear(),o=e.getMonth()-t.getMonth();return(o<0||o===0&&e.getDate()<t.getDate())&&a--,a}onDateChange(t){let e=t.value;e&&(this.age=this.calculateAge(e))}sendEditPayload(){this.editFormValue=h(c({},this.editForm.value),{age:this.age||0,id:this.patientDetails?.id}),this.emitPatientDetails.emit(this.editFormValue)}static{this.ctorParameters=()=>[{type:String,decorators:[{type:C,args:[X]}]}]}static{this.propDecorators={formStatus:[{type:m}],processStatus:[{type:m}],patientDetails:[{type:m}],componentType:[{type:m,args:[{required:!0}]}],emitPatientDetails:[{type:b}],refereshPatientList:[{type:b}],emitThreadOption:[{type:b}]}}};ft=u([y({selector:"app-patient-form",standalone:!0,imports:[k,E,N],template:pt,styles:[ct]})],ft);var ut=`<div class="dr-consultation d-flex flex-column">\r
    <div class="close">\r
        <span>Consultation History</span>\r
        <button (click)="close(false);"><img src="assets/icons/close.svg" alt="close"></button>\r
    </div>\r
    <div class="d-flex flex-column" style="height: 75vh;">\r
        <div class="consultation-data custom-scroll">\r
            <div class="consultations-items">\r
                <div class="title">Consultations ({{consultationData.length}} Items)</div>\r
                <ul class="custom-scroll">\r
                    @if (consultationData&&consultationData.length) {\r
                    @for (consultation of consultationData; track $index) {\r
                    <li [ngClass]="(consultation?.id===modelDataValue?.id)?'active':''"\r
                        (click)="getConsultation(consultation)">\r
                        <div class="name">{{consultation?.title}}</div>\r
                        <div class="time">{{consultation?.created_at | date:'EE, MMM d, h:mm a'}}</div>\r
                    </li>\r
                    }\r
                    }@else {\r
                    <div class="d-flex justify-content-center mt-4"><mat-spinner [diameter]="40"></mat-spinner></div>\r
                    }\r
                </ul>\r
            </div>\r
            <div class="consultations-detail custom-scroll">\r
                <div class="title">Consultation Detail</div>\r
                @if (modelDataValue) {\r
                <!-- @if(doctorData){\r
                <div class="doctor-profile">\r
                    <div class="profile-pic">\r
                        <div class="pic">\r
                            <span class="body-medium">{{doctorData?.full_name | initials}}</span>\r
                        </div>\r
                        <div class="profile">\r
                            <p class="dr-name">{{doctorData?.full_name}}</p>\r
                            <p class="dr-spaciality">\r
                                @for (spaciality of doctorData?.specialities; track $index;let last = $last) {\r
                                <span>{{spaciality?.name}}{{last?'':','}} </span>\r
                                }\r
                            </p>\r
                        </div>\r
                    </div>\r
                    @if (doctorData?.patient_type?.length) {\r
                    <p class="patient-type">Patient type</p>\r
                    <div class="patient-type-list type-list-data">\r
                        @for (item of doctorData?.patient_type; track $index) {\r
                        <span class="type-list chip-style">{{item?.name}}</span>\r
                        }\r
                    </div>\r
                    }\r
                    @if (doctorData?.symptoms?.length) {\r
                    <p class="symptoms-type">Symptoms</p>\r
                    <div class="symptoms-type-list type-list-data">\r
                        @for (item of doctorData?.symptoms; track $index) {\r
                        <span class="type-list chip-style">{{item?.name}}</span>\r
                        }\r
                    </div>\r
                    }\r
                    @if (doctorData?.current_medication?.length) {\r
                    <p class="medication-type">Current Medication</p>\r
                    <div class="medication-type-list type-list-data">\r
                        @for (item of doctorData?.current_medication; track $index) {\r
                        <span class="type-list chip-style"><span>{{item?.name}}</span>\r
                            <img class="ms-2" src="assets/icons/dr-home/info-circle.svg" alt="info">\r
                        </span>\r
                        }\r
                    </div>\r
                    }\r
                </div>\r
                } -->\r
                @if (patientData) {\r
                <div class="patient-profile mt-2">\r
                    <div class="header">\r
                        <div class="profile">\r
                            <div class="pic" ngClass="profile-circule-0">\r
                                <span>{{ patientData?.name | initials}}</span>\r
                            </div>\r
                            <div class="detail">\r
                                <p class="name">{{ patientData?.name?patientData?.name:'Patient name' }}</p>\r
                                <p class="id-gender-age">\r
                                    <span class="id">ID: {{ patientData?.patient_id?patientData?.patient_id:'Patient-Id'\r
                                        }}</span> |\r
                                    <span class="gender">{{ patientData?.gender?patientData?.gender:'gender' | titlecase\r
                                        }}</span> ,\r
                                    <span class="age">{{ patientData?.age?patientData?.age:'0' }} Years</span>\r
                                </p>\r
                            </div>\r
                        </div>\r
                    </div>\r
                    <div class="blood-height-weight">\r
                        <div class="blood">\r
                            <div class="title">Blood</div>\r
                            <div class="value">{{ patientData?.blood?patientData?.blood:'--' }}</div>\r
                        </div>\r
                        <div class="height">\r
                            <div class="title">Height</div>\r
                            <div class="value">{{ patientData?.height?patientData?.height:'-- '}}cm</div>\r
                        </div>\r
                        <div class="weight">\r
                            <div class="title">Weight</div>\r
                            <div class="value">{{ patientData?.weight?patientData?.weight:'-- '}}kg</div>\r
                        </div>\r
                    </div>\r
                    <div class="visit-type">\r
                        <div class="visit">\r
                            <div class="title">Last Visit:</div>\r
                            <div class="value">\r
                                {{patientData?.lastvisit ? (patientData?.lastvisit | date:'shortDate'):'---' }}\r
                            </div>\r
                        </div>\r
                        <div class="type">\r
                            <div class="title">Patient Type:</div>\r
                            <div class="value">{{ patientData?.patient_type?patientData?.patient_type:'---' }}</div>\r
                        </div>\r
                    </div>\r
                    <div class="doctor-name">\r
                        <p class="body-medium">Doctor Name: <span class="body-medium"> {{doctorData?.full_name}}</span></p>\r
                    </div>\r
                </div>\r
                }\r
                <div class="summary py-4 w-100">\r
                    <mat-accordion>\r
                        @if (summaryData) {\r
                        <mat-expansion-panel [expanded]="true">\r
                            <mat-expansion-panel-header>\r
                                <mat-panel-title>Summary</mat-panel-title>\r
                            </mat-expansion-panel-header>\r
                            <!-- <p class="body">\r
                                {{summaryData}}\r
                            </p> -->\r
                            <!-- <textarea class="body summary w-100" [value]="summaryData"\r
                                style="border: none; resize: none; padding: 16px; border-radius: 8px;" rows="15"\r
                                disabled></textarea> -->\r
                                <div class="p-3 summary-wrapper">\r
                                    @if(summaryData.length){\r
                                    @for (item of summaryData; track $index) {\r
                                    @if(item){\r
                                    @if(item.primary_key){\r
                                    <p class="subtitle-medium title" style="color: #A5666C;">{{item.primary_key}}\r
                                    </p>\r
                                    }\r
                                    @if(item.value){\r
                                    <ul>\r
                                        @for (subItem of item.value; track $index) {\r
                                        @if(checkObject(subItem)){\r
                                        @if(subItem.primary_key && subItem.value[0] !== "[not provided]"){\r
                                        <p class="subtitle-medium title" style="color: #A5666C;">\r
                                            {{subItem.primary_key}}</p>\r
                                        }\r
                                        @if(checkArray(subItem.value)){\r
                                        <ul>\r
                                            @for (item of subItem.value; track $index) {\r
                                            @if(item !== '[not provided]'){\r
                                            <li class="body" [innerHTML]="item || 'Not Applicable'"\r
                                                >\r
                                                {{item}}\r
                                            </li>\r
                                            }\r
                                            }\r
                                        </ul>\r
                                        }@else {\r
                                        <p class="body">{{subItem.value || 'Not Applicable'}}</p>\r
                                        }\r
\r
                                        }@else {\r
                                        <li class="body" [innerHTML]="subItem || 'Not Applicable'"\r
                                            >\r
                                        </li>\r
                                        }\r
                                        }\r
                                    </ul>\r
                                    }\r
                                    }\r
                                    }\r
                                    }\r
\r
                                </div>\r
\r
                        </mat-expansion-panel>\r
                        }\r
                        @if (ICDCodes && ICDCodes.length) {\r
                        <!-- <mat-expansion-panel>\r
                            <mat-expansion-panel-header>\r
                                <mat-panel-title>ICD-10 Code</mat-panel-title>\r
                            </mat-expansion-panel-header>\r
                            <div class="body">\r
                                <div class="tableWrapper my-3">\r
                                    <table mat-table [dataSource]="ICDCodes" matSort class="cptCodeTable">\r
                                        <ng-container matColumnDef="Code">\r
                                            <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_name"\r
                                                style="color: #000; border-radius: 8px;"> ICD-10 Codes\r
                                            </th>\r
                                            <td mat-cell *matCellDef="let element"> {{element.code}} </td>\r
                                        </ng-container>\r
                                        <ng-container matColumnDef="Description">\r
                                            <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_id"\r
                                                style="color: #000; border-radius: 8px;"> Description\r
                                            </th>\r
                                            <td mat-cell *matCellDef="let element"> {{element.description}} </td>\r
                                        </ng-container>\r
                                        <tr mat-header-row *matHeaderRowDef="tableColumn"></tr>\r
                                        <tr mat-row *matRowDef="let row; columns: tableColumn;" [id]="row.id"></tr>\r
                                    </table>\r
                                </div>\r
                            </div>\r
                        </mat-expansion-panel> -->\r
                        }\r
                        @if(CPTCodes && CPTCodes.length){\r
                        <!-- <mat-expansion-panel>\r
                            <mat-expansion-panel-header>\r
                                <mat-panel-title>CPT Code</mat-panel-title>\r
                            </mat-expansion-panel-header>\r
                            <div class="body">\r
                                <div class="tableWrapper my-3">\r
                                    <table mat-table [dataSource]="CPTCodes" matSort class="cptCodeTable">\r
                                        <ng-container matColumnDef="Code">\r
                                            <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_name"\r
                                                style="color: #000;border-radius: 8px;">\r
                                                CPT Codes\r
                                            </th>\r
                                            <td mat-cell *matCellDef="let element"> {{element.code}} </td>\r
                                        </ng-container>\r
                                        <ng-container matColumnDef="Description">\r
                                            <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_id"\r
                                                style="color: #000; border-radius: 8px;">\r
                                                Description\r
\r
                                            </th>\r
                                            <td mat-cell *matCellDef="let element"> {{element.description}} </td>\r
                                        </ng-container>\r
                                        <tr mat-header-row *matHeaderRowDef="tableColumn"></tr>\r
                                        <tr mat-row *matRowDef="let row; columns: tableColumn;" [id]="row.id"></tr>\r
                                    </table>\r
                                </div>\r
                            </div>\r
                        </mat-expansion-panel> -->\r
                        }\r
                    </mat-accordion>\r
                    @if (!summaryData&&!ICDCodes.length&&!CPTCodes.length) {\r
                        <p class="text-center body m-0">No data available at the moment.</p>\r
                    }\r
                    <div class="notes-and-options">\r
                        @if(notesValue){\r
                        <div class="add-notes">\r
                            <div class="header">\r
                                <div class="doctor">\r
                                    <!-- <img src="assets/image/profile/drprofile.jpg" alt=""> -->\r
                                    <span class="notes-dr-pic">{{doctorData?.full_name | initials}}</span>\r
                                    <div class="name"><span>Doctor\u2019s Note</span></div>\r
                                </div>\r
                            </div>\r
                            <textarea name="add-notes" (input)="getNotesvalue($event)" cols="4" readonly\r
                                [value]="notesValue"></textarea>\r
                            <p class="time">{{currentTime|date:'shortTime'}}</p>\r
                        </div>\r
                        }\r
                    </div>\r
                    \r
                </div>\r
                }@else {\r
                <div class="d-flex justify-content-center mt-4"><mat-spinner [diameter]="40"></mat-spinner></div>\r
                }\r
            </div>\r
        </div>\r
\r
        <div class="footer mt-auto">\r
            <button class="cancel" type="button" (click)="close(false);">Cancel</button>\r
            <button class="start" type="button" (click)="showDetail()" [disabled]="show_details_disabled">\r
                <p class="body m-0">Show Details</p>\r
            </button>\r
        </div>\r
    </div>\r
</div>`;var ht=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.dr-consultation{border-radius:8px;position:relative;overflow:hidden}.dr-consultation .close{display:flex;align-items:center;justify-content:space-between;padding:12px;border-bottom:1px solid #E3DFE7;position:sticky;top:0;left:0;background-color:#fff}.dr-consultation .close span{font-size:1.8rem;font-weight:500;line-height:27px;text-align:left;color:#000}.dr-consultation .close button{background-color:transparent;border-radius:4px;padding:0;transition:all ease .5s;border:none;outline:none}.dr-consultation .close button:hover{background-color:#80808024}.dr-consultation .consultation-data{display:flex;padding:24px 4px 0 24px;overflow:auto}.dr-consultation .consultation-data .consultations-items{flex:0 0 250px}.dr-consultation .consultation-data .consultations-items ul{max-height:100%;overflow-y:auto;margin:0 16px 0 0;padding:0;list-style:none}.dr-consultation .consultation-data .consultations-items ul li{padding:6px;border-radius:4px;cursor:pointer;font-family:Poppins;text-align:left}.dr-consultation .consultation-data .consultations-items ul li:hover{background-color:#f2f0f4}.dr-consultation .consultation-data .consultations-items ul li .name{font-size:1.4rem;font-weight:500;line-height:23.8px;color:#2b2532}.dr-consultation .consultation-data .consultations-items ul li .time{font-size:1.2rem;font-weight:400;line-height:18px;letter-spacing:.5px;color:#827198}.dr-consultation .consultation-data .consultations-items ul .active{background-color:#f2f0f4}.dr-consultation .consultation-data .consultations-detail{height:60vh;overflow-y:auto;flex:1;padding-right:6px}.dr-consultation .consultation-data .consultations-detail .doctor-profile{margin-top:18px;background-color:#f2f0f4;border-radius:12px;padding:24px}.dr-consultation .consultation-data .consultations-detail .doctor-profile .profile-pic{display:flex;align-items:center;gap:8px;margin-bottom:20px}.dr-consultation .consultation-data .consultations-detail .doctor-profile .profile-pic .pic span{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;border:1px solid #fff;background:linear-gradient(#d7a6e3,#a494f2,#592de8);background:linear-gradient(163deg,#d7a6e3,#a494f2 23%,#592de8 94%)}.dr-consultation .consultation-data .consultations-detail .doctor-profile .profile-pic .profile .dr-name{margin:0;font-size:1.4rem;font-weight:500}.dr-consultation .consultation-data .consultations-detail .doctor-profile .profile-pic .profile .dr-spaciality{margin:0;font-size:1.2rem;font-weight:400;line-height:24px;letter-spacing:.5px}.dr-consultation .consultation-data .consultations-detail .doctor-profile .patient-type,.dr-consultation .consultation-data .consultations-detail .doctor-profile .medication-type,.dr-consultation .consultation-data .consultations-detail .doctor-profile .symptoms-type{font-size:1.2rem;font-weight:500;line-height:18px;letter-spacing:.5px;margin-bottom:12px}.dr-consultation .consultation-data .consultations-detail .doctor-profile .patient-type-list .type-list{border-color:#ddb035;background-color:#fcecb2}.dr-consultation .consultation-data .consultations-detail .doctor-profile .symptoms-type-list .type-list{border-color:#f5c6c5;background-color:#fae4e4}.dr-consultation .consultation-data .consultations-detail .doctor-profile .medication-type-list .type-list{border-color:#a1d1f9;background-color:#e9f4fe}.dr-consultation .consultation-data .consultations-detail .patient-profile{background-color:#fcfcfd;border:1px solid #EAE7EE;border-radius:12px;padding:19px 24px;max-width:422px;transition:all ease .5s}.dr-consultation .consultation-data .consultations-detail .patient-profile .header,.dr-consultation .consultation-data .consultations-detail .patient-profile .header .profile{display:flex;align-items:center;justify-content:space-between;gap:8px}.dr-consultation .consultation-data .consultations-detail .patient-profile .header .profile .detail .name{font-size:1.8rem;font-weight:500;line-height:27px;margin:0;color:#000}.dr-consultation .consultation-data .consultations-detail .patient-profile .header .profile .detail .id-gender-age{font-size:1.2rem;font-weight:400;text-align:left;color:#554864}.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight{display:flex;gap:8px;margin-top:4px}.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .blood,.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .weight,.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .height{width:116.67px;height:61px;border-radius:12px;padding:6px 10px;background-color:#f7f4fe}.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .blood .title,.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .weight .title,.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .height .title{font-size:1.2rem;font-weight:500;color:#554864;text-align:left}.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .blood .value,.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .weight .value,.dr-consultation .consultation-data .consultations-detail .patient-profile .blood-height-weight .height .value{font-size:1.8rem;font-weight:500;text-align:left;color:#000}.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type{display:flex;margin:12px 0;gap:20px}.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .visit,.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .type{font-size:1.2rem;font-weight:500;text-align:left}.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .visit .title,.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .type .title{color:#554864}.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .visit .value,.dr-consultation .consultation-data .consultations-detail .patient-profile .visit-type .type .value{color:#a5666c}.dr-consultation .footer{display:flex;justify-content:end;padding:6px 12px;border-top:1px solid #E3DFE7;position:sticky;bottom:0;right:0;background-color:#fff}.dr-consultation .footer .cancel{background:transparent;padding:8px 20px;border-radius:8px;border:none;font-size:1.4rem;font-weight:500;line-height:23.8px;color:#4121b3}.dr-consultation .footer .start{background:#4121b3;padding:8px 20px;border-radius:8px;border:none;color:#fff}.chip-style{border:1px solid;border-radius:64px;padding:8px 18px;font-size:1.2rem}.chip-style span{font-weight:500;line-height:18px;letter-spacing:.5px}.type-list-data{margin-bottom:18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-start;gap:8px}.title{font-size:1.2rem;font-weight:500;text-align:left;color:#a5666c}.add-notes{border:1px solid #EAE7EE;border-radius:8px;padding:12px;background-color:#faf9fb;margin:16px 0}.add-notes .header{display:flex;align-items:center;justify-content:space-between}.add-notes .header .doctor{display:flex;margin-bottom:12px;gap:8px}.add-notes .header .doctor img{width:24px;height:24px;border-radius:50%;object-fit:fill}.add-notes .header .doctor .name{font-size:1.2rem;font-weight:500;text-align:left;color:#a5666c}.add-notes .header .delete img,.add-notes .header .copy img,.add-notes .header .edit img{cursor:pointer}.add-notes textarea{width:100%;font-size:1.4rem;font-weight:400;line-height:23.8px;text-align:left;color:#2b2532;padding:8px;border:1px solid #EAE7EE;border-radius:4px;background-color:#faf9fb;outline:none;min-height:100px}.add-notes .time{font-size:1rem;font-weight:400;line-height:15px;letter-spacing:.5px;text-align:left;color:#554864;margin:0}.summary mat-expansion-panel{margin-bottom:12px;box-shadow:none;border:1px solid #E3DFE7;border-radius:12px}.summary mat-expansion-panel mat-expansion-panel-header{border-bottom:1px solid #E3DFE7;border-bottom-right-radius:0;border-bottom-left-radius:0}.summary mat-expansion-panel mat-expansion-panel-header mat-panel-title{font-size:1.8rem;font-weight:500;line-height:27px;text-align:left;color:#554864}::ng-deep .mat-expansion-panel-body{padding:16px!important}.notes-dr-pic{width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;border:1px solid #fff;background:linear-gradient(163deg,#d7a6e3,#a494f2 23%,#592de8 94%);font-size:10px}.profile-circule,.profile-circule-0,.dr-consultation .consultation-data .consultations-detail .patient-profile .header .profile .pic{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:Poppins;font-size:18px;font-weight:500;line-height:27px;text-align:center}.profile-circule-0{color:#fcfcfd;background:linear-gradient(142.13deg,#d7a6e3 14.78%,#a494f2 33.06%,#592de8 90.34%)}
`;var gt=class{constructor(t,e,a){this.conversationService=t,this.encryptionService=e,this.modelData=a,this.dialogRef=r(Q,{optional:!0}),this.consultationData=[],this.summaryData="",this.CPTCodes=[],this.ICDCodes=[],this.tableColumn=["Code","Description"],this.notesValue="",this.currentTime="",this.show_details_disabled=!1,this.destroy$=new I,this.commonService=r(nt),this.dateOptions={weekday:"short",year:"numeric",month:"short",day:"numeric",hour:"numeric",minute:"numeric",hour12:!0},this.doctorData={patient_type:[],symptoms:[],current_medication:[]},this.patientData={name:"",patient_id:"",gender:"",age:"",blood:"",height:"",weight:"",lastvisit:"",patient_type:""}}ngOnInit(){if(this.callOnInit(),this.currentTime=new Date().toISOString(),this.modelData&&this.modelData.modalType==="show_all"){let t=this.encryptionService.encrypt(this.consultationData[0]?.id);localStorage.setItem("last_consultation_id",t)}}getNotesvalue(t){let e=t.target;this.notesValue=e.value}close(t){this.dialogRef?.close(t)}showDetail(){this.close({data:this.modelDataValue,consultation:this.modelData})}callOnInit(){let t=this.modelData.modalType==="dr-home"||this.modelData.modalType==="follow-up"?this.modelData.id:this.encryptionService.getDecryptedData("patient_model_id");if(t){let e={patient_model_id:t};this.conversationService.getAllConsultation(e).pipe(F(this.destroy$)).subscribe({next:a=>{a&&a.status===200&&(this.consultationData=a.data,this.modelData&&this.modelData.modalType==="consultationCard"?this.getConsultationData(this.modelData.data):this.modelData&&this.modelData?.modalType==="show_all"?this.getConsultationData(this.consultationData[0]):this.modelData&&this.modelData?.modalType==="dr-home"?this.getConsultationData(this.modelData?.last_consultation_id):this.modelData&&this.modelData?.modalType==="follow-up"&&this.getConsultationData(this.consultationData[0]))},complete:()=>{}})}}getConsultation(t){this.getConsultationData(t)}flatternNestedObject(t){let e={};if(!t&&typeof t!="object")return[];function a(o,s,l){let x=[];for(let D in l)Object.prototype.hasOwnProperty.call(l,D)&&(x.push(l[D]),s[o].value=x)}for(let o in t)if(Object.prototype.hasOwnProperty.call(t,o)){if(Array.isArray(t[o].value)){let s=t[o].value;if(s.length)for(let l of s)typeof l=="object"&&a(o,t,l)}e[o]=t[o]}return Object.values(e)}checkObject(t){return typeof t=="object"}checkArray(t){return Array.isArray(t)}getConsultationData(t){if(t){if(this.modelDataValue=null,this.ICDCodes=[],this.CPTCodes=[],typeof t!="number"){let e=this.encryptionService.encrypt(t?.id);localStorage.setItem("last_consultation_id",e)}else{let e=this.encryptionService.encrypt(t);localStorage.setItem("last_consultation_id",e)}this.show_details_disabled=!0,this.conversationService.getAllConsultationDetail(this.encryptionService.getDecryptedData("last_consultation_id")).pipe(F(this.destroy$)).subscribe({next:e=>{if(e&&e.status===200){this.show_details_disabled=!1;let{patient_name:a,patient_id:o,gender:s,age:l,blood:x,height:D,weight:vt,lastvisit:yt,patient_type:$,created_by:bt,sessions:wt}=e.data;this.patientData={name:a,patient_id:o,gender:s,age:l,blood:x,height:D,weight:vt,lastvisit:yt,patient_type:$},this.modelDataValue=e.data;let g=wt[0];this.doctorData=bt,this.doctorData.patient_type=[{name:$}],this.doctorData.symptoms=g.symptoms&&g.symptoms.split(",").map(v=>({name:v}));try{let v=JSON.parse(g.summary);this.summaryData=this.flatternNestedObject(v)}catch{this.summaryData=g.summary}if(this.notesValue=g.note,g.codes){let v=JSON.parse(g.codes);this.ICDCodes=v.icd,this.CPTCodes=v.cpt}}},error:e=>{this.show_details_disabled=!1},complete:()=>{this.show_details_disabled=!1}})}}ngOnDestroy(){this.destroy$.next(),this.destroy$.complete()}static{this.ctorParameters=()=>[{type:T},{type:S},{type:void 0,decorators:[{type:V},{type:C,args:[tt]}]}]}};gt=u([y({selector:"app-dr-consultation",standalone:!0,imports:[N,st],template:ut,styles:[ht]})],gt);export{rt as a,lt as b,w as c,E as d,k as e,d as f,f as g,A as h,ft as i,gt as j};
