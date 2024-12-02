import{c as n,h as I,i as k,j as L}from"./chunk-SOUBWLHR.js";import{a as F}from"./chunk-2UPRJZZV.js";import{a as C}from"./chunk-JLWTMGX5.js";import{a as D}from"./chunk-4H3NRNTM.js";import"./chunk-HUYSEPN2.js";import{a as x}from"./chunk-VFNXWVHD.js";import{A as P,a as d,b as c,c as l,r as S,z as _}from"./chunk-4VTRN7CA.js";import"./chunk-5NLL5WLP.js";import{j as w}from"./chunk-LNJG4CY6.js";import"./chunk-7IWRDXS4.js";import{F as f,Rb as b,W as s,f as g,ha as r,jb as p,l as u,na as v,vb as y}from"./chunk-OPMJ6RVE.js";import{a as m,b as h}from"./chunk-WWX6BADO.js";var N=`<div class="home-patient-listing" (click)="onClick($event)">\r
    <div class="patient-listing custom-scroll container-fluid">\r
            @if (patientListData&&patientListData.length) {\r
            @for (patient of patientListData; track patient;let i = $index)\r
            {\r
                <div class="list-item"\r
                    [class.selected]="selectedIndex === i">\r
                    <div class="header">\r
                        <div class="profile" id="patientProfileCard">\r
                            <div class="pic" [ngStyle]="{'background': patientGradients[i]}">\r
                                <span>{{ patient?.name | initials}}</span>\r
                            </div>\r
                            <div class="detail">\r
                                <p class="name" [matTooltip]="patient?.name && patient?.name">{{ patient?.name?patient?.name:'Patient name' }}</p>\r
                                <p class="id-gender-age d-flex align-items-center"><span class="id">ID: {{ patient?.patient_id?patient?.patient_id:'--'}}</span>|<span class="gender">{{ (patient?.gender?patient?.gender:'--') | titlecase}}</span> ,\r
                                    <span class="age">{{ patient?.age?patient?.age + 'years':'--' }}</span>\r
                                </p>\r
                            </div>\r
                        </div>\r
                        <div class="moreOption" id="menuOptions" [matMenuTriggerFor]="showDetailMenu">\r
                            <button class="btn">\r
                                <img src="assets/icons/sidebar/more.svg" alt="more">\r
                            </button>\r
                            <mat-menu #showDetailMenu="matMenu" yPosition="below" xPosition="after"\r
                                class="showMoreMenu">\r
                                @if(patient?.last_consultation_id){\r
                                <button mat-menu-item (click)="showConsulatation(patient)" id="consultationhistroy"\r
                                    class="consultationhistroy">\r
                                    <span>Show Consultation History</span>\r
                                </button>\r
                                }\r
                                <button mat-menu-item (click)="editPatientDetails(i, patient)" id="editPatientDetails"\r
                                    class="editPatientDetails">\r
                                    <span>Edit Patient Details</span>\r
                                </button>\r
                                @if(patient?.last_consultation_id){\r
                                    <button type="button" (click)="startNewSession(patient)" mat-menu-item id="newRecording"\r
                                        class="newRecording">Start New\r
                                        Recording</button>\r
                                }\r
                                <!-- @if(patient?.is_today){\r
                                }@else if(!patient?.is_today){\r
                                } -->\r
                                <button type="button" (click)="startNewConsulation(patient,i)"\r
                                    class="new-consultationBtn btn" mat-menu-item id="newConsultation">Start New\r
                                    Consultation</button>\r
                                <button mat-menu-item (click)="removePatient(patient)" id="removePatient"\r
                                    class="removePatient">\r
                                    <span>Remove</span>\r
                                </button>\r
                            </mat-menu>\r
                        </div>\r
                    </div>\r
                    <div class="blood-height-weight">\r
                        <div class="blood">\r
                            <div class="title">Blood</div>\r
                            <div class="value">{{ patient?.blood?patient?.blood:'--' }}</div>\r
                        </div>\r
                        <div class="height">\r
                            <div class="title">Height</div>\r
                            <div class="value">{{ patient?.height?patient?.height + 'cm':'-- ' }}</div>\r
                        </div>\r
                        <div class="weight">\r
                            <div class="title">Weight</div>\r
                            <div class="value">{{ patient?.weight?patient?.weight + 'Kg':'-- ' }}</div>\r
                        </div>\r
                    </div>\r
                    <div class="visit-type">\r
                        <div class="visit">\r
                            <div class="title">Last Visit:</div>\r
                            <div class="value">\r
                                {{patient?.lastvisit ? (patient?.lastvisit | date:'dd/MM/yyyy'):'---' }}\r
                            </div>\r
                        </div>\r
                        <div class="type">\r
                            <div class="title">Patient Type:</div>\r
                            <div class="value">{{ patient?.patient_type !== 'Not Defined'? patient?.patient_type : '---'\r
                                }}</div>\r
                        </div>\r
                    </div>\r
                    <!-- <div class="start-new-consultation">\r
                        @if(patient?.is_today){\r
                        <button type="button" (click)="startNewSession(patient)">Start New Session</button>\r
                        }@else if(!patient?.is_today){\r
                        <button type="button" (click)="startNewConsulation(patient,i)" class="new-consultationBtn">Start New Consultation</button>\r
                        }\r
                    </div> -->\r
                </div>\r
            }\r
            }@else{\r
            <!-- <div class="no-record-found">\r
                    <h1>Oops!</h1>\r
                    <p>No record found. Please search for something else.</p>\r
                </div> -->\r
            }\r
    </div>\r
\r
    <div class="search-term">\r
        @if(!isShowForm){\r
        <div class="input-field">\r
            <img (click)="searchPatient()" src="../../../assets/icons/dr-home/patient-session/go-active.svg" alt="go"\r
                class="go">\r
            <img src="../../../assets/icons/dr-home/patient-session/artificial-intelligence.svg" alt="ai" class="ai">\r
            <form [formGroup]="searchForm">\r
                <input type="search" formControlName="search" class="body"\r
                    placeholder="Search for a Patient">\r
            </form>\r
        </div>\r
        }@else {\r
        <ng-container>\r
            <div class="consultationFormWrapper">\r
                <!-- <form [formGroup]="consultationForm">\r
                    <div class="form-group">\r
                        <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
                            <mat-label>Patient Type</mat-label>\r
                            <mat-select placeholder="e.g In-patient *" class="selectSymptomes"\r
                                formControlName="patient_type">\r
                                <mat-option [value]="1">In-Patient</mat-option>\r
                                <mat-option [value]="2">Out-Patient</mat-option>\r
                            </mat-select>\r
                        </mat-form-field>\r
                    </div>\r
                    <div class="form-group">\r
                        <app-search-dropdown [formgroup]="consultationForm"\r
                            [formcontrolname]="'symptoms'"></app-search-dropdown>\r
                    </div>\r
                </form> -->\r
                <!-- <div class="ctaWrapper">\r
                    <button class="clearAll body btn">Clear All</button>\r
                    <button class="btn" (click)="submitConsultationPatient()">\r
                        <img\r
                            [src]="consultationForm.valid ? '../../../../assets/icons/dr-home/patient-session/go-active.svg':'../../../../assets/icons/dr-home/patient-session/go.svg'" />\r
                    </button>\r
                </div> -->\r
                <app-patient-form [formStatus]="formStatus" [processStatus]="processStatus"\r
                    [patientDetails]="patientPayload" (refereshPatientList)="refershList($event)"\r
                    [componentType]="componentType"></app-patient-form>\r
            </div>\r
        </ng-container>\r
        }\r
    </div>\r
</div>\r
\r
\r
\r
<!-- Delete confirmation popup -->\r
\r
<ng-template #deletePatientConfirmation>\r
    <div class="deleteConfirmationModal">\r
        <div class="modalHeader d-flex align-items-center justify-content-between">\r
            <h1 class="headline-medium">Remove Patient</h1>\r
            <button class="closeBtn btn" id="closeDelete" mat-dialog-close>\r
                <img src="assets/icons/close.svg" />\r
            </button>\r
        </div>\r
        <div class="modalBody">\r
            <img src="assets/icons/trash.svg" />\r
            <p class="body-medium">Are you sure you want to remove</p>\r
            <p class="body-medium"><span class="patientDetails" hidden>Patient_ID</span>&nbsp;&nbsp;<span\r
                    class="patientDetails">{{deletePatientName}}</span></p>\r
            <p class="body">On confirmation, we will remove all related patient consultations, generated outputs,\r
                reports\r
                and other details. Please note this action cannot be reversed.</p>\r
        </div>\r
        <div class="modalFooter">\r
            <div class="ctaWrapper d-flex align-items-center justify-content-end">\r
                <button class="cancelBtn" mat-dialog-close>\r
                    <p class="body-medium mb-0">Cancel</p>\r
                </button>\r
                <button class="deleteBtn" [mat-dialog-close]="true">\r
                    <p class="body-medium mb-0">Delete</p>\r
                </button>\r
            </div>\r
        </div>\r
    </div>\r
</ng-template>\r
\r
\r
<ng-template #editPatientConfirmation>\r
    <app-patient-form [formStatus]="formStatus" [processStatus]="processStatus" [patientDetails]="patientPayload"\r
        (refereshPatientList)="refershList($event)" [componentType]="componentType"\r
        (emitPatientDetails)="updateDetails($event)"></app-patient-form>\r
</ng-template>`;var M=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.home-patient-listing .patient-listing{display:flex;flex-wrap:wrap;gap:18px;height:80vh;overflow-y:auto;overflow-x:hidden;align-content:flex-start}.home-patient-listing .patient-listing .list-item{background-color:#fcfcfd;border:1px solid #EAE7EE;border-radius:12px;padding:19px 24px;width:100%;transition:all ease .5s;position:relative;flex:0 0 422px;min-width:422px;max-width:422px}.home-patient-listing .patient-listing .list-item:hover{box-shadow:0 4px 25px #00000040;border-color:#9973f0}.home-patient-listing .patient-listing .list-item .header{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%}.home-patient-listing .patient-listing .list-item .header .profile{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:0 0 100%;overflow:hidden}.home-patient-listing .patient-listing .list-item .header .profile .detail{overflow:hidden;width:100%}.home-patient-listing .patient-listing .list-item .header .profile .detail .name{font-size:1.8rem;font-weight:500;line-height:27px;margin:0;color:#000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:calc(100% - 60px)}.home-patient-listing .patient-listing .list-item .header .profile .detail .id-gender-age{font-size:1.2rem;font-weight:400;line-height:18px;letter-spacing:.5px;text-align:left;color:#554864}.home-patient-listing .patient-listing .list-item .header .moreOption{position:absolute;top:19px;right:24px;z-index:999;background-color:#faf9fb;border-radius:8px}.home-patient-listing .patient-listing .list-item .blood-height-weight{display:flex;gap:8px;margin-top:4px}.home-patient-listing .patient-listing .list-item .blood-height-weight .blood,.home-patient-listing .patient-listing .list-item .blood-height-weight .weight,.home-patient-listing .patient-listing .list-item .blood-height-weight .height{width:116.67px;height:61px;border-radius:12px;padding:6px 10px;background-color:#f7f4fe}.home-patient-listing .patient-listing .list-item .blood-height-weight .blood .title,.home-patient-listing .patient-listing .list-item .blood-height-weight .weight .title,.home-patient-listing .patient-listing .list-item .blood-height-weight .height .title{font-size:1.2rem;font-weight:500;line-height:18px;letter-spacing:.5px;color:#554864;text-align:left}.home-patient-listing .patient-listing .list-item .blood-height-weight .blood .value,.home-patient-listing .patient-listing .list-item .blood-height-weight .weight .value,.home-patient-listing .patient-listing .list-item .blood-height-weight .height .value{font-size:1.8rem;font-weight:500;line-height:27px;text-align:left;color:#000}.home-patient-listing .patient-listing .list-item .visit-type{display:flex;margin:12px 0;gap:20px}.home-patient-listing .patient-listing .list-item .visit-type .visit,.home-patient-listing .patient-listing .list-item .visit-type .type{font-size:1.2rem;font-weight:500;line-height:18px;letter-spacing:.5px;text-align:left}.home-patient-listing .patient-listing .list-item .visit-type .visit .title,.home-patient-listing .patient-listing .list-item .visit-type .type .title{color:#554864}.home-patient-listing .patient-listing .list-item .visit-type .visit .value,.home-patient-listing .patient-listing .list-item .visit-type .type .value{color:#a5666c}.home-patient-listing .patient-listing .list-item .start-new-consultation button{font-size:1.2rem;font-weight:500;line-height:18px;letter-spacing:.5px;text-align:left;color:#592de8;background-color:transparent;border:none}.home-patient-listing .patient-listing .no-record-found{width:100%;height:100%;display:flex;align-items:center;justify-content:center;flex-direction:column}.home-patient-listing .search-term{position:fixed;width:850px;left:50%;transform:translate(-50%);bottom:24px;z-index:99}.home-patient-listing .search-term .input-field{width:100%;position:relative}.home-patient-listing .search-term .input-field .go{position:absolute;top:0;right:0;padding:4px;cursor:pointer}.home-patient-listing .search-term .input-field .ai{position:absolute;top:14px;left:14px}.home-patient-listing .search-term .input-field input{height:40px;padding:24px 24px 24px 40px;border:2px solid #827198;border-radius:8px;width:100%;outline:none}.home-patient-listing .search-term .consultationFormWrapper{border:2px solid #827198;border-radius:8px;padding:8px;background-color:#fff}.home-patient-listing .search-term .consultationFormWrapper form{background-color:#fcfcfd;padding:12px}.home-patient-listing .search-term .consultationFormWrapper .ctaWrapper{display:flex;align-items:center;gap:10px;justify-content:flex-end}.home-patient-listing .search-term .consultationFormWrapper .ctaWrapper .clearAll{color:#4121b3;padding:10px 24px}.profile-circule,.home-patient-listing .patient-listing .list-item .header .profile .pic{flex:0 0 50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.8rem;font-weight:500;line-height:27px;text-align:center;color:#fff}.selected{box-shadow:0 4px 25px #00000040;border-color:#9973f0!important;background:#fff!important}.deleteConfirmationModal .modalHeader{padding:10px 12px;border-bottom:1px solid #E3DFE7}.deleteConfirmationModal .modalBody{text-align:center;padding:24px}.deleteConfirmationModal .modalBody .patientDetails{color:#4121b3}.deleteConfirmationModal .modalFooter{padding:12px}.deleteConfirmationModal .modalFooter .ctaWrapper{gap:8px}.deleteConfirmationModal .modalFooter .ctaWrapper .cancelBtn,.deleteConfirmationModal .modalFooter .ctaWrapper .deleteBtn{border:none;padding:8px 20px;border-radius:8px}.deleteConfirmationModal .modalFooter .ctaWrapper .cancelBtn{color:#4121b3;background-color:transparent}.deleteConfirmationModal .modalFooter .ctaWrapper .deleteBtn{background-color:#4121b3;color:#fff}
`;var E=class{constructor(t,e,i,o,a){this.router=t,this.conversationService=e,this.encryptionService=i,this.toasterService=o,this.patientService=a,this.patientListData=[],this.backupPatientData=[],this.isShowForm=!1,this.destroy$=new g,this.componentType="Form",this.colorSet=["#D7A6E3","#A494F2","#592DE8","#FAE18C","#B8858A"],this.patientGradients=[],this.chnageDetc=r(b),this.modalService=r(S),this.patientFormService=r(I)}onClick(t){let e=t.target;e.closest(".new-consultationBtn")||e.closest(".consultationFormWrapper")||e.closest(".cdk-overlay-container")||e.closest(".consultationFormWrapper")||(this.isShowForm=!1,this.selectedIndex=null)}ngOnInit(){this.newConsultationForm(),this.conversationService.isTranslate.set(!0),this.searchForm=new c({search:new l("")}),this.getPatientList(""),this.conversationService.startNewSession$.update(t=>t="0"),this.searchForm.get("search")?.valueChanges.pipe(f(500)).subscribe({next:t=>{t||this.getPatientList(t)}})}randomGradient(){let t=this.getRandomColor(),e=this.getRandomColor();return`linear-gradient(45deg, ${t}, ${e})`}getRandomColor(){let t=Math.floor(Math.random()*this.colorSet.length);return this.colorSet[t]}newConsultationForm(){this.consultationForm=new c({patient_type:new l("",[d.required]),symptoms:new l("",[d.required])})}showConsulatation(t){this.conversationService.conversationType.update(i=>i=n.Start_New_Conversation),this.modalService.open(L,{width:"80vw",height:"80vh",disableClose:!0,data:{modalType:"dr-home",id:t?.id,last_consultation_id:t?.last_consultation_id}}).afterClosed().pipe(s(this.destroy$)).subscribe(i=>{let o=t?.uuid?t?.uuid:this.encryptionService.getDecryptedData("patientId");i&&this.router.navigateByUrl(`/doctor/home/${o}`)})}startNewSession(t){let e=t?.uuid?t?.uuid:this.encryptionService.getDecryptedData("patientId");if(t?.is_transcript_generated){this.conversationService.startNewSession$.update(o=>o="1");let i=this.encryptionService.encrypt(n.Follow_Up_Conversation);localStorage.setItem("session_type",i)}else{this.conversationService.startNewSession$.update(o=>o="0");let i=this.encryptionService.encrypt(n.Start_New_Conversation);localStorage.setItem("session_type",i)}this.router.navigate([`/doctor/new-session/${e}`])}startNewConsulation(t,e){this.selectedIndex=e;let i=this.encryptionService.encrypt(n.Start_New_Conversation);localStorage.setItem("session_type",i),this.handleConsultationOrSession(1,t)}handleConsultationOrSession(t,e){this.consultationPayload={patient_id:e?.patient_id,uuid:e?.uuid,name:e?.name,gender:e?.gender,age:e?.age,location:"",doctor_id:+localStorage.getItem("doctorId"),time_slot:"",height:e?.height,weight:e?.weight,symptoms:"",patient_type:"",blood:e?.bloodGroup,avatar:null,current_medication:null,policy_enrolled:!1,assign_to:null,session_type:t,disableValidation:0},this.conversationService.startConsultation(this.consultationPayload).subscribe({next:i=>{if(i&&i?.status===200){localStorage.removeItem("last_consultation_id");let o=this.encryptionService.encrypt(i.data?.consultation_model_id);localStorage.setItem("last_consultation_id",o);let a=e?.uuid?e?.uuid:this.encryptionService.getDecryptedData("patientId"),$=this.encryptionService.encrypt(t===1?n.Start_New_Conversation:n.Follow_Up_Conversation);localStorage.setItem("session_type",$),this.conversationService.selectedLangugae.set("en"),t===1?this.router.navigate([`/doctor/new-consultation/${a}`]):this.router.navigate([`/doctor/home/${a}`])}},error:i=>{this.toasterService.showToaster({title:"Error",message:i?.error?.message},"error-light")},complete:()=>{}})}hasAnyValue(){return Object.values(this.consultationForm.controls).some(t=>t.value)}clearAll(){this.consultationForm.reset()}getPatientList(t){let e={search_key:t};this.conversationService.getAllPatient(e).pipe(s(this.destroy$)).subscribe({next:i=>{i?.data&&(this.patientListData=i.data,this.patientListData.forEach(()=>this.patientGradients.push(this.randomGradient())),this.backupPatientData=this.patientListData,this.consultationId=i?.data?.last_consultation_id,this.patientListData.length||(this.router.navigate(["/doctor/new-conversation"]),this.toasterService.showToaster({title:"Error",message:"You do not have any patient yet!"},"error-light")),this.chnageDetc.detectChanges())},error:i=>{this.patientListData=i?.error?.data,this.patientListData.length||(this.router.navigate(["/doctor/new-conversation"]),this.patientListData=this.backupPatientData,this.toasterService.showToaster({title:"Error",message:"You do not have any patient yet!"},"error-light"))}})}searchPatient(){let t=this.searchForm.get("search")?.value?.trim();t?this.getPatientList(t):this.getPatientList("")}submitConsultationPatient(){if(this.consultationForm.valid&&this.consultationForm){let t=h(m({},this.consultationPayload),{symptoms:(this.consultationForm.get("symptoms")?.value).join(""),patient_type:this.consultationForm.get("patient_type")?.value});this.conversationService.addPatient(t).pipe(s(this.destroy$)).subscribe({next:e=>{if(e&&e?.status===200){localStorage.removeItem("last_consultation_id");let i=this.encryptionService.encrypt(e.data?.consultation_model_id);localStorage.setItem("last_consultation_id",i);let o=this.consultationPayload?.patient_id?this.consultationPayload?.patient_id:this.encryptionService.getDecryptedData("patientId"),a=this.encryptionService.encrypt(n.Start_New_Conversation);localStorage.setItem("session_type",a),this.conversationService.selectedLangugae.set("en"),this.router.navigate([`/doctor/home/${o}`])}},error:e=>{this.toasterService.showToaster({title:"Error",message:e?.error?.message},"error-light")},complete:()=>{this.consultationForm.reset()}})}}refershList(t){t&&(this.getPatientList(""),this.isShowForm=!1,this.selectedIndex=null)}removePatient(t){t&&(this.deletePatientName=t?.name,this.modalService.open(this.deletePatientConfirmation,{panelClass:"deleteConfirmation",width:"440px"}).afterClosed().subscribe({next:e=>{if(e){let i={uuid:t?.uuid};this.patientService.removePatient(i).subscribe({next:o=>{o&&this.refershList(!0)}})}}}))}editPatientDetails(t,e){this.componentType="ModalForm",this.patientPayload=e,this.dialogRef=this.modalService.open(this.editPatientConfirmation,{panelClass:"editPatient",width:"720px",disableClose:!0})}updateDetails(t){t&&this.patientFormService.updateExistingPatient(t).subscribe({next:e=>{e&&e?.status===200&&(this.toasterService.showToaster({title:"Success",message:"Patient Details Updated"},"success-light"),this.refershList(!0),this.dialogRef.close())}})}ngOnDestroy(){this.destroy$.next(),this.destroy$.complete()}static{this.ctorParameters=()=>[{type:w},{type:C},{type:x},{type:P},{type:D}]}static{this.propDecorators={deletePatientConfirmation:[{type:p,args:["deletePatientConfirmation",{static:!0}]}],editPatientConfirmation:[{type:p,args:["editPatientConfirmation",{static:!0}]}]}}};E=u([y({selector:"dr-home",standalone:!0,imports:[_,F,k],template:N,changeDetection:v.OnPush,styles:[M]})],E);export{E as DrHomeComponent};
