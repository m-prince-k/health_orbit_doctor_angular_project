import{a as $}from"./chunk-RFHZHHDT.js";import{d as E,f as _}from"./chunk-KHRIAJVZ.js";import{a as P,b as A}from"./chunk-APQCT6C4.js";import{a as R}from"./chunk-4H3NRNTM.js";import{a as N,b as k}from"./chunk-HUYSEPN2.js";import"./chunk-VFNXWVHD.js";import{A as I,a as m,b as T,c as s,r as w,z as F}from"./chunk-4VTRN7CA.js";import"./chunk-5NLL5WLP.js";import"./chunk-LNJG4CY6.js";import"./chunk-7IWRDXS4.js";import{$a as x,F as y,Rb as D,W as l,f as v,ha as n,jb as f,l as b,vb as S,za as C}from"./chunk-OPMJ6RVE.js";import{a as h,b as g}from"./chunk-WWX6BADO.js";var L=`<div class="patientsDetailsWrapper">\r
    <div class="container">\r
        <div class="patientForm">\r
            <form [formGroup]="patientDetailsForm">\r
                <div class="patientCard">\r
                    <div class="row">\r
                        <div class="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3 my-3">\r
                            <div class="form-group">\r
                                <mat-label class="control-label">Patient Name</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput placeholder="Enter patient name" formControlName="patientName" />\r
                                </mat-form-field>\r
                                @if(patientDetailsForm.get('patientName')?.hasError('required') &&\r
                                patientDetailsForm.get('patientName')?.touched){\r
                                <mat-error class="error-msg">Please enter patient name</mat-error>\r
                                }\r
                                @if(patientDetailsForm.get('patientName')?.hasError('numb') &&\r
                                patientDetailsForm.get('patientName')?.touched){\r
                                <mat-error class="error-msg">Numeric values not allowed.</mat-error>\r
                                }\r
                                @if(patientDetailsForm.get('patientName')?.hasError('speChar') &&\r
                                patientDetailsForm.get('patientName')?.touched){\r
                                <mat-error class="error-msg">Special characters not allowed.</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3 my-3">\r
                            <div class="form-group">\r
                                <mat-label class="control-label">Patient Id</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <input matInput placeholder="Enter Patient Id" formControlName="patientId"\r
                                        (input)="onPatientIdInput($event)" />\r
                                </mat-form-field>\r
                                @if(patientDetailsForm.get('patientId')?.hasError('required') &&\r
                                patientDetailsForm.get('patientId')?.touched){\r
                                <mat-error class="error-msg">Please enter patient ID</mat-error>\r
                                }\r
                                @if(patientDetailsForm.get('patientId')?.hasError('maxlength') &&\r
                                patientDetailsForm.get('patientId')?.touched){\r
                                <mat-error class="error-msg">Maximum 100 characters allowed!</mat-error>\r
                                }\r
                                @if(patientDetailsForm.get('patientId')?.hasError('speCharwithoutDash') &&\r
                                patientDetailsForm.get('patientId')?.touched){\r
                                <mat-error class="error-msg">Special characters not allowed</mat-error>\r
                                }\r
                                @if(patientDetailsForm.get('patientId')?.hasError('space') &&\r
                                patientDetailsForm.get('patientId')?.touched){\r
                                <mat-error class="error-msg">Space not allowed</mat-error>\r
                                }\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3  d-flex align-items-center my-3">\r
                            <div class="audioControl">\r
                                <p class="record-label ps-3">Patient Type</p>\r
                                <mat-radio-group aria-label="Select an option" color="primary"\r
                                    formControlName="patientType">\r
                                    <mat-radio-button value="1">In Patient</mat-radio-button>\r
                                    <mat-radio-button value="2">Out Patient</mat-radio-button>\r
                                </mat-radio-group>\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col-md-3 col-lg-3 col-xl-3  d-flex align-items-center my-3">\r
                            <div class="audioControl">\r
                                <p class="record-label ps-3">Audio File</p>\r
                                <mat-radio-group aria-label="Select an option" color="primary"\r
                                    (change)="enableOptions($event)" formControlName="audioOption">\r
                                    @for (item of fileOptions; track $index) {\r
                                    <mat-radio-button [value]="item.value">{{item.label}}</mat-radio-button>\r
                                    }\r
                                </mat-radio-group>\r
                            </div>\r
                        </div>\r
                    </div>\r
                    <div class="row">\r
                        <div class="col-12 col-sm-12 col md-3 col-lg-3">\r
                            <div class="outputLanguageSelector">\r
                                <mat-label class="control-label">Output Language</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <mat-select formControlName="language" placeholder="Select your Language">\r
                                        @if(translateLangugae && translateLangugae.length){\r
                                        @for (item of translateLangugae; track $index) {\r
                                        <mat-option [value]="item.code">{{item.name}}</mat-option>\r
                                        }\r
                                        }\r
                                    </mat-select>\r
                                </mat-form-field>\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col md-3 col-lg-3">\r
                            <div class="outputLanguageSelector">\r
                                <mat-label class="control-label">Session Type</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <mat-select formControlName="sessionType" placeholder="Select your session">\r
                                        @if(sessionType && sessionType.length){\r
                                        @for (item of sessionType; track $index) {\r
                                        <mat-option [value]="item.id">{{item.label}}</mat-option>\r
                                        }\r
                                        }\r
                                    </mat-select>\r
                                </mat-form-field>\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-sm-12 col md-3 col-lg-3">\r
                            <div class="outputLanguageSelector">\r
                                <mat-label class="control-label">Conversion Type</mat-label>\r
                                <mat-form-field appearance="outline" class="form-field">\r
                                    <mat-select formControlName="conversationType"\r
                                        placeholder="Select conversation type">\r
                                        @if(conversationType && conversationType.length){\r
                                        @for (item of conversationType; track $index) {\r
                                        <mat-option [value]="item.id">{{item.label}}</mat-option>\r
                                        }\r
                                        }\r
                                    </mat-select>\r
                                </mat-form-field>\r
                            </div>\r
                        </div>\r
                        <div class="col-12 col-ms-12 col-md-3 col-lg-3">\r
                            <mat-label class="control-label">Translate</mat-label>\r
                            <mat-form-field appearance="outline" class="form-field">\r
                                <mat-select placeholder="Select your Language"\r
                                    (valueChange)="translate(uploaded_data,$event)">\r
                                    @if(translateLangugae && translateLangugae.length){\r
                                    @for (item of translateLangugae; track $index) {\r
                                    <mat-option [value]="item.code">{{item.name}}</mat-option>\r
                                    }\r
                                    }\r
                                </mat-select>\r
                            </mat-form-field>\r
                        </div>\r
                    </div>\r
                    <ng-container *ngFor="let uploades of uploaded_data.slice().reverse(); trackBy: trackByFn">\r
                        <transcript-thred\r
                            [optimizedTranscriptValue]="uploades?.translatedOptimizedTranscript || uploades?.optimized_transcript"\r
                            [transcriptValue]="uploades?.translatedTranscript || uploades?.transcript"\r
                            [isContentEditable]="isContentEditable" [isLoading]="uploades?.loader"\r
                            (copyToClipBoard)="copyToClipBoard($event, uploades?.index)"\r
                            (showCitations)="showCitations(uploades?.translatedCitation || uploades?.citation)"\r
                            [citation]="uploades?.citation" [transcriptData]="uploades"></transcript-thred>\r
                    </ng-container>\r
                    <div class="row">\r
                        <div class="col-12">\r
                            @if(isUploadFile){\r
                            <div class="uploadFileControl my-3">\r
                                <mat-label class="control-label">Upload Audio File</mat-label>\r
                                <div class="d-flex justify-content-between align-items-center">\r
                                    <input type="file" formControlName="audioFile" class="uploadFileControl"\r
                                        (change)="onFileSelected($event)" accept="audio/*" />\r
                                    @if(uploadedFileUrl){\r
                                    <audio controls>\r
                                        <source [src]="uploadedFileUrl" />\r
                                    </audio>\r
                                    }\r
                                    <button class="btn" (click)="deleteUploadedFile()"\r
                                        [ngClass]="isDelete ?  'd-none':'d-block'"><img class="img-fluid"\r
                                            src="../../../assets/delete.svg" alt="deleteBtn" width="25"\r
                                            height="25" /></button>\r
                                </div>\r
                            </div>\r
                            }@else {\r
                            <div class="recordAudioWrapper my-3">\r
                                @if(recordingService.isRecording || recordingService.isPaused){\r
                                <p>{{recordingService.formatTime(recordingService.elapsedTime)}}</p>\r
\r
                                }\r
                                @if(recordingService.audioURL){\r
                                <div class="audioPlay">\r
                                    <audio controls>\r
                                        <source [src]="recordingService.audioURL">\r
                                    </audio>\r
                                </div>\r
                                }\r
                                <div class="record-control">\r
                                    <button\r
                                        (click)="recordingService.isRecording ? stopRecording() : recordingService.startRecording()"\r
                                        class="microphone-btn btn"\r
                                        [ngClass]="recordingService.isRecording && !recordingService.isPaused ? 'animate':''"\r
                                        [disabled]="recordingService.isStop"\r
                                        [matTooltip]="recordingService.isRecording ? 'Stop':'Record'">\r
                                        <img class="img-fluid"\r
                                            [src]="recordingService.isRecording ? '../../../assets/stopRecording.svg':'../../../assets/microphone.svg'"\r
                                            alt="play" />\r
                                    </button>\r
                                    <button class="microphone-btn btn"\r
                                        (click)="recordingService.isPaused ? recordingService.resumeRecording() : recordingService.pauseRecording()"\r
                                        [disabled]="!recordingService.isRecording"\r
                                        [matTooltip]="recordingService.isPaused ? 'Resume':'Pause'">\r
                                        <img class="img-fluid"\r
                                            [src]="recordingService.isPaused ? '../../../assets/playRecording.svg':'../../../assets/pauseRecording.svg'"\r
                                            alt="pause" />\r
                                    </button>\r
                                    <button (click)="deleteRecording()"\r
                                        [disabled]="!recordingService.audioURL ? true : null" class="delete-btn btn"\r
                                        [ngClass]="isDelete ?  'd-none':'d-block'" matTooltip="Delete">\r
                                        <img class="img-fluid" src="../../../assets/delete.svg" alt="delete" />\r
                                    </button>\r
                                </div>\r
                            </div>\r
                            }\r
                            @if(patientDetailsForm.get('audioFile')?.hasError('required') &&\r
                            patientDetailsForm.get('patientId')?.touched ){\r
                            <mat-error class="error-msg">Audio file is required</mat-error>\r
                            }\r
                        </div>\r
                        <div class="col-12 my-3">\r
                            <button class="rounded-btn btn d-flex align-items-center me-4" type="button"\r
                                (click)="submitPatientDetails()" [disabled]="isGenerate"><mat-icon\r
                                    class="me-3">settings</mat-icon>Generate\r
                                Transcript</button>\r
                        </div>\r
                    </div>\r
                </div>\r
\r
                <div class="row">\r
                    <div class="col-12 col-sm-12 col md-3 col-lg-3">\r
                        <mat-label class="control-label">Template</mat-label>\r
                        <mat-form-field appearance="outline" class="form-field">\r
                            <mat-select formControlName="promptId" placeholder="Select your template">\r
                                @if(promptTemplate && promptTemplate.length){\r
                                @for (item of promptTemplate; track $index) {\r
                                <mat-option [value]="item.id">{{item.key}}</mat-option>\r
                                }\r
                                }\r
                            </mat-select>\r
                        </mat-form-field>\r
                        @if(patientDetailsForm.get('promptId')?.hasError('required') &&\r
                        patientDetailsForm.get('promptId')?.touched){\r
                        <mat-error class="error-msg">Prompt is required</mat-error>\r
                        }\r
                    </div>\r
                    <div class="col-12 col-sm-12 col-md-9 col-lg-9 d-flex justify-content-end align-items-end">\r
                        @if(!patientDetailsForm.get('summary')?.value){\r
                        <button class="rounded-btn btn m-0 d-flex align-items-center " (click)="generateSummary()"\r
                            [disabled]="isGenerateSummary"><mat-icon class="me-3">settings</mat-icon>Generate\r
                            Summary</button>\r
                        }\r
                    </div>\r
                </div>\r
                <div class="summeryWrapper my-5">\r
                    <div class="row">\r
                        <div class="col-6">\r
                            <mat-label class="control-label">Summary</mat-label>\r
                        </div>\r
                        <div class="col-6 d-flex align-items-center justify-content-end">\r
                            <button class="btn copy-btn" matTooltip="copy" (click)="copySummary()">\r
                                <img src="../../../../assets/copy.svg" alt="copy">\r
                            </button>\r
                        </div>\r
                    </div>\r
                    <mat-form-field appearance="outline" class="form-field">\r
                        <textarea matInput placeholder="" rows="10" formControlName="summary" readonly></textarea>\r
                    </mat-form-field>\r
                </div>\r
                <div>\r
                    <div class="row">\r
                        <div class="col-12">\r
                            @if(patientDetailsForm.get('summary')?.value){\r
                            <div class="d-flex">\r
                                <button class="btn rounded-btn d-flex align-items-center"\r
                                    (click)="openAddnotes()"><mat-icon class="me-2">add</mat-icon>Add Notes</button>\r
                                <button class="btn rounded-btn d-flex align-items-center"\r
                                    (click)="reGenerateSummary()"><mat-icon class="me-2">settings</mat-icon>Regenerate\r
                                    Summary</button>\r
                            </div>\r
                            }\r
                        </div>\r
                    </div>\r
                </div>\r
                <div>\r
                    @if(CPTCodes && CPTCodes.length){\r
                    <div class="tableWrapper my-3 p-3">\r
                        <div class="d-flex align-items-center justify-content-between mb-2">\r
                            <h5>CPT Codes</h5>\r
                            <button class="btn rounded-btn d-flex align-items-center my-2"\r
                                (click)="addNewCodes('cpt')"><mat-icon>add</mat-icon> Add CPT Codes</button>\r
                        </div>\r
                        <table mat-table [dataSource]="CPTCodes" matSort>\r
\r
                            <!-- Position Column -->\r
                            <ng-container matColumnDef="Sr no">\r
                                <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
                                <td mat-cell *matCellDef="let element; let i = index"> {{i+1}} </td>\r
                            </ng-container>\r
\r
                            <!-- Name Column -->\r
                            <ng-container matColumnDef="Code">\r
                                <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_name"> Code </th>\r
                                <td mat-cell *matCellDef="let element"> {{element.code}} </td>\r
                            </ng-container>\r
\r
                            <!-- Weight Column -->\r
                            <ng-container matColumnDef="Description">\r
                                <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_id"> Citation </th>\r
                                <td mat-cell *matCellDef="let element"> {{element.description}} </td>\r
                            </ng-container>\r
\r
                            <ng-container matColumnDef="Action">\r
                                <th mat-header-cell *matHeaderCellDef>Action</th>\r
                                <td mat-cell *matCellDef="let element">\r
                                    <mat-radio-group aria-label="Select an option" color="primary"\r
                                        (change)="sendCodeReview(element.id,$event)"\r
                                        [value]="element.status ? element.status : null">\r
                                        <mat-radio-button value="1">Ok</mat-radio-button>\r
                                        <mat-radio-button value="2">Not Ok</mat-radio-button>\r
                                        <mat-radio-button value="2">Not Sure</mat-radio-button>\r
                                    </mat-radio-group>\r
                                </td>\r
                            </ng-container>\r
\r
                            <ng-container matColumnDef="Review">\r
                                <th mat-header-cell *matHeaderCellDef>Review</th>\r
                                <td mat-cell *matCellDef="let element">\r
                                    <textarea class="form-field"\r
                                        (keydown.enter)="sendCodeReviewType(element.id, $event)"\r
                                        [value]="element.reviewer ? element.reviewer :null "></textarea>\r
                                </td>\r
                            </ng-container>\r
\r
\r
                            <tr mat-header-row *matHeaderRowDef="tableColumn"></tr>\r
                            <tr mat-row *matRowDef="let row; columns: tableColumn;" [id]="row.id"></tr>\r
                        </table>\r
                    </div>\r
                    }\r
\r
                    @if (ICDCodes && ICDCodes.length) {\r
                    <div class="tableWrapper my-3 p-3">\r
                        <div class="d-flex align-items-center justify-content-between mb-2">\r
                            <h5>ICD Codes</h5>\r
                            <button class="btn rounded-btn d-flex align-items-center my-2"\r
                                (click)="addNewCodes('icd')"><mat-icon>add</mat-icon> Add ICD Codes</button>\r
                        </div>\r
                        <table mat-table [dataSource]="ICDCodes" matSort>\r
\r
                            <!-- Position Column -->\r
                            <ng-container matColumnDef="Sr no">\r
                                <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
                                <td mat-cell *matCellDef="let element; let i = index"> {{i+1}} </td>\r
                            </ng-container>\r
\r
                            <!-- Name Column -->\r
                            <ng-container matColumnDef="Code">\r
                                <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_name"> Code </th>\r
                                <td mat-cell *matCellDef="let element"> {{element.code}} </td>\r
                            </ng-container>\r
\r
                            <!-- Weight Column -->\r
                            <ng-container matColumnDef="Description">\r
                                <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_id"> Citation </th>\r
                                <td mat-cell *matCellDef="let element"> {{element.description}} </td>\r
                            </ng-container>\r
\r
                            <ng-container matColumnDef="Action">\r
                                <th mat-header-cell *matHeaderCellDef>Action</th>\r
                                <td mat-cell *matCellDef="let element">\r
                                    <mat-radio-group aria-label="Select an option" color="primary"\r
                                        (change)="sendCodeReview(element.id,$event)"\r
                                        [value]="element.status ? element.status : null">\r
                                        <mat-radio-button value="1">Ok</mat-radio-button>\r
                                        <mat-radio-button value="2">Not Ok</mat-radio-button>\r
                                        <mat-radio-button value="2">Not Sure</mat-radio-button>\r
                                    </mat-radio-group>\r
                                </td>\r
                            </ng-container>\r
\r
                            <ng-container matColumnDef="Review">\r
                                <th mat-header-cell *matHeaderCellDef>Review</th>\r
                                <td mat-cell *matCellDef="let element">\r
                                    <textarea class="form-field"\r
                                        (keydown.enter)="sendCodeReviewType(element.id, $event)"\r
                                        [value]="element.reviewer ? element.reviewer :null "></textarea>\r
                                </td>\r
                            </ng-container>\r
\r
                            <tr mat-header-row *matHeaderRowDef="tableColumn"></tr>\r
                            <tr mat-row *matRowDef="let row; columns: tableColumn;" [id]="row.id"></tr>\r
                        </table>\r
                    </div>\r
                    }\r
                    @if(codesGeneratig){\r
                    <div class="codes-are-generating">\r
                        <div>Your codes are generating please wait</div>\r
                        <div class="dotsloader"></div>\r
                    </div>\r
                    }\r
                    <!-- @if(CPTCodes && CPTCodes.length){\r
                        <div class="d-flex">\r
                            <button class="btn rounded-btn d-flex align-items-center"\r
                                (click)="openAddnotes()"><mat-icon class="me-2">add</mat-icon>Add Notes</button>\r
                            <button class="btn rounded-btn d-flex align-items-center"\r
                                (click)="reGenerateSummary()"><mat-icon class="me-2">settings</mat-icon>Generate Summary</button>\r
                        </div>\r
                        } -->\r
                </div>\r
            </form>\r
        </div>\r
    </div>\r
</div>\r
\r
<ng-template #citationsModal>\r
    <h2 mat-dialog-title>Citations</h2>\r
    <mat-dialog-content>\r
        @if(citation.length){\r
        <ul>\r
            @for (item of citation; track $index) {\r
            <li>\r
                <p>{{item.start}}</p>\r
                <p>{{item.text}}</p>\r
            </li>\r
            }\r
        </ul>\r
        }\r
\r
    </mat-dialog-content>\r
    <mat-dialog-actions align="end">\r
        <button mat-button mat-dialog-close color="primary">Close</button>\r
    </mat-dialog-actions>\r
</ng-template>\r
\r
<ng-template #addNotesModal>\r
    <h2 mat-dialog-title class="mt-2">Add Notes</h2>\r
    <mat-dialog-content>\r
        <mat-form-field appearance="outline" class="form-field">\r
            <textarea matInput placeholder="Enter Notes" rows="6" #addNotesValue></textarea>\r
        </mat-form-field>\r
    </mat-dialog-content>\r
    <mat-dialog-actions class="d-flex justify-content-between">\r
        <button mat-button mat-dialog-close color="primary">Close</button>\r
        <button mat-button color="primary" (click)="addNewNotes(addNotesValue?.value)">Add</button>\r
    </mat-dialog-actions>\r
</ng-template>`;var W=`.patientsDetailsWrapper{padding:24px}.patientsDetailsWrapper .patientForm{display:flex;justify-content:center;margin-top:20px;flex-direction:column}.patientsDetailsWrapper .patientForm form{flex:0 0 50%}.patientsDetailsWrapper .patientCard{border-bottom:1px solid #b8b8b8;margin-bottom:12px}.patientsDetailsWrapper .form-field{width:100%}.patientsDetailsWrapper .control-label{font-size:16px;font-weight:500;margin-bottom:8px;display:inline-block}.patientsDetailsWrapper .recordAudioWrapper,.patientsDetailsWrapper .uploadFileControl{background-color:#c49aff30;padding:20px;border-radius:4px;border:1px solid #ddd}.patientsDetailsWrapper .record-label{font-size:16px;font-weight:500;margin:0}.patientsDetailsWrapper .record-control{display:flex;align-items:center;gap:10px}.patientsDetailsWrapper .microphone-btn{height:50px;border:1px solid #ddd;width:50px;margin:0 4px;border-radius:50%;position:relative;display:flex;align-items:center;justify-content:center}.patientsDetailsWrapper .microphone-btn:disabled{background-color:#ddd}.patientsDetailsWrapper .microphone-btn.animate:after{animation:pulse 1s infinite;border:5px solid rgba(242,79,79,.2)}.patientsDetailsWrapper .microphone-btn.stopAnimate:after{animation:none;border:none}.patientsDetailsWrapper .microphone-btn:after{content:"";position:absolute;width:60px;height:60px;display:block;background:transparent;border-radius:50%;z-index:-1}.patientsDetailsWrapper .delete-btn{height:50px;border:1px solid #ddd;width:50px;margin:0 4px;border-radius:50%}.patientsDetailsWrapper .delete-btn:disabled{background-color:#ddd}.patientsDetailsWrapper .generate-btn{background-color:#4b49ac;color:#fff;padding:16px 18px;margin:12px 0}.patientsDetailsWrapper .uploadFileControl input[type=file]{padding:0;border:none}.patientsDetailsWrapper .optimizedtranscriptWrapper .optimizedtranscriptControl{position:relative}.patientsDetailsWrapper .suggestionBox,.patientsDetailsWrapper .original-transcript{border:1px solid #ddd;border-radius:4px;overflow-y:auto;height:400px;padding:20px;position:relative}@keyframes rotation{0%{transform:rotate(0)}to{transform:rotate(360deg)}}@keyframes pulse{0%{transform:scale(1);opacity:0}to{transform:scale(1);opacity:1}}.confirmationModal{border-radius:24px;padding:24px}.confirmationModal .ctaWrapper{display:flex;align-items:center;gap:8px}.confirmationModal .ctaWrapper button{flex:0 0 50%}.confirmationModal .ctaWrapper .btn-edit{border:1px solid #4B49AC;color:#4b49ac;padding:16px 18px}.confirmationModal .ctaWrapper .btn-generate-summary{background-color:#4b49ac;color:#fff;padding:16px 18px;margin:12px 0}.summaryControl{border:1px solid #000;height:272px;overflow:auto;border-radius:4px;padding:20px}.original-transcript{border:1px solid #ddd;border-radius:4px;overflow-y:auto;height:272px;padding:20px}.loaderWrapper{position:relative}.loaderWrapper .loader{width:48px;height:48px;border:8px solid #8a89c9;border-bottom-color:#fff;border-radius:50%;display:inline-block;box-sizing:border-box;animation:rotation 1s linear infinite;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)}.codes-are-generating{display:flex;align-items:center;justify-content:center;margin-top:16px;gap:14px;font-size:20px;font-weight:600}.dotsloader{width:5px;aspect-ratio:1;border-radius:50%;animation:l5 1s infinite linear alternate;margin-top:4px}@keyframes l5{0%{box-shadow:10px 0 #000,-10px 0 #0002;background:#000}33%{box-shadow:10px 0 #000,-10px 0 #0002;background:#0002}66%{box-shadow:10px 0 #0002,-10px 0 #000;background:#0002}to{box-shadow:10px 0 #0002,-10px 0 #000;background:#000}}
`;var O=class{constructor(){this.commonService=n(k),this.changeDet=n(D),this.patientService=n(R),this.toasterService=n(I),this.modalService=n(w),this.recordingService=n($),this.ngZone=n(C),this.render2=n(x),this.translateService=n(N),this.isRecording=!1,this.isPaused=!1,this.isStop=!1,this.isAudioRecorded=!1,this.isUploadFile=!1,this.isGenerate=!0,this.isGenerateSummary=!0,this.isEditable=!0,this.isTranscriptDisable=!0,this.isDelete=!1,this.isLoading=!1,this.audioChunks=[],this.audioURL="",this.newText="",this.transcriptValue="",this.isContentEditable=!1,this.optimizedTranscriptValue="",this.typingSpeed=10,this.loop=!0,this.uploaded_data=[],this.currentIndex=0,this.currentText="",this.CPTCodes=[],this.ICDCodes=[],this.codesGeneratig=!1,this.tableColumn=["Sr no","Code","Description","Action","Review"],this.transcriptArray=[],this.pagination={search_key:"",search_column:"",page:1,per_page:10},this.elapsedTime=0,this.fileOptions=[{value:"1",label:"Record Audio"},{value:"2",label:"Upload File"}],this.accessibleFeature={},this.sessionType=[{id:1,label:"New"},{id:2,label:"Follow up"}],this.conversationType=[{id:1,label:"Normal"},{id:2,label:"Two way"}],this.payload={target:"",q:[""]},this.lastaddedNotes="",this.patientIdSubject=new v,this.$destroy=new v,this.patientIdSubject.pipe(y(1e3)).subscribe(e=>{this.fetchPatient(e)})}ngOnInit(){this.initForm(),this.retrievePromptList(),this.generateCodes(),this.getFeatureList(),this.fetchSupportedLangugae()}initForm(){this.patientDetailsForm=new T({patientName:new s("",[m.required,E,_]),patientId:new s("",[m.required,m.maxLength(100)]),audioFile:new s,audioOption:new s("1"),patientType:new s("1",[m.required]),promptId:new s(13,[m.required]),optimizedtranscript:new s(""),summary:new s(""),validChoice:new s(""),chooseTranscript:new s(""),language:new s("en"),sessionType:new s(1),conversationType:new s(1)})}fetchSupportedLangugae(){this.translateService.getSupportedLangugae().subscribe({next:e=>{e&&(this.translateLangugae=e?.data)}})}getFeatureList(){let e=localStorage.getItem("doctorId")}retrievePromptList(){let e=g(h({},this.pagination),{type:1});this.patientService.getPromptData(e).pipe(l(this.$destroy)).subscribe({next:t=>{t.data.length&&(this.promptTemplate=t.data)}})}translate(e,t){if(!e||e.length===0)return;this.targetLanguage=t,this.payload.target=this.targetLanguage;let a=this.commonService.translateLanguage(e,t,this.summaryBackup);Promise.all(a).then(i=>{this.uploaded_data=i,this.patientDetailsForm.get("summary")?.setValue(this.uploaded_data.map(r=>r?.transaltedSummary)[0]),this.ngZone.runOutsideAngular(()=>this.suggesTionBox())}).catch(i=>{console.error("Error in processing translations:",i)})}translateErrorMessages(e){let t=[...this.factualError.map(a=>a.error),...this.grammaticalError.map(a=>a.error),...this.medTermError.map(a=>a.error)];t.length>0&&this.translateService.translate({target:e,q:t}).subscribe({next:a=>{if(a&&a.data&&a.data.translations){let i=a.data.translations;this.factualError.forEach((r,o)=>{r.errorTranslated=i[o]?.translatedText||r.error}),this.grammaticalError.forEach((r,o)=>{r.errorTranslated=i[this.factualError.length+o]?.translatedText||r.error}),this.medTermError.forEach((r,o)=>{r.errorTranslated=i[this.factualError.length+this.grammaticalError.length+o]?.translatedText||r.error})}},error:a=>{console.error("Error translating errors:",a)}})}enableOptions(e){this.uplodedFile=null,this.audioURL="",this.isRecording=!1,this.isStop=!1,this.patientDetailsForm.get("audioFile")?.setValue(""),e.value==="2"?this.isUploadFile=!0:this.isUploadFile=!1}onFileSelected(e){this.uploadedFileUrl=null;let t=e.target.files[0];this.isGenerate=!1;let a=25*1024*1024,i=new FileReader;t.size>a?(this.toasterService.showToaster({title:"Error",message:"File size exceeds 25 MB"},"error-light"),this.deleteUploadedFile()):(this.uplodedFile=t,i.readAsDataURL(t),i.onload=r=>{this.uploadedFileUrl=r.target?.result},this.patientDetailsForm.get("audioFile")?.setValue(this.uplodedFile))}stopRecording(){this.recordingService.stopRecording()}submitPatientDetails(){this.ngZone.runOutsideAngular(()=>{if(!this.patientDetailsForm.get("audioFile")?.value){this.toasterService.showToaster({title:"Error",message:"Audio File is Required"},"error-light");return}if(!this.patientDetailsForm.valid){this.patientDetailsForm.markAllAsTouched(),this.patientDetailsForm.markAsDirty(),this.toasterService.showToaster({title:"Error",message:"Please fill out the form correctly before submitting."},"error-light");return}this.isDelete=!0,this.fileOptions.length>=2&&(this.audioURL?this.fileOptions.splice(1,1):this.uplodedFile&&this.fileOptions.splice(0,1)),this.transcriptArray=[],this.patientDetailsForm.get("transcript")?.reset();let e={patientName:this.patientDetailsForm.get("patientName")?.value,patientId:this.patientDetailsForm.get("patientId")?.value,audioFile:this.patientDetailsForm.get("audioFile")?.value,type_id:this.patientDetailsForm.get("patientType")?.value,promptId:this.patientDetailsForm.get("promptId")?.value,language:this.patientDetailsForm.get("language")?.value||"en",session_type:this.patientDetailsForm.get("sessionType")?.value||1,conversation_type:this.patientDetailsForm.get("conversationType")?.value||1};this.commonService.loaderMessage.set("Loading..."),this.patientDetailsForm.get("audioFile")?.disable(),this.patientService.createPatient(e).subscribe({next:t=>{this.ngZone.run(()=>{if(t){let a=t;a.status===200?(this.patientDetailsForm.get("transcript")?.setValue(""),this.patientId=a.data.id,this.uploaded_data=a.data.uploaded_data?.map((i,r)=>g(h({},i),{citation:JSON.parse(i.citation),loader:!1,optimized_transcript:this.highlightTrancErr(i.transcript,i.optimized_transcript),index:r+1})),this.isGenerate=!0,this.optimizeTranscript(this.patientId,a.data.last_processed_transcript?.last_processed_transcript_id),this.uploaded_data?.length>0&&(this.patientDetailsForm.get("audioFile")?.enable(),this.patientDetailsForm.get("patientName")?.disable(),this.patientDetailsForm.get("patientId")?.disable(),this.patientDetailsForm.get("audioFile")?.reset(),this.uploadedFileUrl=null)):this.toasterService.showToaster({title:"Error",message:`Error ${a.message||"An unexpected error occurred"}`},"error-light")}})},error:t=>{this.ngZone.run(()=>{this.toasterService.showToaster({title:"Error",message:`${t?.error?.message||"An unexpected error occurred"}`},"error-light")})},complete:()=>{this.ngZone.run(()=>{this.commonService.loaderMessage.set(""),this.recordingService.reset(),this.isGenerate=!0})}})})}optimizeTranscript(e,t){let a={patient_id:e,transcription_id:t},r=new Map(this.uploaded_data.map(o=>[o.key,o])).get(t);r&&(r.loader=!0),this.ngZone.runOutsideAngular(()=>{this.patientService.optimiseTranscript(a).subscribe({next:o=>{if(o){let c=o?.data?.last_processed_transcript?.optimized_transcript,p=o?.data?.uploaded_data?.find(d=>d?.key===t)?.transcript;if(c&&p)try{r&&(r.optimized_transcript=this.highlightTrancErr(p,c))}catch{r&&(r.optimized_transcript=r.transcript)}}},error:o=>{this.ngZone.run(()=>{this.toasterService.showToaster({title:"Error",message:o?.error?.message},"error-light")}),r&&(r.optimized_transcript=r.transcript,r.loader=!1),this.ngZone.run(()=>{this.commonService.loaderMessage.set("")})},complete:()=>{r&&(r.loader=!1),this.ngZone.run(()=>{this.isContentEditable=!0,this.isGenerateSummary=!1,this.isDelete=!1}),this.ngZone.runOutsideAngular(()=>this.suggesTionBox())}})})}highlightTrancErr(e,t){if(t===null||t==="null")return null;try{t=JSON.parse(t)||null}catch{return e}if(!(t?.optimizedTranscription||t?.OptimizedTranscription))return e;let i;try{i=t["JSONText:"]||t?.JSONText}catch{return e}function r(c,p){let d=c;return d&&p.forEach(u=>{let G=new RegExp(`\\b${u.error}\\b`,"g");d=d.replace(G,`<span class="error-highlight">
            ${u.error}
            <div class='hover-box'>
              <span class="error">${u.error}</span><span class="correction">${u.correction}</span></span></span>
            </div>
            </span>`)}),d}return r(e,[...i.factual,...i.grammatical,...i.medTerm])}generateSummary(){this.commonService.loaderMessage.set("Generating Summary");let e=this.uploaded_data.map(i=>i.transcript).join(" "),t=this.getOptimizedTranscripts(),a=this.patientDetailsForm.get("chooseTranscript")?.value;if(this.patientDetailsForm.valid&&e){let i={patient_id:this.patientId?this.patientId:0,transcript:t,is_edited:this.isEditable,prompt_id:this.patientDetailsForm.get("promptId")?.value,selected_transcript_type:"2"};this.patientService.generateSummary(i).subscribe({next:r=>{r&&(this.summaryBackup=r?.data?.summary,this.patientDetailsForm.get("summary")?.setValue(r?.data?.summary))},error:r=>{this.toasterService.showToaster({title:"Error",message:r?.error?.message},"error-light"),this.commonService.loaderMessage.set("")},complete:()=>{this.isGenerateSummary=!0,this.commonService.loaderMessage.set(""),this.generateCodes(),this.ngZone.runOutsideAngular(()=>this.suggesTionBox())}})}}openAddnotes(){this.addNoteDialogRef=this.modalService.open(this.addNotesModal,{width:"600px",disableClose:!0}),this.addNoteDialogRef.afterClosed().subscribe(e=>{})}addNewNotes(e){if(this.patientId&&e){let t={id:this.patientId?this.patientId:0,text:e};this.patientService.addNotes(t).pipe(l(this.$destroy)).subscribe({next:a=>{a?.status===200&&(this.lastaddedNotes=a?.note,this.toasterService.showToaster({title:"Success",message:a?.message},"success-light"),this.addNoteDialogRef.close())},error:a=>{this.toasterService.showToaster({title:"Error",message:a?.error?.message},"error-light")}})}}reGenerateSummary(){this.commonService.loaderMessage.set("Generating Summary");let e=`${this.patientDetailsForm.get("summary")?.value} ${this.lastaddedNotes}`,t=this.uploaded_data.map(r=>r.transcript).join(" "),a=this.getOptimizedTranscripts(),i=this.patientDetailsForm.get("chooseTranscript")?.value;if(this.patientDetailsForm.valid&&t){let r={patient_id:this.patientId?this.patientId:0,transcript:a,is_edited:this.isEditable,prompt_id:this.patientDetailsForm.get("promptId")?.value,selected_transcript_type:"2",summary:e};this.CPTCodes=[],this.ICDCodes=[],this.patientService.generateSummary(r).pipe(l(this.$destroy)).subscribe({next:o=>{o&&(this.summaryBackup=o?.data?.summary,this.patientDetailsForm.get("summary")?.setValue(o?.data?.summary))},error:o=>{this.toasterService.showToaster({title:"Error",message:o?.error?.message},"error-light"),this.commonService.loaderMessage.set("")},complete:()=>{this.isGenerateSummary=!0,this.commonService.loaderMessage.set(""),this.generateCodes(),this.ngZone.runOutsideAngular(()=>this.suggesTionBox()),this.codesGeneratig=!0}})}}typingAnimation(){if(this.isGenerate=!0,this.transcriptArray.length){let e=this.currentIndex%this.transcriptArray.length,t=this.transcriptArray[e];if(this.currentIndex>=this.transcriptArray.length){this.isEditable=!1,this.isTranscriptDisable=!1,this.transcriptArray=[],this.currentText="";return}this.currentIndex++,this.currentText+=t+" ",this.transcriptValue=this.currentText,this.isContentEditable=!0,setTimeout(()=>{this.typingAnimation()},this.typingSpeed)}}deleteRecording(){this.recordingService.audioURL="",this.audioChunks=[],this.recordingService.isStop=!1,this.recordingService.isPaused=!1,this.patientDetailsForm.get("audioFile")?.setValue(""),this.isGenerate=!0}deleteUploadedFile(){this.uploadedFileUrl=null}copyToClipBoard(e,t){let a;e==="transcript"?a=document.querySelector(`#trnascriptBox-${t}`).textContent:a=this.patientDetailsForm.get(e)?.value,a&&navigator.clipboard.writeText(a).then(()=>{this.toasterService.showToaster({title:"Success",message:"Copied"},"success-light")}).catch(i=>{this.toasterService.showToaster({title:"Error",message:"Failed to Copy"},"error-light")})}copySummary(){let e=this.summaryControl.nativeElement.innerText;e&&navigator.clipboard.writeText(e).then(()=>{this.toasterService.showToaster({title:"Success",message:"Copied"},"success-light")}).catch(t=>{this.toasterService.showToaster({title:"Error",message:"Failed to Copy"},"error-light")})}showCitations(e){this.citation=e,this.modalService.open(this.citationsModal,{width:"600px"})}generateCodes(){if(this.patientId){let e={patient_id:this.patientId};this.codesGeneratig=!0,this.CPTCodes=[],this.ICDCodes=[],this.patientService.generateCode(e).pipe(l(this.$destroy)).subscribe({next:t=>{if(t){let a=t;a.status===200&&(this.ICDCodes=a.data.mcd_code.filter(i=>i.type==="icd"),this.CPTCodes=a.data.mcd_code.filter(i=>i.type==="cpt"),this.codesGeneratig=!1)}},error:t=>{this.toasterService.showToaster({title:"Error",message:t?.error?.message},"error-light"),this.commonService.loaderMessage.set(""),this.codesGeneratig=!1},complete:()=>{this.codesGeneratig=!1}})}}sendCodeReview(e,t){let a=t.value;if(a&&e){let i={id:e,data:a,type:""};this.patientService.reviewPatient(i).pipe(l(this.$destroy)).subscribe({next:r=>{r&&r?.status}})}}sendCodeReviewType(e,t){let a=t.target.value;if(a&&e){let i={id:e,data:a,type:"review"};this.patientService.reviewPatient(i).pipe(l(this.$destroy)).subscribe({next:r=>{r&&r?.status}})}}addNewCodes(e){let t=this.modalService.open(P,{maxWidth:"700px",data:{patientId:this.patientId,codeType:e}})}toggleCorrection(e,t){switch(t){case"factualError":this.factualErrorStates[e]=!this.factualErrorStates[e],this.factualErrorStates[e]?this.applyCorrection(this.factualError[e].error,this.factualError[e].correction):this.undoChange(this.factualError[e].correction,this.factualError[e].error);break;case"grammaticalError":this.grammaticalErrorStates[e]=!this.grammaticalErrorStates[e],this.grammaticalErrorStates[e]?this.applyCorrection(this.grammaticalError[e].error,this.grammaticalError[e].correction):this.undoChange(this.grammaticalError[e].correction,this.grammaticalError[e].error);break;case"medTermError":this.medTermErrorStates[e]=!this.medTermErrorStates[e],this.medTermErrorStates[e]?this.applyCorrection(this.medTermError[e].error,this.medTermError[e].correction):this.undoChange(this.medTermError[e].correction,this.medTermError[e].error);break}}applyCorrection(e,t){this.transcriptValue=this.transcriptValue.replace(`<span class="error-highlight">${e}</span>`,`<span class="fix-highlight">${t}</span>`)}undoChange(e,t){this.transcriptValue=this.transcriptValue.replace(`<span class="fix-highlight">${e}</span>`,`<span class="error-highlight">${t}</span>`)}showTooltip(e){let t=e.target,a=document.createElement("div");a.classList.add("hover-box"),a.innerHTML=`<span class="error">${t.getAttribute("data-error")}</span> <span class="correction">${t.getAttribute("data-correction")}</span>`,document.body.appendChild(a);let{clientX:i,clientY:r}=e;a.style.position="fixed",a.style.top=`${r+5}px`,a.style.left=`${i+5}px`,t.tooltip=a}hideTooltip(e){let t=e.target;t.tooltip&&(document.body.removeChild(t.tooltip),t.tooltip=null)}suggesTionBox(){setTimeout(()=>{document.querySelectorAll(".error-highlight").forEach(e=>{e&&(e.addEventListener("mouseover",t=>{let i=(t?.target).querySelector(".hover-box");if(i){let{clientX:r,clientY:o}=t;i.style.display="block",i.style.top=`${o+5}px`,i.style.left=`${r+5}px`}}),e.addEventListener("mouseleave",t=>{let i=(t?.target).querySelector(".hover-box");i&&(i.style.display="none")}))})},2e3),this.ngZone.run(()=>{})}trackByFn(e,t){return t.key}fetchPatient(e){let t={patient_id:e};this.patientService.fetchPatientData(t).pipe(l(this.$destroy)).subscribe({next:a=>{a.status===200?(this.patientId=a.data.id,this.uploaded_data=a?.data?.uploaded_data?.map((i,r)=>g(h({},i),{citation:JSON.parse(i?.citation),loader:!1,optimized_transcript:this.highlightTrancErr(i?.transcript,i?.optimized_transcript),index:r+1})),this.uploaded_data.length&&(this.isGenerateSummary=!1),this.summaryBackup=a?.data?.summary,this.patientDetailsForm.get("summary")?.setValue(a?.data?.summary),this.ICDCodes=a?.data.mcd_code.filter(i=>i.type==="icd"),this.CPTCodes=a?.data.mcd_code.filter(i=>i.type==="cpt"),this.toasterService.showToaster({title:"Success",message:a?.message},"success-light"),this.patientDetailsForm.patchValue({patientName:a?.data?.patient_name,patientType:`${a?.data?.type_id}`,language:a?.data?.selected_language||"en",sessionType:a?.data?.session_type,conversationType:a?.data?.conversation_type}),this.patientDetailsForm.get("patientName")?.disable(),this.patientDetailsForm.get("patientType")?.disable(),this.patientDetailsForm.get("language")?.disable(),this.patientDetailsForm.get("sessionType")?.setValue(1)):(this.uploaded_data=[],this.patientDetailsForm.reset(),this.ICDCodes=[],this.CPTCodes=[])},error:a=>{this.patientDetailsForm.get("patientName")?.enable(),this.patientDetailsForm.get("patientType")?.enable(),this.patientDetailsForm.get("language")?.enable(),this.patientDetailsForm.get("sessionType")?.enable(),this.patientDetailsForm.get("conversationType")?.enable(),this.uploaded_data=[],this.patientDetailsForm.get("summary")?.setValue(""),this.ICDCodes=[],this.CPTCodes=[],this.isGenerateSummary=!0},complete:()=>{this.ngZone.runOutsideAngular(()=>this.suggesTionBox()),this.isContentEditable=!0,this.isGenerateSummary=!1}})}onPatientIdInput(e){if(this.patientDetailsForm.get("patientId")?.valid){let t=e.target?.value;this.patientIdSubject.next(t)}}getOptimizedTranscripts(){let e="",t=document?.querySelectorAll(".optimized-transcript.suggestionBox");return t?.length&&t?.forEach(a=>{e+=a?.textContent}),e.replaceAll(new RegExp("s","g"),"")}ngOnDestroy(){this.$destroy.next(),this.$destroy.complete()}static{this.ctorParameters=()=>[]}static{this.propDecorators={citationsModal:[{type:f,args:["citationsModal",{static:!0}]}],addNotesModal:[{type:f,args:["addNotesModal",{static:!0}]}],summaryControl:[{type:f,args:["summaryControl"]}]}}};O=b([S({selector:"app-patient-details",standalone:!0,imports:[F,A],template:L,styles:[W]})],O);export{O as PatientDetailsComponent};
