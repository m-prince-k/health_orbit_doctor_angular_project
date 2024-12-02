import{a as S}from"./chunk-TOLZ7LVK.js";import{a as N,b as R}from"./chunk-APQCT6C4.js";import{a as P}from"./chunk-4H3NRNTM.js";import{a as T,b as _}from"./chunk-HUYSEPN2.js";import"./chunk-VFNXWVHD.js";import{A as x,b as D,c as r,r as y,z as w}from"./chunk-4VTRN7CA.js";import"./chunk-5NLL5WLP.js";import{h as v}from"./chunk-LNJG4CY6.js";import"./chunk-7IWRDXS4.js";import{Rb as b,ha as o,jb as f,l as h,vb as C,za as g}from"./chunk-OPMJ6RVE.js";import{a as p,b as u}from"./chunk-WWX6BADO.js";var I=`<div class="patientDetailsWrapper p-3">
  <div class="container-fluid">
    <h2>Patient Details</h2>

    @if(dataSource.length){
    <div class="tableWrapper">
      <table mat-table [dataSource]="dataSource">

        <!-- Position Column -->
        <!-- <ng-container matColumnDef="Sr no">
          <th mat-header-cell *matHeaderCellDef> Sr no </th>
          <td mat-cell *matCellDef="let element; let i = index"> {{i+1}} </td>
        </ng-container> -->

        <!-- Name Column -->
        <ng-container matColumnDef="Patient Name">
          <th mat-header-cell *matHeaderCellDef> Patient Name </th>
          <td mat-cell *matCellDef="let element"> {{element.patient_name}} </td>
        </ng-container>

        <!-- Weight Column -->
        <ng-container matColumnDef="Patient Id">
          <th mat-header-cell *matHeaderCellDef> Patient Id </th>
          <td mat-cell *matCellDef="let element"> {{element.patient_id}} </td>
        </ng-container>

        <!-- Symbol Column -->


        <ng-container matColumnDef="Patient Type">
          <th mat-header-cell *matHeaderCellDef> Patient Type </th>
          <td mat-cell *matCellDef="let element">
            {{element.type_id === 1 ? 'IPD': element.type_id ? 'OPD' : 'none'}}
          </td>
        </ng-container>

        <ng-container matColumnDef="Prompt Type">
          <th mat-header-cell *matHeaderCellDef> Prompt </th>
          <td mat-cell *matCellDef="let element">
           {{element.prompt}}
          </td>
        </ng-container>

        <!-- <ng-container matColumnDef="Audio">
          <th mat-header-cell *matHeaderCellDef> Audio </th>
          <td mat-cell *matCellDef="let element">
            <audio controls>
              <source [src]="element.file_url" type="audio/mp3">
            </audio>
          </td>
        </ng-container> -->

        <ng-container matColumnDef="Created Date">
          <th mat-header-cell *matHeaderCellDef>Created Date</th>
          <td mat-cell *matCellDef="let element">
            {{element.created_at | date : 'd-MMMM-y'}}
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="tableColumn"></tr>
        <tr mat-row *matRowDef="let row; columns: tableColumn;" [id]="row.id"></tr>
      </table>
    </div>

    @if(citations && citations.length){

    <mat-label class="control-label my-3">Citation</mat-label>
    <div class="citationView">
      <ul>
        @for (item of citations; track $index) {
        <li>
          <p>{{item.start}}</p>
          <p>{{item.text}}</p>
        </li>
        }
      </ul>
    </div>
    }
    <div class="otherDetailsWrapper mt-4">
      @if(progressStatus === "0"){
        <button class="btn submit-btn1 d-flex align-items-center" (click)="generateTranscript()"> 
          <mat-icon class="me-3">settings</mat-icon>
          Generate Transcript</button>
      }
      <form [formGroup]="patientDetailsForm">
        <div class="row my-2">
          <div class="col-8"></div>
          <div class="col-4">
            <mat-label class="control-label">Translate</mat-label>
            <mat-form-field appearance="outline" class="form-field">
                <mat-select placeholder="Select your Language"
                    (valueChange)="translate(uploaded_data,$event)">
                    @if(translateLangugae && translateLangugae.length){
                    @for (item of translateLangugae; track $index) {
                    <mat-option [value]="item.code">{{item.name}}</mat-option>
                    }
                    }
                </mat-select>
            </mat-form-field>
          </div>
        </div>
          
        <div class="row">
          <div class="col-12">
            <mat-label class="control-label">Transcript</mat-label>
            <!-- <mat-form-field appearance="outline" class="form-field">
              <textarea matInput formControlName="transcript" [readonly]="true" rows="10"></textarea>
            </mat-form-field> -->
            <ng-container *ngFor="let uploades of uploaded_data.slice().reverse(); trackBy: trackByFn">
              <transcript-thred [optimizedTranscriptValue]="uploades?.translatedOptimizedTranscript || uploades?.optimized_transcript" [transcriptValue]="uploades?.translatedTranscript || uploades?.transcript"
                [isContentEditable]="isContentEditable" [isLoading]="uploades?.loader" (copyToClipBoard)="copyToClipBoard($event, uploades?.index)"
                (showCitations)="showCitations(uploades?.translatedCitation || uploades?.citation)" [citation]="uploades?.citation"
                [transcriptData]="uploades"></transcript-thred>
            </ng-container>
          </div>
          <div class="col-12 my-3">
            <mat-label class="control-label">Optimized Transcript</mat-label>
            <mat-form-field appearance="outline" class="form-field">
              <textarea matInput formControlName="optimizedTranscript" [readonly]="true" rows="10"></textarea>
            </mat-form-field>
          </div>
          <!-- <div class="col-6">
            <mat-label class="control-label">Optimized Transcript</mat-label>
            <mat-form-field appearance="outline" class="form-field">
              <textarea matInput formControlName="optimizedTranscript" [readonly]="true" rows="10"></textarea>
            </mat-form-field>
          </div> -->
        </div>
        <!-- <div class="row my-3">
          <div class="col-12 col-sm-12 col-md-6 col-lg-6">
            <mat-label class="control-label">Selected Transcript:</mat-label>
            <span>&nbsp;{{dataSource[0]?.transcript_type}}</span>
          </div>

          <div class="col-12 col-sm-12 col-md-6 col-lg-6">
            <mat-label class="control-label">Selected Template:</mat-label>
            <span>&nbsp;{{dataSource[0]?.prompt}}</span>
          </div>
        </div> -->

        

        <div class="row my-3">
          <div class="col-12">
            <div class="d-flex align-items-center justify-content-between my-3">
            <mat-label class="control-label">Summary</mat-label>
            @if(progressStatus === "1" || progressStatus === "2"){
              <button class="btn submit-btn1 d-flex align-items-center" (click)="generateTranscript()"> 
                <mat-icon class="me-3">settings</mat-icon>
                Generate Summary</button>
            }
            </div>
            <mat-form-field appearance="outline" class="form-field">
              <textarea matInput formControlName="summary" [readonly]="true" rows="10"></textarea>
            </mat-form-field>
          </div>
        </div>

        <div class="codesWrapper my-3 py-3">
          @if(progressStatus === "3"){
            <button class="btn submit-btn1 d-flex align-items-center mb-3" (click)="generateCode()"> 
              <mat-icon class="me-3">settings</mat-icon>
              Generate Code</button>
          }
          @if(CPTCodes && CPTCodes.length){
            <div class="tableWrapper p-3 mb-3">
            <div class="d-flex align-items-center justify-content-between mb-2">
              <h5>CPT Codes</h5>
              <button class="btn submit-btn1 d-flex align-items-center my-2"
              (click)="addNewCodes('cpt')"><mat-icon>add</mat-icon> Add CPT Codes</button>
          </div>
            <table mat-table [dataSource]="CPTCodes" class="cptCodeTable">

              <!-- Position Column -->
              <ng-container matColumnDef="Sr no">
                <th mat-header-cell *matHeaderCellDef> Sr no </th>
                <td mat-cell *matCellDef="let element; let i = index"> {{i+1}} </td>
              </ng-container>

              <!-- Name Column -->
              <ng-container matColumnDef="Code">
                <th mat-header-cell *matHeaderCellDef> Code </th>
                <td mat-cell *matCellDef="let element"> {{element.code}} </td>
              </ng-container>

              <!-- Weight Column -->
              <ng-container matColumnDef="Description">
                <th mat-header-cell *matHeaderCellDef> Citation </th>
                <td mat-cell *matCellDef="let element"> {{element.description}} </td>
              </ng-container>

              <ng-container matColumnDef="Action">
                <th mat-header-cell *matHeaderCellDef>Action</th>
                <td mat-cell *matCellDef="let element">
                  <mat-radio-group aria-label="Select an option" color="primary"
                    (change)="sendCodeReview(element.id,$event)" [value]="element.status">
                    <mat-radio-button value="0">Ok</mat-radio-button>
                    <mat-radio-button value="1">Not Ok</mat-radio-button>
                    <mat-radio-button value="2">Not Sure</mat-radio-button>
                  </mat-radio-group>
                </td>
              </ng-container>

              <ng-container matColumnDef="Review">
                <th mat-header-cell *matHeaderCellDef>Review</th>
                <td mat-cell *matCellDef="let element">
                  <textarea class="form-field" (keydown.enter)="sendCodeReviewType(element.id, $event)"
                    [value]="element.reviewer ? element.reviewer :null "></textarea>
                </td>
              </ng-container>

              <ng-container>
                <tr class="mat-row text-center" *matNoDataRow style="height: 60px;">
                  <td class="mat-cell" [attr.colspan]="codeTableColumn.length"> No Data Available.</td>
                </tr>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="codeTableColumn"></tr>
              <tr mat-row *matRowDef="let row; columns: codeTableColumn;" [id]="row.id"></tr>
            </table>
          </div>
          }

          @if (ICDCodes && ICDCodes.length) {
          <div class="tableWrapper p-3">
            <div class="d-flex align-items-center justify-content-between mb-2">
              <h5>ICD Codes</h5>
              <button class="btn submit-btn1 d-flex align-items-center my-2"
              (click)="addNewCodes('icd')"><mat-icon>add</mat-icon> Add ICD Codes</button>
          </div>
            <table mat-table [dataSource]="ICDCodes" class="icdCodeTable">

              <!-- Position Column -->
              <ng-container matColumnDef="Sr no">
                <th mat-header-cell *matHeaderCellDef> Sr no </th>
                <td mat-cell *matCellDef="let element; let i = index"> {{i+1}} </td>
              </ng-container>

              <!-- Name Column -->
              <ng-container matColumnDef="Code">
                <th mat-header-cell *matHeaderCellDef> Code </th>
                <td mat-cell *matCellDef="let element"> {{element.code}} </td>
              </ng-container>

              <!-- Weight Column -->
              <ng-container matColumnDef="Description">
                <th mat-header-cell *matHeaderCellDef> Citation </th>
                <td mat-cell *matCellDef="let element"> {{element.description}} </td>
              </ng-container>

              <ng-container matColumnDef="Action">
                <th mat-header-cell *matHeaderCellDef>Action</th>
                <td mat-cell *matCellDef="let element">
                  <mat-radio-group aria-label="Select an option" color="primary"
                    (change)="sendCodeReview(element.id,$event)" [value]="element.status ? element.status : null">
                    <mat-radio-button value="0">Ok</mat-radio-button>
                    <mat-radio-button value="1">Not Ok</mat-radio-button>
                    <mat-radio-button value="2">Not Sure</mat-radio-button>
                  </mat-radio-group>
                </td>
              </ng-container>

              <ng-container matColumnDef="Review">
                <th mat-header-cell *matHeaderCellDef>Review</th>
                <td mat-cell *matCellDef="let element">
                  <textarea class="form-field" (keydown.enter)="sendCodeReviewType(element.id, $event)"
                    [value]="element.reviewer ? element.reviewer :null "></textarea>
                </td>
              </ng-container>

              <ng-container>
                <tr class="mat-row text-center" *matNoDataRow style="height: 60px;">
                  <td class="mat-cell" [attr.colspan]="codeTableColumn.length"> No Data Available.</td>
                </tr>
              </ng-container>
              <tr mat-header-row *matHeaderRowDef="codeTableColumn"></tr>
              <tr mat-row *matRowDef="let row; columns: codeTableColumn;" [id]="row.id"></tr>
            </table>
          </div>
          }

        </div>
      </form>
    </div>
    }@else {
    <p class="text-center">No Data Available</p>
    }

  </div>
</div>

<ng-template #citationsModal>
  <h2 mat-dialog-title>Citations</h2>
  <mat-dialog-content>
    @if(citation.length){
    <ul>
      @for (item of citation; track $index) {
      <li>
        <p>{{item.start}}</p>
        <p>{{item.text}}</p>
      </li>
      }
    </ul>
    }

  </mat-dialog-content>
  <mat-dialog-actions align="end">
    <button mat-button mat-dialog-close color="primary">Close</button>
  </mat-dialog-actions>
</ng-template>`;var k=`.patientDetailsWrapper{max-width:1800px;margin:0 auto}.patientDetailsWrapper .form-field{width:100%}.patientDetailsWrapper .control-label{font-size:16px;font-weight:500;margin-bottom:8px;display:inline-block}.patientDetailsWrapper .citationView{height:350px;overflow-y:auto;border:1px solid #ddd;padding:12px}
`;var H=class{constructor(){this.patientService=o(P),this.activatedRoute=o(v),this.translationService=o(T),this.commonService=o(_),this.modalService=o(y),this.changeDetector=o(b),this.ngZone=o(g),this.tableColumn=["Patient Name","Patient Id","Patient Type","Prompt Type","Created Date"],this.codeTableColumn=["Sr no","Code","Description","Action","Review"],this.dataSource=[],this.uploaded_data=[],this.isContentEditable=!1,this.toasterService=o(x),this.payload={target:"",q:[""]}}ngOnInit(){this.fetchSupportedLangugae(),this.patientId=this.activatedRoute.snapshot.paramMap.get("id"),this.patientId&&(this.getPatientData(this.patientId),this.patientDetailsForm=new D({transcript:new r(""),optimizedTranscript:new r(""),summary:new r(""),chooseTranscript:new r("")}))}fetchSupportedLangugae(){this.translationService.getSupportedLangugae().subscribe({next:t=>{t&&(this.translateLangugae=t?.data)}})}translate(t,e){if(!t||t.length===0)return;this.targetLanguage=e,this.payload.target=this.targetLanguage;let i=this.commonService.translateLanguage(t,e,this.summaryBackup);Promise.all(i).then(l=>{this.uploaded_data=l,this.patientDetailsForm.get("summary")?.setValue(this.uploaded_data.map(a=>a?.transaltedSummary)[0])}).catch(l=>{console.error("Error in processing translations:",l)})}getPatientData(t,e){this.ngZone.runOutsideAngular(()=>{let i=localStorage.getItem("role"),l;i===S.ROLE_D?l={}:l={created_by_id:localStorage.getItem("doctorId")||""},this.patientService.retrievePatientHistory(l,t).pipe().subscribe({next:a=>{if(a){let d=a;d.status===200&&this.ngZone.run(()=>{this.dataSource=[d.data],this.progressStatus=a?.data?.progress_status,this.patientDetailsForm.get("transcript")?.setValue(a?.data?.transcript||"No Data Available"),this.summaryBackup=a?.data?.summary,this.patientDetailsForm.get("summary")?.setValue(a?.data?.summary||"No Data Available"),this.ICDCodes=a?.data?.mcd_code.filter(n=>n?.type==="icd"),this.CPTCodes=a?.data?.mcd_code.filter(n=>n?.type==="cpt"),this.citations=JSON.parse(a?.data?.citation),this.uploaded_data=a?.data?.uploaded_data?.map((n,m)=>u(p({},n),{citation:JSON.parse(n?.citation),loader:!1,optimized_transcript:JSON.parse(n?.optimized_transcript)?.optimizedTranscription||JSON.parse(n?.optimized_transcript)?.OptimizedTranscription,index:m+1}))})}}})})}sendCodeReview(t,e){let i=e.value;if(i&&t){let l={id:t,data:i,type:""};this.patientService.reviewPatient(l).pipe().subscribe({next:a=>{a&&a?.status===200&&this.getPatientData(this.patientId)}})}}sendCodeReviewType(t,e){let i=e.target.value;if(i&&t){let l={id:t,data:i,type:"review"};this.patientService.reviewPatient(l).pipe().subscribe({next:a=>{a&&a?.status===200&&this.getPatientData(this.patientId)}})}}generateTranscript(){let t={patient_id:this.dataSource[0].id,prompt_id:this.dataSource[0].prompt_id,transcript:this.dataSource[0].transcript,is_edited:!1};this.patientService.generateSummary(t).pipe().subscribe({next:e=>{e&&this.getPatientData(this.patientId)}})}generateCode(){let t={patient_id:this.dataSource[0].id};this.patientService.generateCode(t).pipe().subscribe({next:e=>{e&&this.getPatientData(this.patientId)}})}addNewCodes(t){this.modalService.open(N,{maxWidth:"700px",data:{patentModel_id:this.patientId,patientId:this.dataSource[0].patient_id,codeType:t}}).afterClosed().subscribe(i=>{i&&this.getPatientData(this.patientId)})}trackByFn(t,e){return e.key}copyToClipBoard(t,e){let i;t==="transcript"?i=document.querySelector(`#trnascriptBox-${e}`).textContent:i=this.patientDetailsForm.get(t)?.value,i?navigator.clipboard.writeText(i).then(()=>{this.toasterService.showToaster({title:"Success",message:"Copied"},"success-light")}).catch(l=>{this.toasterService.showToaster({title:"Error",message:"Failed to copy"},"error-light")}):this.toasterService.showToaster({title:"Error",message:"No Value to copy"},"error-light")}showCitations(t){this.citation=t,this.modalService.open(this.citationsModal,{width:"600px"})}highlightTrancErr(t,e){if(e===null||e==="null")return t;try{e=JSON.parse(e)||null}catch{return t}if(!e?.optimizedTranscription)return t;let l;try{l=e["JSONText:"]||e?.JSONText}catch{return t}function a(n,m){let c=n;return m.forEach(s=>{let O=new RegExp(`\\b${s.error}\\b`,"g");c=c.replace(O,`<span class="error-highlight">
          ${s.error}
          <div class='hover-box'>
            <span class="error">${s.error}</span><span class="correction">${s.correction}</span></span></span>
          </div>
          </span>`)}),c}return a(t,[...l.factual,...l.grammatical,...l.medTerm])}static{this.propDecorators={citationsModal:[{type:f,args:["citationsModal",{static:!0}]}]}}};H=h([C({selector:"app-patient-details",standalone:!0,imports:[w,R],template:I,styles:[k]})],H);export{H as PatientDetailsComponent};
