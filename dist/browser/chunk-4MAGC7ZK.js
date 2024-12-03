import{a as _}from"./chunk-XCPPVD6T.js";import{A as C,a as i,b,c as o,p as v,q as g,z as d}from"./chunk-2H3HX4TH.js";import{r as h}from"./chunk-7IWRDXS4.js";import{ha as r,ia as f,l as a,na as u,vb as s,xb as e,ya as n,yb as c}from"./chunk-OPMJ6RVE.js";import{a as p,b as m}from"./chunk-WWX6BADO.js";var y=`<div class="addNewCodesWrapper p-3">
    <div class="container-fluid">
        <h3 class="d-flex align-items-center justify-content-between">Add New {{data.codeType |uppercase}} Code
            <button class="btn" [mat-dialog-close]="false" (click)="coseMode(false)"><mat-icon>close</mat-icon></button>
        </h3>

        <form [formGroup]="addCodeForm">
            <div class="row">
                <div class="row">
                    <div class="col-12 col-sm-12 col-md-6 col-lg-6 my-2">
                        <mat-label class="control-label">Patient Id</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="Enter patient Id" type="text" formControlName="patient_id"
                                [disabled]="patientId ? true :false" />
                        </mat-form-field>
                        @if(addCodeForm.get('patient_id')?.hasError('required') &&
                        addCodeForm.get('patient_id')?.touched){
                        <mat-error class="error-msg">Please enter patient id</mat-error>
                        }
                    </div>
                    <div class="col-12 col-sm-12 col-md-6 col-lg-6 my-2">
                        <mat-label class="control-label">Code</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="Enter code" type="text" formControlName="code" />
                        </mat-form-field>
                        @if(addCodeForm.get('code')?.hasError('required') &&
                        addCodeForm.get('code')?.touched){
                        <mat-error class="error-msg">Please enter code</mat-error>
                        }
                    </div>
                </div>


                <div class="row">
                    <div class="col-12 col-ms-12 col-md-12 col-lg-12 my-2">
                        <mat-label class="control-label">Citation</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="Enter citation" type="text" formControlName="description" />
                        </mat-form-field>
                        @if(addCodeForm.get('description')?.hasError('required') &&
                        addCodeForm.get('description')?.touched){
                        <mat-error class="error-msg">Please enter citation</mat-error>
                        }
                    </div>
                    @if(!patientId){ <div class="col-12 col-ms-12 col-md-12 col-lg-12 my-2">
                        <mat-label class="control-label">Type</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <mat-select formControlName="type" placeholder="Select your template"
                                [disabled]="patientId ? true:false">
                                <mat-option value="cpt">CPT</mat-option>
                                <mat-option value="icd">ICD</mat-option>
                            </mat-select>
                        </mat-form-field>
                        @if(addCodeForm.get('type')?.hasError('required') &&
                        addCodeForm.get('type')?.touched){
                        <mat-error class="error-msg">Please select type</mat-error>
                        }
                    </div>
                    }
                </div>

                <div class="col-12 my-2">
                    <mat-label class="control-label">Review</mat-label>
                    <mat-form-field appearance="outline" class="form-field">
                        <textarea matInput placeholder="review" type="text" formControlName="notes" rows="1"></textarea>
                    </mat-form-field>
                </div>
            </div>
        </form>
        <button class="btn submit-btn w-100" type="button" (click)="addCode()">Save</button>
    </div>
</div>`;var x="";var w=class{constructor(t){this.data=t,this.patientService=r(_),this.taosterService=r(C),this.dialogRef=r(v,{optional:!0}),this.data.patientId&&(this.patientId=this.data.patientId,this.patentModel_id=this.data?.patentModel_id)}ngOnInit(){this.initForm(),this.patientId&&(this.addCodeForm.get("patient_id")?.setValue(this.patientId),this.addCodeForm.get("type")?.setValue(this.data.codeType),this.addCodeForm.get("patient_id")?.disable())}initForm(){this.addCodeForm=new b({patient_id:new o("",[i.required]),code:new o("",[i.required]),description:new o("",[i.required]),type:new o("",[i.required]),notes:new o("")})}addCode(){if(this.addCodeForm.valid){let t=m(p({},this.addCodeForm.value),{patient_id:this.patentModel_id||this.patientId});this.patientService.addNewCodes(t).pipe().subscribe({next:l=>{l&&(this.taosterService.showToaster({title:"Success",message:"New codes added successfully "},"success-light"),this.coseMode(!0))},error:l=>{this.taosterService.showToaster({title:"Error",message:l.error.message},"error-light")}})}else this.addCodeForm.markAsDirty(),this.addCodeForm.markAllAsTouched()}coseMode(t){this.dialogRef?.close(t)}static{this.ctorParameters=()=>[{type:void 0,decorators:[{type:f,args:[g]}]}]}};w=a([s({selector:"app-add-codes",standalone:!0,imports:[d],template:y,styles:[x]})],w);var T=`<div class="row mt-3 transcript_box">
    <div class="col-12 title_header">
        <div class="time">
            {{transcriptData?.created_at | date:'medium'}}
        </div>
        <div class="audio_file">
            <audio controls>
                <source [src]="transcriptData?.file_url">
            </audio>
        </div>
    </div>
    <div class="transcriptWrapper h-100 col-12 col-sm-12 col-md-6 col-lg-6">
        <div class="row">
            <div class="col-6">
                <mat-label class="control-label">Transcript</mat-label>
            </div>
            <div class="col-6 d-flex align-items-center justify-content-end">
                @if(citation && citation.length){
                <a class="btn" type="button" (click)="showCitationsfn()">View
                    Citations</a>
                }
                <button class="btn copy-btn p-0 mb-1" (click)="copyToClipBoardfn('transcript')" matTooltip="copy">
                    <img src="../../../../assets/copy.svg" alt="copy">
                </button>
            </div>
        </div>
        <div [innerHTML]="transcriptValue" class="original-transcript" [id]="'trnascriptBox-' + transcriptData?.index"></div>
    </div>
    <div class="optimizedtranscriptWrapper h-100 col-12 col-sm-12 col-md-6 col-lg-6">
        <div class="row">
            <div class="col-6">
                <mat-label class="control-label d-flex align-items-center">Optimized Transcript
                    <!-- <mat-icon class="ms-1" style="font-size: 16px;">info_outline</mat-icon> -->
                </mat-label>
            </div>
        </div>
        <div class="loaderWrapper">
            <div class="optimized-transcript suggestionBox" [innerHTML]="optimizedTranscriptValue"
                [contentEditable]="isContentEditable">
            </div>
            @if(isLoading){
            <mat-spinner class="loader" strokeWidth="6" [diameter]="50"></mat-spinner>
            }
        </div>
    </div>
</div>`;var I=`.transcript_box{background-color:#c49aff1a;padding:20px;border-radius:4px;border:1px solid #ddd}.transcript_box .title_header{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ddd;padding-bottom:10px;margin-bottom:10px}.transcript_box .loaderWrapper{position:relative}.transcript_box .loaderWrapper .loader{position:absolute;top:50%;left:50%}.transcript_box .original-transcript{border:1px solid #ddd;border-radius:4px;overflow-y:auto;min-height:272px;max-height:272px;padding:20px;background-color:#fff}.transcript_box .optimizedtranscriptWrapper .optimizedtranscriptControl{position:relative}.transcript_box .suggestionBox{border:1px solid #ddd;border-radius:4px;overflow-y:auto;min-height:272px;max-height:272px;position:relative;padding:20px;background-color:#fff}.transcript_box .highlight{color:red!important}
`;var E=class{constructor(){this.optimizedTranscriptValue="",this.isContentEditable=!1,this.transcriptValue="",this.isLoading=!1,this.showCitations=new n,this.copyToClipBoard=new n}ngOnInit(){}panelOpenState(){}showCitationsfn(){this.showCitations.emit()}copyToClipBoardfn(t){this.copyToClipBoard.emit(t)}static{this.ctorParameters=()=>[]}static{this.propDecorators={optimizedTranscriptValue:[{type:e}],isContentEditable:[{type:e}],transcriptValue:[{type:e}],isLoading:[{type:e}],transcriptData:[{type:e}],showCitations:[{type:c}],copyToClipBoard:[{type:c}],citation:[{type:e}]}}};E=a([s({selector:"transcript-thred",standalone:!0,imports:[d],template:T,providers:[h],changeDetection:u.OnPush,styles:[I]})],E);export{w as a,E as b};
