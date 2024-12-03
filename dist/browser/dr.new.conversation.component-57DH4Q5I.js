import{c as E,h as K,i as X,j as Q}from"./chunk-AS3IFIP6.js";import{a as J}from"./chunk-2UPRJZZV.js";import{a as C}from"./chunk-ZV7UQ3PF.js";import{a as R}from"./chunk-6G6JNYXS.js";import{a as Z}from"./chunk-XCPPVD6T.js";import{b as I}from"./chunk-B2D4CB23.js";import{a as z,b as Y}from"./chunk-T5RAYPEI.js";import{A as P,r as S,s as G,t as q,z as _}from"./chunk-2H3HX4TH.js";import"./chunk-5NLL5WLP.js";import{g as H,h as V,j as U}from"./chunk-PZQVK5UF.js";import{m as W}from"./chunk-7IWRDXS4.js";import{Rb as L,W as p,f as v,ha as d,ic as B,jb as u,l as x,vb as w,xb as b,ya as T,yb as k,za as j}from"./chunk-OPMJ6RVE.js";import{a as m,b as h,e as D,g as Se}from"./chunk-WWX6BADO.js";var O=D((vt,re)=>{"use strict";function Le(l){return Object.prototype.toString.call(l)==="[object Array]"}re.exports=Array.isArray||Le});var N=D((bt,ne)=>{"use strict";function ze(l){return typeof l=="function"}ne.exports=ze});var de=D((xt,ce)=>{"use strict";var le=O(),Pe=N();function Ie(l,e,t){if(!le(l))throw new TypeError("dot()::invalid input argument. First argument must be an array. Value: `"+l+"`.");if(!le(e))throw new TypeError("dot()::invalid input argument. Second argument must be an array. Value: `"+e+"`.");if(arguments.length>2&&!Pe(t))throw new TypeError("dot()::invalid input argument. Accessor must be a function. Value: `"+t+"`.");var i=l.length,s=0,o;if(i!==e.length)throw new Error("dot()::invalid input argument. Arrays must be of equal length.");if(!i)return null;if(t)for(o=0;o<i;o++)s+=t(l[o],o,0)*t(e[o],o,1);else for(o=0;o<i;o++)s+=l[o]*e[o];return s}ce.exports=Ie});var me=D((wt,pe)=>{"use strict";var Re=O(),Ae=N();function $e(l,e){if(!Re(l))throw new TypeError("l2norm()::invalid input argument. Must provide an array.  Value: `"+l+"`.");if(arguments.length>1&&!Ae(e))throw new TypeError("l2norm()::invalid input argument. Accessor must be a function. Value: `"+e+"`.");var t=l.length,i=0,s=1,o,a,n,r;if(!t)return null;if(e)for(r=0;r<t;r++)a=e(l[r],r),n=a<0?-a:a,n>0&&(n>i?(o=i/a,s=1+s*o*o,i=n):(o=a/i,s=s+o*o));else for(r=0;r<t;r++)a=l[r],n=a<0?-a:a,n>0&&(n>i?(o=i/a,s=1+s*o*o,i=n):(o=a/i,s=s+o*o));return i*Math.sqrt(s)}pe.exports=$e});var ye=D((St,ge)=>{"use strict";var he=de(),M=me(),ue=O(),Oe=N();function fe(l,e){return function(i,s){return l(i,s,e)}}function Ne(l,e,t){var i,s,o;if(!ue(l))throw new TypeError("cosine-similarity()::invalid input argument. First argument must be an array. Value: `"+l+"`.");if(!ue(e))throw new TypeError("cosine-similarity()::invalid input argument. Second argument must be an array. Value: `"+e+"`.");if(arguments.length>2&&!Oe(t))throw new TypeError("cosine-similarity()::invalid input argument. Accessor must be a function. Value: `"+t+"`.");if(l.length!==e.length)throw new Error("cosine-similarity()::invalid input argument. Input arrays must have the same length.");return l.length?(t?(i=he(l,e,t),s=M(l,fe(t,0)),o=M(e,fe(t,1))):(i=he(l,e),s=M(l),o=M(e)),i/(s*o)):null}ge.exports=Ne});var ee=`<div class="dr-home">\r
    <div class="row">\r
        <div class="col-12 col-sm-12 col-md-3 col-lg-3 position-relative"\r
            [ngStyle]="{'width':collapse_btn?'0px':'400px'}">\r
            @if (!collapse_btn) {\r
            <div class="dr-patient-profile">\r
                <dr-patient-profile (showDetail)="showDetail($event)" [patientData]="patientData"\r
                    [doctorData]="doctorData" [consultationData]="consultationData" [symptomsArray]="symptomsArray"\r
                    (showEditPatientForm)="showEditForm($event)"></dr-patient-profile>\r
            </div>\r
            }\r
            <button class="collapse_btn" (click)="collapse_btn=!collapse_btn;">\r
                @if (collapse_btn) {\r
                <span>&#10097;</span>\r
                }@else {\r
                <span>&#10096;</span>\r
                }\r
            </button>\r
        </div>\r
        <div class="col-12 col-sm-12 col-md-9 col-lg-9" [ngStyle]="{'width':collapse_btn?'98%':'calc(100% - 400px)'}">\r
            <div class="dr-patient-session">\r
                @if(!isTranscriptGenerated){\r
                <dr-patient-session (isTranscriptGenerated)="checkAudioRecorded($event, false)"\r
                    [downloadBackupURL]="downloadableFileUrl"></dr-patient-session>\r
                }@else {\r
\r
                <div class="patient-session-summary">\r
\r
                    @if (summaryToggaled) {\r
\r
                    @if(!isreferralLetter){\r
                    <div class="session-summary  d-flex flex-column h-100 ">\r
                        <header>\r
                            <div class="upper-heading d-flex align-items-center justify-content-between">\r
                                <h1>Output</h1>\r
                                @if(transcriptToggaled){\r
                                <div class="transcriptActionWrapper">\r
                                    <button class="btn" (click)="ShowTranscript()" [disabled]="!is_summary_available">\r
                                        <p class="headline-medium mb-0">Transcript</p>\r
                                        <img src="assets/icons/dr-summary/summary.svg" alt="summary">\r
                                    </button>\r
                                </div>\r
                                }\r
                            </div>\r
                            <div class="lower-heading">\r
                                <div class="summarySelectWrapper">\r
                                    <mat-form-field>\r
                                        <mat-select (valueChange)="getSelectedSummary($event)" [value]="selectedSummary"\r
                                            [matTooltip]="selectedPrompt">\r
                                            @for (items of summaryDataList; track items) {\r
                                            <mat-option [value]="items">\r
                                                <span>{{items === 'Summary' && selectedPrompt ? selectedPrompt : items}}</span>\r
                                            </mat-option>\r
                                            }\r
                                        </mat-select>\r
                                    </mat-form-field>\r
                                    <mat-hint>{{selectedSession?.created_at | date:'EE, MMM d, h:mm a'}}</mat-hint>\r
                                    <!-- <span class="count">{{summaryDataList.length}}</span> -->\r
                                </div>\r
                                <div class="summary-btn">\r
\r
                                    @if (selectedSummary==='Summary') {\r
                                    <button class="action-btn"><img src="assets/icons/rotate-left.svg"\r
                                            (click)="Re_Generate_Summary()" alt="copy" matTooltip="Regenerate Summary"></button>\r
                                    <button class="action-btn" (click)="copyToClipboard('main .summary-wrapper')"><img\r
                                            src="assets/icons/document-copy.svg" alt="copy" matTooltip="Copy Summary"></button>\r
\r
                                    @if((selectedPromptId === 28 || selectedPrompt === 'medical discharge summary') ||\r
                                    (selectedPromptId === 29 || selectedPrompt === 'medical summary imcu' )){\r
\r
                                    <button class="action-btn" (click)="dowanloadPdf()">\r
                                        <img src="assets/icons/dr-summary/import.svg" alt="import" matTooltip="Download Report">\r
                                    </button>\r
                                    }@else{\r
                                    <a [href]="report_url || null" download class="action-btn" matTooltip="Download Report"><img\r
                                            src="assets/icons/dr-summary/import.svg" alt="import"></a>\r
                                    }\r
                                    }\r
                                </div>\r
                            </div>\r
                        </header>\r
                        <div class="custom-scroll h-100 overflow-auto" id="scroll_top_for_note">\r
                            <main>\r
                                @if (selectedSummary==='Summary') {\r
                                <!-- <div class="p-3 summary-wrapper">\r
                                        @for (item of summaryDataValue; track $index) {\r
                                        @if(item){\r
                                        @if(item.primary_key){\r
                                        <p class="subtitle-medium title" style="color: #A5666C;">{{item.primary_key}}</p>\r
                                        }\r
                                        @if(item.value){\r
                                        <ul>\r
                                            @for (subItem of item.value; track $index) {\r
                                            <li class="body" [innerHTML]="subItem" (click)="highlightfromSummary($event)">\r
                                            </li>\r
                                            }\r
                                        </ul>\r
                                        }\r
    \r
                                        }\r
                                        }\r
                                    </div> -->\r
                                <ng-container>\r
                                    <div class="p-3 summary-wrapper">\r
                                        @if(summaryDataValue.length){\r
                                        @for (item of summaryDataValue; track $index) {\r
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
                                                    (click)="highlightfromSummary($event)">\r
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
                                                (click)="highlightfromSummary($event)">\r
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
                                </ng-container>\r
                                }\r
                                @if (selectedSummary==='ICD Code') {\r
                                <!-- <div class="icd-code-value">\r
                                        @if (ICDCodes && ICDCodes.length) {\r
                                        <div class="tableWrapper my-3 p-3">\r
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
                                        }@else {\r
                                        <div class="d-flex justify-content-center"><mat-spinner\r
                                                [diameter]="50"></mat-spinner>\r
                                        </div>\r
                                        }\r
                                    </div> -->\r
                                <h2 class="text-center my-4">Coming Soon</h2>\r
                                }\r
                                @if (selectedSummary==='CPT Code') {\r
                                <!-- <div class="cpt-code-value">\r
                                        @if(CPTCodes && CPTCodes.length){\r
                                        <div class="tableWrapper my-3 p-3">\r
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
                                                    </th>\r
                                                    <td mat-cell *matCellDef="let element"> {{element.description}} </td>\r
                                                </ng-container>\r
                                                <tr mat-header-row *matHeaderRowDef="tableColumn"></tr>\r
                                                <tr mat-row *matRowDef="let row; columns: tableColumn;" [id]="row.id"></tr>\r
                                            </table>\r
                                        </div>\r
                                        }@else {\r
                                        <div class="d-flex justify-content-center"><mat-spinner\r
                                                [diameter]="50"></mat-spinner>\r
                                        </div>\r
                                        }\r
                                    </div> -->\r
                                <h2 class="text-center my-4">Coming Soon</h2>\r
                                }\r
                            </main>\r
                            <div class="note-value">\r
                                @if (is_addNote) {\r
                                <div class="add-notes">\r
                                    <div class="header">\r
                                        <div class="doctor">\r
                                            <div class="name"><span>Doctor\u2019s Note</span></div>\r
                                        </div>\r
                                        <div style="display: flex; gap: 16px; margin-bottom: 12px;">\r
                                            <div class="delete">\r
                                                <img src="assets/icons/dr-home/patient-session/trash.svg" alt="trash"\r
                                                    (click)="is_addNote=false;" matTooltip="Remove Notes">\r
                                            </div>\r
                                        </div>\r
                                    </div>\r
                                    <textarea name="add-notes" (input)="getNotesvalue($event)" cols="4"></textarea>\r
                                    <p class="time">{{currentTime|date:'shortTime'}}</p>\r
                                    <button class="savebtn" (click)="addNotes()">Save</button>\r
                                </div>\r
                                }@else {\r
                                @if (notesValue) {\r
                                <div class="add-notes">\r
                                    <div class="header">\r
                                        <div class="doctor">\r
                                            <div class="name"><span>Doctor\u2019s Note</span></div>\r
                                        </div>\r
                                    </div>\r
                                    <textarea [value]="notesValue" name="add-notes" cols="4" disabled></textarea>\r
                                    <p class="time">{{currentTime|date:'shortTime'}}</p>\r
                                </div>\r
                                }\r
                                }\r
                            </div>\r
                        </div>\r
                        <footer class="mt-auto p-2">\r
                            <ul class="optionList p-0">\r
                                @if (!is_addNote) {\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="scroll_top('')">Add note</button>\r
                                </li>\r
                                }\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="Start_New_Session()">Start New\r
                                        Recording</button>\r
                                </li>\r
                                <li class="optionlistItem">\r
                                    @if(!referralLetterData){\r
                                    <button class="optioncta" (click)="GenerateReferralLetter()">Generate Follow-up\r
                                        Letter</button>\r
                                    }@else {\r
                                    <button class="optioncta" (click)="isreferralLetter = true;">Show Follow-up\r
                                        Letter </button>\r
                                    }\r
                                </li>\r
                            </ul>\r
                        </footer>\r
                    </div>\r
                    }@else {\r
                    <div class="session-summary  d-flex flex-column h-100 ">\r
                        <header>\r
                            <div class="upper-heading d-flex align-items-center justify-content-between">\r
                                <h1>Output</h1>\r
                                @if(transcriptToggaled){\r
                                <div class="transcriptActionWrapper">\r
                                    <button class="btn" (click)="ShowTranscript()" [disabled]="!is_summary_available">\r
                                        <p class="headline-medium mb-0">Transcript</p>\r
                                        <img src="assets/icons/dr-summary/summary.svg" alt="summary">\r
                                    </button>\r
                                </div>\r
                                }\r
                            </div>\r
                            <div class="lower-heading">\r
                                <div class="summarySelectWrapper">\r
                                    <p class="headline-medium" style="color: #A5666C; padding: 12px 24px;">Follow-up Letter</p>\r
                                    <!-- <mat-form-field>\r
                                        <mat-select (valueChange)="getSelectedSummary($event)"\r
                                            [value]="selectedSummary">\r
                                            @for (items of summaryDataList; track items) {\r
                                            <mat-option [value]="items">\r
                                                <span>{{items === 'Summary' && selectedPrompt ? (items + ('\r
                                                    ('+selectedPrompt+') ')) : items}}</span>\r
                                            </mat-option>\r
                                            }\r
                                        </mat-select>\r
                                    </mat-form-field>\r
                                    <mat-hint>{{selectedSession?.created_at | date:'EE, MMM d, h:mm a'}}</mat-hint> -->\r
                                    <!-- <span class="count">{{summaryDataList.length}}</span> -->\r
                                </div>\r
                                <div class="summary-btn">\r
\r
                                    @if (selectedSummary==='Summary') {\r
                                    <button class="action-btn"><img src="assets/icons/rotate-left.svg"\r
                                            (click)="GenerateReferralLetter()" alt="copy"></button>\r
                                    <button class="action-btn" (click)="copyToClipboard('main .followUp-letter')"><img\r
                                            src="assets/icons/document-copy.svg" alt="copy"></button>\r
\r
                                            @if(!referralLetterData){\r
                                                @if((selectedPromptId === 28 || selectedPrompt === 'medical discharge summary') ||\r
                                                (selectedPromptId === 29 || selectedPrompt === 'medical summary imcu' )){\r
            \r
                                                <button class="action-btn" (click)="dowanloadPdf()">\r
                                                    <img src="assets/icons/dr-summary/import.svg" alt="import">\r
                                                </button>\r
                                                }@else{\r
                                                <a [href]="report_url || null" download class="action-btn"><img\r
                                                        src="assets/icons/dr-summary/import.svg" alt="import"></a>\r
                                                }\r
                                            }\r
                                    }\r
                                </div>\r
                            </div>\r
                        </header>\r
                        <div class="custom-scroll h-100 overflow-auto" id="scroll_top_for_note">\r
                            <main>\r
                                @if(referralLetterData){\r
                                <div class="p-3">\r
                                    <div class="p-3 followUp-letter" [contentEditable]="true">\r
                                        <p class="body">To</p>\r
                                        <p class="body">[Doctor Name]</p>\r
                                        <div [innerHTML]="referralLetterData.value.replace('Your Doctor', authService.userData$().full_name) || referralLetterData.value.replace('Your Name', authService.userData$().full_name)"\r
                                            class="body"></div>\r
                                        <p class="body">Best regards,</p>\r
                                        <p class="body">{{authService.userData$().full_name}}</p>\r
                                    </div>\r
                                </div>\r
                                }\r
                            </main>\r
                        </div>\r
                        <footer class="mt-auto p-2">\r
                            <ul class="optionList p-0">\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="isreferralLetter = false;">Show Summary</button>\r
                                </li>\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="Start_New_Session()">Start New\r
                                        Recording</button>\r
                                </li>\r
\r
                            </ul>\r
                        </footer>\r
                    </div>\r
                    }\r
\r
                    }\r
\r
                    @if(!transcriptToggaled){\r
                    <div class="session-transcript d-flex flex-column h-100">\r
                        <header>\r
                            <div class="upper-heading">\r
                                <div class="row">\r
                                    <div class="col-11">\r
                                        <h1>Transcript</h1>\r
                                    </div>\r
                                    <div class="col-1 d-flex align-items-center justify-content-center">\r
                                        <button class="action_btn" (click)="ShowTranscript()"\r
                                            [disabled]="!is_summary_available">\r
                                            @if (summaryToggaled) {\r
                                            <img src="assets/icons/dr-summary/summary_active.svg" alt="summary_active">\r
                                            }@else {\r
                                            <img src="assets/icons/dr-summary/summary.svg" alt="summary">\r
                                            }\r
                                        </button>\r
                                    </div>\r
                                </div>\r
                            </div>\r
                            <div class="lower-heading">\r
                                <div class="sessionSelectWrapper">\r
                                    <mat-form-field>\r
                                        <mat-select (valueChange)="getSelectedSession($event)"\r
                                            [compareWith]="compareObjects" [(ngModel)]="selectedSession">\r
                                            @for (session of sessionList; track session) {\r
                                            <mat-option [value]="session">\r
                                                <span>{{session?.session_id}}</span>\r
                                            </mat-option>\r
                                            }\r
                                        </mat-select>\r
                                    </mat-form-field>\r
                                    <mat-hint>{{selectedSession?.created_at | date:'EE, MMM d, h:mm a'}}</mat-hint>\r
                                    <span class="count">{{sessionList.length}}</span>\r
                                </div>\r
                                @if (summaryToggaled) {\r
                                <div class="play-pause">\r
                                    <!-- @if (!isPlaying) {\r
                                    <button class="btn" (click)="playCitation('play')">\r
                                        <img src="assets/icons/dr-summary/video-circle.svg" alt="video-circle"\r
                                            width="30px" height="30px">\r
                                    </button>\r
                                    }@else {\r
                                    <button class="btn" (click)="playCitation('pause')">\r
                                        <img src="assets/icons/dr-summary/pause-button.svg" alt="video-circle"\r
                                            width="24px" height="24px">\r
                                    </button>\r
                                    } -->\r
                                    @if (file_url) {\r
                                    <audio controls #audioPlayer *ngIf="file_url">\r
                                        <source [src]="file_url">\r
                                    </audio>\r
                                    }\r
                                </div>\r
                                }@else {\r
                                <div class="transcriptControlWrapper d-flex align-items-center flex-wrap">\r
                                    <div class="audioWrapper">\r
                                        <audio controls *ngIf="file_url">\r
                                            <source [src]="file_url" />\r
                                        </audio>\r
                                    </div>\r
                                    <div class="ctaWrapper d-flex items-center">\r
                                        <button class="transcriptBtn" (click)="transcriptType('original')"\r
                                            [ngClass]="transcriptOption==='original'?'active':''">\r
                                            <p class="subtitle-medium m-0 transcript">Original</p>\r
                                        </button>\r
                                        <button class="transcriptBtn" (click)="transcriptType('optimised')"\r
                                            [ngClass]="transcriptOption==='optimised'?'active':''"\r
                                            [disabled]="!optimized_transcrip_value">\r
\r
                                            @if(!optimized_transcrip_value){\r
                                            <mat-spinner diameter="20"></mat-spinner>\r
                                            }@else {\r
                                            <p class="subtitle-medium m-0">\r
                                                Optimised with AI\r
                                            </p>\r
                                            }\r
                                        </button>\r
                                    </div>\r
                                </div>\r
                                }\r
                            </div>\r
                        </header>\r
                        <main class="h-100 overflow-auto custom-scroll output-container">\r
                            <div class="show-transcript h-100">\r
                                <div class="contentbody h-100">\r
                                    @if (transcriptOption==='optimised') {\r
                                    <div class="d-flex align-items-center justify-content-between">\r
                                        <p class="subtitle-medium title">Optimised Transcript</p>\r
                                        <div class="d-flex align-items-center">\r
                                            <p class="subtitle-medium mb-0 me-3">Timestamp</p>\r
                                            <mat-slide-toggle color="primary"\r
                                                (change)="hideCitation($event)"></mat-slide-toggle>\r
                                        </div>\r
                                    </div>\r
                                    @if (optimized_transcrip_value) {\r
                                    <ul class="doctorPatientConversation p-0 custom-scroll">\r
                                        @for (item of optimized_transcrip_value; track $index) {\r
                                        <li class="doctor mb-3">\r
                                            @if(item.start){\r
                                            <p class="speaker body" [innerHTML]="item.start" [hidden]="!isCitationOff">\r
                                            </p>\r
                                            }\r
                                            @if(item.text){\r
                                            <p class="speaker body" [innerHTML]="item.text"></p>\r
                                            }\r
                                        </li>\r
                                        }\r
                                    </ul>\r
                                    }\r
                                    }@else {\r
                                    <div class="transcriptWrapper">\r
                                        <p class="subtitle-medium title">Transcript</p>\r
                                        <p class="body transcript Originaltranscript custom-scroll">{{transcript_value}}\r
                                        </p>\r
                                        <button class="btn transcriptCopy" (click)="copyTranscript()">\r
                                            <img src="assets/icons/document-copy.svg" />\r
                                        </button>\r
                                    </div>\r
                                    }\r
                                </div>\r
                            </div>\r
                        </main>\r
                        <footer class="mt-auto p-2">\r
                            <ul class="optionList p-0">\r
                                @if(optimized_transcrip_value){\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="retryTranscript()"\r
                                        [disabled]="!optimized_transcrip_value || !file_url">Regenerate\r
                                        Transcript</button>\r
                                </li>\r
                                }\r
                                @if(optimizeTranscriptFailed){\r
                                }\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="retryOptimizeTranscript()"\r
                                        [disabled]="retryCount > 1">Regenerate Optimize Transcript</button>\r
                                </li>\r
                                <li class="optionlistItem">\r
                                    @if (is_summary_available) {\r
                                    @if (summaryToggaled) {\r
                                    <button class="optioncta" (click)="Re_Generate_Summary()">Regenerate\r
                                        Summary</button>\r
                                    }@else {\r
                                    <button class="optioncta" (click)="Show_Summary()">Show Summary</button>\r
                                    }\r
                                    }@else {\r
                                    <button class="optioncta" (click)="Generate_Summary()"\r
                                        [disabled]="!optimized_transcrip_value">Generate Summary</button>\r
                                    }\r
\r
                                </li>\r
\r
                                <li class="optionlistItem">\r
                                    <button class="optioncta" (click)="Start_New_Session()"\r
                                        [disabled]="!optimized_transcrip_value">Start New Recording</button>\r
                                </li>\r
                            </ul>\r
                        </footer>\r
                    </div>\r
                    }\r
\r
\r
                </div>\r
                }\r
            </div>\r
        </div>\r
    </div>\r
\r
\r
</div>\r
\r
<ng-template #CreateSummaryToolbarModel let-message>\r
    <div class="create-summary-model">\r
        <div class="header">\r
            <div class="name">{{is_summary_available ? 'Regenerate Summary': 'Create summary'}}</div>\r
            <button class="cancel" (click)="cancelSummary()"><img src="../../../assets/icons/close.svg"></button>\r
        </div>\r
        <div class="sure">\r
            <p>\r
                @if(is_summary_available){\r
                It looks like you've already created a summary. Are you sure you want to regenerate it? If yes,\r
                please\r
                select\r
                the template and recording to proceed.\r
                }@else {\r
                Sure! It seems like there isn't a summary created yet. Could you please fill out the form to create\r
                one?\r
                }\r
            </p>\r
        </div>\r
        <div class="template-selection">\r
            <div class="template">\r
                <div class="name">Select template</div>\r
                <button class="add-btn" [matMenuTriggerFor]="templateMenu">\r
                    + add\r
                </button>\r
            </div>\r
            <div class="selected-templete">\r
                @for (item of templateList; track $index) {\r
                @if(item?.selected){\r
                <div class="item"><span class="body">{{item?.key}}</span><img src="../../../assets/icons/close.svg"\r
                        (click)="remove(item, 'templete')"></div>\r
                }\r
                }\r
            </div>\r
            <mat-menu #templateMenu="matMenu" xPosition="before" yPosition="above" class="templeteList">\r
                @for (template of templateList; track template) {\r
                <button mat-menu-item (click)="getSelectedTemp(template)">\r
                    <span class="body">{{ template.key }}</span>\r
                </button>\r
                }\r
            </mat-menu>\r
\r
            <div class="session">\r
                <div class="name">Select session</div>\r
                <button class="add-btn" [matMenuTriggerFor]="sessionMenu">\r
                    + add\r
                </button>\r
            </div>\r
            <div class="selected-session">\r
                @for (item of sessionList; track $index) {\r
                @if(item?.selected){\r
                <div class="item"><span class="body">{{item?.session_id}}</span><img\r
                        src="../../../assets/icons/close.svg" (click)="remove(item, 'session')"></div>\r
                }\r
                }\r
            </div>\r
            <mat-menu #sessionMenu="matMenu" class="session-menu" xPosition="before">\r
                <div class="header" (click)="$event.stopPropagation()">\r
                    <span>Select All</span>\r
                    <mat-checkbox color="primary" [disableRipple]="true" [indeterminate]="isIndeterminate()"\r
                        [checked]="isAllChecked()" (change)="toggleAll($event)"></mat-checkbox>\r
                </div>\r
                <div style="max-height: 200px;overflow-y: auto;">\r
                    @for (session of sessionList; track session; let index = $index) {\r
                    <button mat-menu-item (click)="$event.stopPropagation()">\r
                        <mat-checkbox [checked]="session?.selected" (change)="getSelectedSess($event, index)"\r
                            color="primary">\r
                            <p class="body m-0">{{ session.session_id }}</p>\r
                        </mat-checkbox>\r
                    </button>\r
                    }\r
                </div>\r
            </mat-menu>\r
        </div>\r
        <div class="footer">\r
            <button class="cancel" type="button" (click)="clearAll()">Clear All</button>\r
            <button class="create d-flex align-items-center" type="button" (click)="Create()"\r
                [disabled]="!disabled_create()">\r
                <img src="../../../assets/icons/generatebtnstar.svg" alt="">Go</button>\r
        </div>\r
    </div>\r
</ng-template>\r
\r
<div #highlightboxWrapper class="highlightboxWrapper">\r
    <div class="toolBar d-flex align-items-center justify-content-between">\r
        <span class="errorTag caption-bold">Clarity</span>\r
        <div class="paginationControl d-flex align-items-center">\r
            <div class="count body">{{this.showIndex + 1}}<span class="highlightedCount body">/{{totalError}}</span>\r
            </div>\r
            <div class="control">\r
                <button class="controlBtn" (click)="prevError()">\r
                    <img src="../../../assets/icons/arrow-square-left.svg" />\r
                </button>\r
                <button class="controlBtn" (click)="nextError()">\r
                    <img src="../../../assets/icons/arrow-square-right.svg" />\r
                </button>\r
            </div>\r
        </div>\r
        <button class="dismissbtn btn d-flex align-items-center" (click)="hideSuggestionBox()">\r
            <img src="../../../assets/icons/close-circle.svg" class="me-2" />\r
            <!-- <p class="dismiss-text body m-0">Dismiss</p> -->\r
        </button>\r
    </div>\r
    <div class="errorBody">\r
        <p class="body-medium errorText m-0"></p>\r
        <p class="body-medium correctText m-0"></p>\r
    </div>\r
\r
    <div class="actionWrapper">\r
        <input type="text" name="changeSentence" id="changeSentence" class="changesentenceControl body"\r
            placeholder="Change the sentence">\r
        <button class="changeCta" (click)="updateTranscriptWithCorrection()">\r
            <img src="../../../assets/icons/dr-home/patient-session/Vector.svg" alt="">\r
        </button>\r
    </div>\r
</div>\r
\r
\r
<ng-template #editPatientModal>\r
    <app-patient-form [componentType]="'ModalForm'" [patientDetails]="patientData"\r
        (emitPatientDetails)="updatePatientDetails($event)"></app-patient-form>\r
</ng-template>\r
\r
<ng-template #openAddNote let-message>\r
    <div class="add-notes">\r
        <div class="header">\r
            <div class="doctor">\r
                <div class="">\r
                    <h3>Add Note</h3>\r
                </div>\r
            </div>\r
            <div style="display: flex; gap: 16px; margin-bottom: 12px;">\r
                <div class="delete">\r
                    <img src="../../../assets/icons/close.svg" alt="trash" (click)="close()" matTooltip="Remove Notes">\r
                </div>\r
            </div>\r
        </div>\r
        <mat-form-field class="custom-form-field w-100 p-0" color="primary">\r
            <mat-label> Add Note</mat-label>\r
            <textarea name="add-doctor" id="add-doctor" class="formControl addnotesPlaceholder custom-scroll"\r
                [(ngModel)]="currentNote" (input)="getNotesvalue($event)" #addNote placeholder="Type your note here...."\r
                matInput>\r
          </textarea>\r
        </mat-form-field>\r
        <div class="d-flex justify-content-end align-items-center gap-3 mt-2">\r
            <button class="cancel" type="button" (click)="close()">Cancel</button>\r
            <button class="savebtn" type="button" (click)="addNotes()"\r
                [disabled]="currentNote ? false :true">Save</button>\r
        </div>\r
\r
    </div>\r
</ng-template>`;var te=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.note-value .add-notes .savebtn,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium,.note-value .add-notes .savebtn{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.dr-home{background-color:#fff}.dr-home .dr-patient-session{border-radius:12px;padding:24px;background-color:#f2f0f4;height:calc(100vh - 110px);position:relative}.dr-toolbar{position:absolute;bottom:12px;left:50%;transform:translate(-50%)}.dr-toolbar .footerToolbar{padding:4px 8px;border-radius:8px;background-color:#fff;box-shadow:0 6px 12px #00000021;border:1px solid #e3dfe7;gap:6px;display:flex}.dr-toolbar .footerToolbar .toolbarButton{all:unset;padding:6px 8px;cursor:pointer;transition:all ease .5s;border-radius:4px}.dr-toolbar .footerToolbar .toolbarButton:hover{background-color:#b9b9b94d}.dr-toolbar .footerToolbar .active{background-color:#592de8}.dr-toolbar .footerToolbar .active:hover{background-color:#4b1ce6}.dr-toolbar .create-summary{box-shadow:0 17px 33px -2px #00000024;border:2px solid #827198;padding:8px;border-radius:8px;background-color:#fff}.dr-toolbar .create-summary .header{display:flex;justify-content:space-between;align-items:center}.dr-toolbar .create-summary .header .name{font-family:Poppins;font-size:18px;font-weight:400;line-height:27px;text-align:left;color:#a5666c}.dr-toolbar .create-summary .header .cancel{padding:0;border-radius:4px;border:none;transition:all ease .5s}.dr-toolbar .create-summary .header .cancel:hover{background:#8080801c}.dr-toolbar .create-summary .sure p{font-family:Poppins;font-size:14px;font-weight:400;line-height:23.8px;text-align:left;color:#2b2532;margin:16px 0}.dr-toolbar .create-summary .template-selection .session,.dr-toolbar .create-summary .template-selection .template{display:flex;align-items:center;justify-content:space-between}.dr-toolbar .create-summary .template-selection .session .name,.dr-toolbar .create-summary .template-selection .template .name{font-size:14px;font-weight:500;color:#4b26d2}.dr-toolbar .create-summary .template-selection .session .add-btn,.dr-toolbar .create-summary .template-selection .template .add-btn{font-size:12px;font-weight:500;line-height:18px;letter-spacing:.5px;border-radius:8px;padding:6px 10px;display:flex;background-color:#f2f0f4;border:none;transition:all ease .5s}.dr-toolbar .create-summary .template-selection .session .add-btn:hover,.dr-toolbar .create-summary .template-selection .template .add-btn:hover{background-color:#592de8;color:#fff}.dr-toolbar .create-summary .template-selection .template{margin-bottom:8px}.dr-toolbar .create-summary .template-selection .selected-templete,.dr-toolbar .create-summary .template-selection .selected-session{gap:4px;display:flex;margin:8px 0;flex-wrap:wrap}.dr-toolbar .create-summary .template-selection .selected-templete .item,.dr-toolbar .create-summary .template-selection .selected-session .item{display:flex;align-items:center;justify-content:space-between;white-space:nowrap;background-color:#fcfcfd;border:1px solid #dbd6e1;padding:4px 12px;border-radius:64px;width:fit-content}.dr-toolbar .create-summary .template-selection .selected-templete .item img,.dr-toolbar .create-summary .template-selection .selected-session .item img{cursor:pointer}.dr-toolbar .create-summary .footer{display:flex;gap:10px;justify-content:flex-end;margin-top:8px}.dr-toolbar .create-summary .footer .cancel{background:transparent;padding:8px 20px;border-radius:8px;border:none;font-size:14px;font-weight:500;line-height:23.8px;color:#4121b3}.dr-toolbar .create-summary .footer .create{background:#4121b3;padding:8px 20px;border-radius:8px;border:none;color:#fff}::ng-deep .session-menu .header{padding:0 12px;display:flex;align-items:center;justify-content:space-between}::ng-deep .session-menu .header span{font-size:12px;font-weight:500;color:#a5666c}.templeteList{height:200px;overflow-y:auto}.create-summary-model .header{display:flex;align-items:center;justify-content:space-between;padding:16px 8px 8px 16px;border-bottom:1px solid #e3dfe7;margin-bottom:16px}.create-summary-model .header .name{font-family:Poppins;font-size:18px;font-weight:500;line-height:27px;text-align:left;color:#000}.create-summary-model .header .cancel{padding:0;border-radius:50%;background-color:transparent;border:none;transition:all ease .5s}.create-summary-model .header .cancel:hover{background-color:#00000014}.create-summary-model .template-selection{padding:0 16px}.create-summary-model .template-selection .session,.create-summary-model .template-selection .template,.create-summary-model .dr-toolbar .create-summary .template-selection .template,.dr-toolbar .create-summary .create-summary-model .template-selection .template{display:flex;align-items:center;justify-content:space-between}.create-summary-model .template-selection .session .name,.create-summary-model .template-selection .template .name{font-size:14px;font-weight:500;color:#4b26d2}.create-summary-model .template-selection .session .add-btn,.create-summary-model .template-selection .template .add-btn{font-size:12px;font-weight:500;line-height:18px;letter-spacing:.5px;border-radius:8px;padding:6px 10px;display:flex;background-color:#f2f0f4;border:none;transition:all ease .5s}.create-summary-model .template-selection .session .add-btn:hover,.create-summary-model .template-selection .template .add-btn:hover{background-color:#592de8;color:#fff}.create-summary-model .template-selection .template{margin-bottom:8px}.create-summary-model .template-selection .selected-templete,.create-summary-model .template-selection .selected-session,.create-summary-model .dr-toolbar .create-summary .template-selection .selected-session,.dr-toolbar .create-summary .create-summary-model .template-selection .selected-session{gap:4px;display:flex;margin:8px 0;flex-wrap:wrap}.create-summary-model .template-selection .selected-templete .item,.create-summary-model .template-selection .selected-session .item{display:flex;align-items:center;justify-content:space-between;white-space:nowrap;background-color:#fcfcfd;border:1px solid #dbd6e1;padding:4px 12px;border-radius:64px;width:fit-content}.create-summary-model .template-selection .selected-templete .item img,.create-summary-model .template-selection .selected-session .item img{cursor:pointer}.create-summary-model .sure{padding:0 16px}.create-summary-model .sure p{font-family:Poppins;font-size:14px;font-weight:400;line-height:23.8px;text-align:left;color:#2b2532}.create-summary-model .footer{display:flex;align-items:center;justify-content:flex-end;padding:8px;gap:8px;border-top:1px solid #e3dfe7}.create-summary-model .footer .cancel{font-family:Poppins;font-size:14px;font-weight:600;line-height:23.8px;text-align:left;color:#4121b3;border:none;background-color:transparent}.create-summary-model .footer .create{padding:8px 16px;border-radius:8px;background-color:#4121b3;color:#fff;gap:8px;border:none}.patient-session-summary{background-color:#fff;height:100%;border-radius:8px;display:flex}.patient-session-summary .session-summary{flex:1 0 50%;border-right:1px solid #e3dfe7}.patient-session-summary .session-summary .upper-heading{border-bottom:1px solid #e3dfe7}.patient-session-summary .session-summary .upper-heading h1{font-size:1.8rem;font-weight:500;text-align:left;color:#a5666c;padding:12px 24px}.patient-session-summary .session-summary .upper-heading .transcriptActionWrapper{border-left:1px solid #e3dfe7;padding:12px 24px}.patient-session-summary .session-summary .upper-heading .transcriptActionWrapper button{display:flex;align-items:center;justify-content:center}.patient-session-summary .session-summary .upper-heading .transcriptActionWrapper button p{margin-right:24px;color:#a5666c}.patient-session-summary .session-summary .lower-heading{border-bottom:1px solid #e3dfe7;display:flex;justify-content:space-between;padding:12px 8px;align-items:center}.patient-session-summary .session-summary .lower-heading .summarySelectWrapper{position:relative}.patient-session-summary .session-summary .lower-heading .summarySelectWrapper mat-hint{position:absolute;bottom:4px;left:16px;font-size:1rem;font-weight:400;line-height:15px;letter-spacing:.5px;color:#2b2532}.patient-session-summary .session-summary .lower-heading .summarySelectWrapper .count{position:absolute;background-color:#df3529;font-size:1rem;font-weight:700;color:#fff;padding:1px 5px 0;border-radius:50%;top:-9px;right:-9px}.patient-session-summary .session-summary .lower-heading .summary-btn{display:flex;gap:4px}.patient-session-summary .session-summary .lower-heading .summary-btn .action-btn{border-radius:8px;padding:4px 6px;background-color:#faf9fb;border:none;transition:all ease .5s}.patient-session-summary .session-summary .lower-heading .summary-btn .action-btn:hover{background-color:#f6ecff}.patient-session-summary .session-summary .optionList{padding:16px;list-style:none}.patient-session-summary .session-summary .optionList .optionlistItem{padding-bottom:8px}.patient-session-summary .session-summary .optionList .optionlistItem .optioncta{font-family:Poppins;font-size:1.4rem;font-weight:500;line-height:23.8px;color:#4b26d2;text-align:left;border:none;background:transparent}.patient-session-summary .session-summary .summary-value{height:50vh}.patient-session-summary .session-summary .summary-value .summary_data{border:none;resize:none;padding:16px;border-radius:8px;background-color:#fff;font-size:1.4rem;font-weight:400}.patient-session-summary .session-summary .icd-code-value,.patient-session-summary .session-summary .cpt-code-value{padding:16px;border-radius:8px;background-color:#fff}.patient-session-summary .session-transcript{flex:1 0 50%}.patient-session-summary .session-transcript .upper-heading{border-bottom:1px solid #e3dfe7}.patient-session-summary .session-transcript .upper-heading h1{font-size:1.8rem;font-weight:500;text-align:left;color:#a5666c;padding:12px 24px}.patient-session-summary .session-transcript .upper-heading .action_btn{border:none;padding:0;background-color:transparent}.patient-session-summary .session-transcript .lower-heading{border-bottom:1px solid #e3dfe7;display:flex;flex-wrap:wrap;justify-content:space-between;padding:12px 8px;align-items:center}.patient-session-summary .session-transcript .lower-heading .sessionSelectWrapper{position:relative}.patient-session-summary .session-transcript .lower-heading .sessionSelectWrapper mat-hint{position:absolute;bottom:4px;left:16px;font-size:1rem;font-weight:400;line-height:15px;letter-spacing:.5px;color:#2b2532}.patient-session-summary .session-transcript .lower-heading .sessionSelectWrapper .count{position:absolute;background-color:#df3529;font-size:1rem;font-weight:700;color:#fff;padding:1px 5px 0;border-radius:50%;top:-9px;right:-9px}.patient-session-summary .session-transcript .lower-heading .transcriptControlWrapper{display:flex;align-items:center;padding:12px 24px}.patient-session-summary .session-transcript .lower-heading .transcriptControlWrapper .audioWrapper{padding-right:12px;border-right:1px solid #e3dfe7;margin-right:12px}.patient-session-summary .session-transcript .lower-heading .transcriptControlWrapper .transcriptBtn{padding:8px 18px;border-radius:64px;border:1px solid #EAE7EE;color:#000}.patient-session-summary .session-transcript .lower-heading .transcriptControlWrapper .transcriptBtn.active{background-color:#554864;border:1px solid #554864;color:#fff}.patient-session-summary .session-transcript .lower-heading .transcriptControlWrapper .transcriptBtn:first-child{margin-right:6px}.patient-session-summary .session-transcript .lower-heading .transcriptControlWrapper .transcriptBtn:last-child{margin-left:6px}.patient-session-summary .session-transcript .show-transcript .contentbody{padding:24px;height:100%}.patient-session-summary .session-transcript .show-transcript .contentbody .title{color:#a5666c}.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes{border:1px solid #eae7ee;border-radius:8px;padding:12px;background-color:#faf9fb}.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .header{display:flex;align-items:center;justify-content:space-between}.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .header .doctor{display:flex;margin-bottom:12px;gap:8px}.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .header .doctor img{width:24px;height:24px;border-radius:50%;object-fit:fill}.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .header .doctor .name{font-family:Poppins;font-size:1.2rem;font-weight:500;line-height:18px;letter-spacing:.5px;text-align:left;color:#a5666c}.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .header .delete img{cursor:pointer}.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes textarea{width:100%;font-family:Poppins;font-size:1.4rem;font-weight:400;line-height:23.8px;text-align:left;color:#2b2532;padding:8px;border:1px solid #eae7ee;border-radius:4px;background-color:#faf9fb;outline:none;min-height:100px}.patient-session-summary .session-transcript .show-transcript .contentbody .add-notes .time{font-family:Poppins;font-size:1rem;font-weight:400;line-height:15px;letter-spacing:.5px;text-align:left;color:#554864;margin:0}.patient-session-summary .session-transcript .show-transcript .contentbody .doctorPatientConversation{list-style:none}.patient-session-summary .session-transcript .optionList{padding:16px;list-style:none}.patient-session-summary .session-transcript .optionList .optionlistItem{padding-bottom:8px}.patient-session-summary .session-transcript .optionList .optionlistItem .optioncta{font-family:Poppins;font-size:1.4rem;font-weight:500;line-height:23.8px;color:#4b26d2;text-align:left;border:none;background:transparent}.patient-session-summary .session-transcript .optionList .optionlistItem .optioncta:disabled{color:#c4c4c4}::ng-deep mat-form-field .mat-mdc-text-field-wrapper{height:55px!important}::ng-deep mat-form-field .mat-mdc-form-field-infix{padding:8px 0!important;width:220px!important}::ng-deep mat-form-field mat-select{color:#a5666c!important;font-size:1.8rem!important;font-weight:500!important}.note-value{padding:16px;border-radius:8px}.note-value .add-notes{border:1px solid #eae7ee;border-radius:8px;padding:12px;background-color:#faf9fb;margin:16px 0}.note-value .add-notes .header{display:flex;align-items:center;justify-content:space-between}.note-value .add-notes .header .doctor{display:flex;margin-bottom:12px;gap:8px}.note-value .add-notes .header .doctor img{width:24px;height:24px;border-radius:50%;object-fit:fill}.note-value .add-notes .header .doctor .name{font-family:Poppins;font-size:1.2rem;font-weight:500;line-height:18px;letter-spacing:.5px;text-align:left;color:#a5666c}.note-value .add-notes .header .delete img,.note-value .add-notes .header .copy img,.note-value .add-notes .header .edit img{cursor:pointer}.note-value .add-notes textarea{width:100%;font-family:Poppins;font-size:1.4rem;font-weight:400;line-height:23.8px;text-align:left;color:#2b2532;padding:8px;border:1px solid #eae7ee;border-radius:4px;background-color:#faf9fb;outline:none;min-height:100px}.note-value .add-notes .time{font-family:Poppins;font-size:1rem;font-weight:400;line-height:15px;letter-spacing:.5px;text-align:left;color:#554864;margin:0}.note-value .add-notes .savebtn{border:none;background-color:#4121b3;color:#fff;border-radius:8px;margin-top:4px;display:block;margin-left:auto}.collapse_btn{position:absolute;right:-18px;top:50%;transform:translate(-50%);background-color:#4121b3;color:#fff;height:54px;width:18px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:600;border-top-right-radius:8px;border-bottom-right-radius:8px;border:none}.add-notes{border:1px solid #eae7ee;border-radius:8px;padding:12px;background-color:#faf9fb}.add-notes .header{display:flex;align-items:center;justify-content:space-between}.add-notes .header .doctor{display:flex;margin-bottom:12px;gap:8px}.add-notes .header .doctor img{width:24px;height:24px;border-radius:50%;object-fit:fill}.add-notes .header .doctor .name{font-family:Poppins;font-size:1.2rem;font-weight:500;line-height:18px;letter-spacing:.5px;text-align:left;color:#a5666c}.add-notes .header .delete img{cursor:pointer}.add-notes textarea{width:100%;font-family:Poppins;font-size:1.4rem;font-weight:400;line-height:23.8px;text-align:left;color:#2b2532;padding:8px;border:1px solid #eae7ee;border-radius:4px;background-color:#faf9fb;outline:none;min-height:100px}.add-notes .time{font-family:Poppins;font-size:1rem;font-weight:400;line-height:15px;letter-spacing:.5px;text-align:left;color:#554864;margin:0}.addnotesPlaceholder{padding:16px 0 0}.savebtn{background:#4121b3;padding:8px 20px;border-radius:8px;border:none;color:#fff;font-size:14px;font-weight:500;line-height:23.8px}.cancel{background:transparent;padding:8px 16px;border-radius:8px;border:none;font-size:14px;font-weight:500;line-height:23.8px;color:#4121b3}.custom-form-field{height:150px!important}.note-timestamp{font-size:12px;color:#9e9e9e}.note-actions{display:flex;gap:14px}.note-body p{color:#554864;font-size:1.4rem;font-weight:500}.add-notes textarea{border:none;padding:12px 0 0;margin-top:22px;resize:none}
`;var ie=`<div class="dr-patient-profile">\r
    @if(patientData){\r
    <div class="patient-profile">\r
        <div class="pic">\r
            <span class="font24-500">{{(patientData?.name?patientData?.name:'N A') | initials}}</span>\r
        </div>\r
        <div class="name" [matTooltip]="patientData?.name && patientData?.name">\r
            <p class="patientName">{{patientData?.name?patientData?.name:'Patient Name'}}</p>\r
        </div>\r
        <div class="p-id">\r
            <p class="gender">{{patientData?.gender? (patientData?.gender | titlecase):'Gender'}},{{patientData?.age?patientData?.age:'0'}} Years, {{patientData?.state}}</p> \r
            <p class="ids">ID: {{patientData?.patient_id?patientData?.patient_id:'--'}}</p>\r
        </div>\r
        <div class="meta-data">\r
            <div class="meta">\r
                <div class="meta-name"><span>Blood</span></div>\r
                <div class="meta-value"><span>{{patientData?.blood?patientData?.blood:'--'}}</span></div>\r
            </div>\r
            <div class="meta">\r
                <div class="meta-name"><span>Height</span></div>\r
                <div class="meta-value"><span>{{patientData?.height?patientData?.height:'-- '}}cm</span></div>\r
            </div>\r
            <div class="meta">\r
                <div class="meta-name"><span>Weight</span></div>\r
                <div class="meta-value"><span>{{patientData?.weight?patientData?.weight:'-- '}}kg</span></div>\r
            </div>\r
\r
        </div>\r
        <button class="btn editCtaButton" id="editPatientDetails" (click)="showEditForm()">\r
            <img src="../../../assets/icons/edit.svg" alt="editIcon" />\r
        </button>\r
    </div>\r
    }\r
\r
    <div class="consultation">\r
        <div class="heading">\r
            <div class="co-title">Consultation(s)</div>\r
            @if (consultationData?.length>3) {\r
            <div class="co-title1" (click)="showConsultationModel('show_all', 'show_all')">Show all</div>\r
            }\r
        </div>\r
        <div class="consultation-list">\r
            @if (consultationData.length) {\r
            @for (consultation of consultationData; track consultation; let i = $index;) {\r
            <div class="co-list" [ngClass]="consultation.id===activeConsultation?'co-active':''"\r
                (click)="getConsultation(consultation, i, 'consultationCard')">\r
                <div class="co-date">\r
                    <span class="date">{{consultation?.created_at | date:'dd/MM/YYYY'}}</span>\r
                    @if (i===0) {\r
                    <span class="status-icon"></span>\r
                    }\r
                </div>\r
                <div class="co-name">{{consultation?.title}}</div>\r
            </div>\r
            }\r
            }@else {\r
            <div class="co-list co-active">\r
                <div class="co-date">\r
                    <span class="date">Date</span>\r
                </div>\r
                <div class="co-name">Consultation</div>\r
            </div>\r
            }\r
\r
        </div>\r
    </div>\r
\r
    <div class="doctor-profile custom-scroll">\r
\r
        <div class="profile-pic">\r
            <div class="pic">\r
                <span class="body-medium">{{(doctorData?.name?doctorData?.name:'N A') | initials}}</span>\r
            </div>\r
            <div class="profile">\r
                <p class="dr-name">{{doctorData?.name?doctorData?.name:'Doctor Name'}}</p>\r
                <p class="dr-spaciality">\r
                    @if (doctorData?.spaciality?.length) {\r
                    @for (spaciality of doctorData?.spaciality; track $index;let last = $last) {\r
                    <span>{{spaciality?.name?spaciality?.name:'---'}}{{last?'':','}} </span>\r
                    }\r
                    }@else {\r
                    <span>---</span>\r
                    }\r
                </p>\r
            </div>\r
        </div>\r
\r
        <p class="patient-type">Patient type</p>\r
        <div class="patient-type-list type-list-data">\r
            <span class="type-list chip-style">{{doctorData?.patient_type !== 'Not Defined' ?\r
                doctorData?.patient_type:'---'}}</span>\r
        </div>\r
\r
\r
        <p class="symptoms-type">Symptoms</p>\r
        <div class="symptoms-type-list type-list-data">\r
            @if (symptomsArray && symptomsArray.length) {\r
            @for (item of symptomsArray; track $index) {\r
            <span class="type-list chip-style">{{item}}</span>\r
            }\r
            }@else {\r
            <span class="type-list chip-style">---</span>\r
            }\r
        </div>\r
\r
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
\r
    </div>\r
    <!-- @if(policyEnrolledData){\r
    <div class="policy-enrolled">\r
        <div class="heading">\r
            <div class="en-title">Policy Enrolled</div>\r
        </div>\r
        <div class="policy-enrolled-data">\r
            <div class="pic"><img [src]="policyEnrolledData?.pic" [alt]="policyEnrolledData?.name"></div>\r
            <div class="detail-data">\r
                <div class="name"><span>{{policyEnrolledData?.name}}</span></div>\r
                <div class="type">{{policyEnrolledData?.type}}</div>\r
                <div class="validity">Validity: {{policyEnrolledData?.validity}}</div>\r
            </div>\r
            <div class="price">{{policyEnrolledData?.price}}</div>\r
        </div>\r
    </div>\r
    } -->\r
</div>`;var se=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.dr-patient-profile .patient-profile{background-color:#f2f0f4;border-radius:12px;padding:24px;position:relative}.dr-patient-profile .patient-profile .pic{width:fit-content;top:-38px;position:absolute;right:40%}.dr-patient-profile .patient-profile .pic span{width:75px;height:75px;display:block;border-radius:50%;border:2px solid #fff;display:flex;align-items:center;justify-content:center;color:#fff;background:linear-gradient(#271465,#bca1f4)}.dr-patient-profile .patient-profile .editCtaButton{position:absolute;top:24px;right:24px;z-index:999}.dr-patient-profile .patient-profile .name{overflow:hidden}.dr-patient-profile .patient-profile .name .patientName{text-align:center;margin-top:16px;font-size:1.8rem;font-weight:500;color:#000;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.dr-patient-profile .patient-profile .p-id{color:#554864;font-size:1.2rem;font-weight:400;text-align:center}.dr-patient-profile .patient-profile .p-id .gender,.dr-patient-profile .patient-profile .p-id .ids{margin:0}.dr-patient-profile .patient-profile .meta-data{display:flex;gap:10px;margin-top:12px;justify-content:center}.dr-patient-profile .patient-profile .meta-data .meta{padding:10px;width:110px;border-radius:12px;background-color:#fff}.dr-patient-profile .patient-profile .meta-data .meta .meta-name{font-size:1.2rem;font-weight:500;letter-spacing:.5px;line-height:18px}.dr-patient-profile .patient-profile .meta-data .meta .meta-value{font-size:1.8rem;font-weight:500;line-height:27px}.dr-patient-profile .consultation{margin-top:20px}.dr-patient-profile .consultation .heading{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.dr-patient-profile .consultation .heading .co-title{color:#a5666c;font-size:1.2rem;font-weight:700;line-height:18px;letter-spacing:.5px}.dr-patient-profile .consultation .heading .co-title1{font-family:Poppins;font-size:1.2rem;font-weight:500;line-height:18px;letter-spacing:.5px;text-align:left;color:#592de8;cursor:pointer}.dr-patient-profile .consultation .heading .co-info{cursor:pointer}.dr-patient-profile .consultation .consultation-list{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px}.dr-patient-profile .consultation .consultation-list::-webkit-scrollbar-track{background:#f2f0f4}.dr-patient-profile .consultation .consultation-list::-webkit-scrollbar-thumb{background:#888;border-radius:12px}.dr-patient-profile .consultation .consultation-list::-webkit-scrollbar-thumb:hover{background:#555;cursor:pointer}.dr-patient-profile .consultation .consultation-list::-webkit-scrollbar{width:12px;height:6px}.dr-patient-profile .consultation .consultation-list .co-list{cursor:pointer;border:1px solid #EAE7EE;padding:12px 10px;border-radius:12px;min-width:180px}.dr-patient-profile .consultation .consultation-list .co-list .co-date{display:flex;align-items:flex-start;justify-content:space-between}.dr-patient-profile .consultation .consultation-list .co-list .co-date .date{font-size:1.2rem;font-weight:400;letter-spacing:.5px;line-height:18px}.dr-patient-profile .consultation .consultation-list .co-list .co-date .status-icon{background-color:#95e848;width:8px;height:8px;display:block;border-radius:50%;border:1px solid #fff}.dr-patient-profile .consultation .consultation-list .co-list .co-name{font-size:1.4rem;font-weight:500;line-height:24px}.dr-patient-profile .consultation .consultation-list .co-list .co-value{font-size:1.2rem;font-weight:500;line-height:18px;letter-spacing:.5px;color:#554864}.dr-patient-profile .consultation .consultation-list .co-active{background-color:#4121b3;color:#fff!important}.dr-patient-profile .consultation .consultation-list .co-active .co-value{color:#fff!important}.dr-patient-profile .doctor-profile{margin-top:18px;background-color:#f2f0f4;border-radius:12px;padding:24px;max-height:336px;overflow-y:auto}.dr-patient-profile .doctor-profile .profile-pic{display:flex;align-items:center;gap:8px;margin-bottom:20px}.dr-patient-profile .doctor-profile .profile-pic .pic span{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;border:1px solid #fff;background:linear-gradient(#d7a6e3,#a494f2,#592de8);background:linear-gradient(163deg,#d7a6e3,#a494f2 23%,#592de8 94%)}.dr-patient-profile .doctor-profile .profile-pic .profile .dr-name{margin:0;font-size:1.4rem;font-weight:500}.dr-patient-profile .doctor-profile .profile-pic .profile .dr-spaciality{margin:0;font-size:1.2rem;font-weight:400;line-height:24px;letter-spacing:.5px}.dr-patient-profile .doctor-profile .patient-type,.dr-patient-profile .doctor-profile .medication-type,.dr-patient-profile .doctor-profile .symptoms-type{font-size:1.2rem;font-weight:500;line-height:18px;letter-spacing:.5px;margin-bottom:12px}.dr-patient-profile .doctor-profile .patient-type-list .type-list{border-color:#ddb035;background-color:#fcecb2}.dr-patient-profile .doctor-profile .symptoms-type-list .type-list{border-color:#f5c6c5;background-color:#fae4e4}.dr-patient-profile .doctor-profile .medication-type-list .type-list{border-color:#a1d1f9;background-color:#e9f4fe}.dr-patient-profile .policy-enrolled{margin-top:20px}.dr-patient-profile .policy-enrolled .heading{margin-bottom:12px}.dr-patient-profile .policy-enrolled .heading .en-title{color:#a5666c;font-size:1.2rem;font-weight:700;line-height:18px;letter-spacing:.5px}.dr-patient-profile .policy-enrolled .policy-enrolled-data{background-color:#f2f0f4;border-radius:12px;padding:24px;display:flex;align-items:center;justify-content:space-between}.dr-patient-profile .policy-enrolled .policy-enrolled-data .pic img{width:50px;height:50px;border-radius:50%;border:1px solid #fff}.dr-patient-profile .policy-enrolled .policy-enrolled-data .detail-data .name{display:flex}.dr-patient-profile .policy-enrolled .policy-enrolled-data .detail-data .name span{flex:1;overflow:hidden;text-overflow:ellipsis;margin-right:8px;white-space:nowrap;font-size:1.4rem;font-weight:500;max-width:220px;color:#000}.dr-patient-profile .policy-enrolled .policy-enrolled-data .detail-data .type{font-size:1.2rem;font-weight:400;line-height:18px;letter-spacing:.5px;color:#4b26d2}.dr-patient-profile .policy-enrolled .policy-enrolled-data .detail-data .validity{font-size:1.2rem;font-weight:400;line-height:18px;letter-spacing:.5px}.dr-patient-profile .policy-enrolled .policy-enrolled-data .price{font-size:1.8rem;font-weight:700;line-height:27px;text-align:right}.chip-style{border:1px solid;border-radius:64px;padding:8px 18px;font-size:1.2rem}.chip-style span{font-weight:500;line-height:18px;letter-spacing:.5px}.type-list-data{margin-bottom:18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-start;gap:8px}
`;var A=class{constructor(){this.policyEnrolledData={pic:"assets/image/profile/drprofile.jpg",name:"One Medical - Primary healthcare",type:"Cedars Sinai",validity:"06 Aug, 2024",price:"$10.4"},this.conversationService=d(C),this.encryptionService=d(z),this.modalService=d(S),this.commonService=d(I),this.router=d(U),this.destroy$=new v,this.dateOptions={weekday:"short",year:"numeric",month:"short",day:"numeric"},this.consultationData=[],this.symptomsArray=[],this.showDetail=new T,this.showEditPatientForm=new T(!1)}ngOnChanges(e){this.activeConsultation=this.consultationData[0]?.id}ngOnInit(){this.activeConsultation=+this.encryptionService.getDecryptedData("last_consultation_id")}getConsultation(e,t,i){let s=this.encryptionService.encrypt(e?.id);localStorage.setItem("last_consultation_id",s),this.activeConsultation=e.id,this.conversationService.getAllConsultationDetail(e.id).pipe(p(this.destroy$)).subscribe(o=>{if(o&&o.status===200){this.showDetail.emit(o?.data);let a=this.encryptionService.encrypt(o?.data?.sessions[0]?.id);localStorage.setItem("last_session_modal_id",a)}})}showConsultationModel(e,t){this.modalService.open(Q,{width:"80vw",height:"80vh",disableClose:!0,data:{modalType:t,data:e}}).afterClosed().pipe(p(this.destroy$)).subscribe(s=>{s&&(this.activeConsultation=s?.data?.id,this.showDetail.emit(s?.data))})}showEditForm(){this.showEditPatientForm.emit(!0)}ngOnDestroy(){this.destroy$.next(),this.destroy$.complete()}static{this.propDecorators={patientData:[{type:b}],consultationData:[{type:b}],doctorData:[{type:b}],symptomsArray:[{type:b}],showDetail:[{type:k}],showEditPatientForm:[{type:k}]}}};A=x([w({selector:"dr-patient-profile",standalone:!0,imports:[_,J],template:ie,styles:[se]})],A);var oe=`@if(startRecord){\r
<div class="record-page">\r
    <div class="frame"><img src="assets/icons/dr-home/patient-session/frame-view.png" alt="frame"></div>\r
    <div class="dr-tile">Hello Doctor, you\u2019re all set to start a new session</div>\r
    <div class="dr-description mb-3">You can record the conversation or upload a pre-recorded session.</div>\r
    @if (uploadedFile) {\r
    <div class="dr-file-uploaded">\r
        <div class="file-data">\r
            <div class="file">\r
                <div class="name-size">\r
                    <span class="name">{{uploadedFile?.name}}</span>\r
                    @if (uploadProgress==100) {\r
                    <span class="size">{{(uploadedFile?.size / (1024 * 1024)).toFixed(2)}}mb</span>\r
                    }@else {\r
                    <span class="size">{{(uploadedSize / (1024 * 1024)).toFixed(2)}} of {{(uploadedFile?.size / (1024 *\r
                        1024)).toFixed(2)}}mb</span>\r
                    }\r
                </div>\r
                <div class="progress">\r
                    <mat-progress-bar mode="determinate" [value]="uploadProgress"></mat-progress-bar>\r
                </div>\r
            </div>\r
            <div class="delete">\r
                <img src="assets/icons/dr-home/patient-session/trash.svg" alt="trash" (click)="deleteFile()">\r
            </div>\r
        </div>\r
        <button class="upload btn">\r
            @if (uploadProgress==100) {\r
            <img src="assets/icons/dr-home/patient-session/Vector.svg" alt="Vector" (click)="goTonext()">\r
            }@else {\r
            <img src="assets/icons/dr-home/patient-session/Vector1.svg" alt="Vector1">\r
            }\r
        </button>\r
    </div>\r
    @if(downloadBackupURL){\r
    <div class="downaloadAbleLink">\r
        <a [href]="downloadBackupURL" download>\r
            <img src="../../../assets/icons/Audio-download.svg" />Download Audio\r
        </a>\r
    </div>\r
    }\r
    }@else {\r
\r
    <!-- <div class="d-flex align-items-center gap-4">\r
        <mat-label class="mr-4">Does the patient participate in the conversation ?</mat-label>\r
        <div class="button r" id="button-1">\r
          <input type="checkbox" class="checkbox" (change)="selectConversation($event)" />\r
          <div class="knobs"></div>\r
          <div class="layer"></div>\r
        </div>\r
    </div> -->\r
    <div class="dr-record-btn"><img src="assets/icons/dr-home/patient-session/Frame.svg" alt="Frame"\r
            (click)="startRecording()"></div>\r
    <div class="dr-file" (click)="showConsenModal()">\r
        <input type="file" id="recorded_file" #audioControl (change)="onFileSelected($event)">\r
        <label>\r
            <img src="assets/icons/dr-home/patient-session/paperclip.svg" alt="paperclip">\r
            <span>Upload File</span>\r
        </label>\r
    </div>\r
    @if(downloadBackupURL){\r
    <div class="downaloadAbleLink">\r
        <a [href]="downloadBackupURL" download>\r
            <img src="../../../assets/icons/Audio-download.svg" />Download Audio\r
        </a>\r
    </div>\r
    }\r
    <!--  -->\r
    }\r
</div>\r
}\r
\r
@if(!startRecord){\r
<div class="record-started-page">\r
    <div class="frame">\r
        <div class="audio_wave"><img src="assets/icons/dr-home/patient-session/audio_wave.png" alt="audio_wave"></div>\r
        <div class="wave"><img src="assets/icons/dr-home/patient-session/wave.png" alt="wave"></div>\r
    </div>\r
    <div class="timing-status">\r
        <div class="timing">{{recordingService.displayTime || '00:00'}}</div>\r
        <div class="status">Recording session</div>\r
    </div>\r
    <div class="action-btn">\r
        <div class="pause"><img (click)="recordingService.isPaused ? resumeRec(): pauseRec()"\r
                [src]=" recordingService.isPaused ? 'assets/icons/dr-home/patient-session/play.svg':'assets/icons/dr-home/patient-session/pause.svg'"\r
                alt="pause">\r
        </div>\r
        <div class="stop"><img (click)="stopRec()" src="assets/icons/dr-home/patient-session/stop.svg" alt="stop"></div>\r
    </div>\r
</div>\r
}\r
\r
<ng-template #PatientConsentModel>\r
    <div class="patient-consent">\r
        <div class="heading">\r
            <div class="title">Session Type</div>\r
            <div class="close-btn"><img src="assets/icons/dr-home/patient-session/close.svg" alt="close"\r
                    (click)="closeMode(false)">\r
            </div>\r
        </div>\r
        <div class="model-body text-start">\r
            <div class="d-flex gap-4 mb-3 justify-content-between">\r
                <mat-label class="body">Does the patient participate in the conversation ?</mat-label>\r
                <div class="button r m-0" id="button-1">\r
                    <input type="checkbox" class="checkbox" (change)="selectConversation($event)" />\r
                    <div class="knobs"></div>\r
                    <div class="layer"></div>\r
                </div>\r
            </div>\r
            @if(isRecording){\r
            <div class="d-flex gap-4 justify-content-between" [ngClass]="!isConversationSelected ?'disabled':null">\r
                <mat-label class="body text-left">Do you have patient consent for recording the session ?</mat-label>\r
                <div class="button r m-0" id="button-1">\r
                    <input type="checkbox" class="checkbox" [disabled]="!isConversationSelected"\r
                        (change)="consentPatient($event)" />\r
                    <div class="knobs"></div>\r
                    <div class="layer"></div>\r
                </div>\r
            </div>\r
            }\r
        </div>\r
        <div class="model-footer">\r
            <button class="cancel" type="button" (click)="closeMode(false)">\r
                <p class="body m-0">Cancel</p>\r
            </button>\r
            <button class="start" type="button" (click)="Start()">\r
                <p class="body m-0">Start</p>\r
            </button>\r
        </div>\r
    </div>\r
</ng-template>`;var ae=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.record-page{display:flex;align-items:center;justify-content:center;flex-direction:column;height:100%;text-align:center}.record-page .frame img{max-width:250px;max-height:250px}.record-page .dr-tile{font-size:18px;font-weight:500;line-height:27px;margin-bottom:10px}.record-page .dr-description{font-size:14px;font-weight:400;line-height:23.8px;margin-bottom:10px}.record-page .dr-record-btn{margin:20px 0}.record-page .dr-record-btn img{width:84px;height:84px;cursor:pointer}.record-page .dr-file{border:1px solid #EAE7EE;background-color:#fcfcfd;border-radius:64px;padding:8px 18px;cursor:pointer}.record-page .dr-file img{width:16px;height:16px;margin-right:8px;cursor:pointer}.record-page .dr-file span{font-size:12px;font-weight:500;line-height:18px;letter-spacing:.5px;cursor:pointer}.record-page .dr-file input{display:none}.record-page .downaloadAbleLink{border:1px solid #EAE7EE;background-color:#fcfcfd;border-radius:64px;padding:8px 18px;margin-top:12px}.record-page .downaloadAbleLink img{width:16px;height:16px;margin-right:8px;cursor:pointer}.record-page .downaloadAbleLink a{text-decoration:none;color:#000;font-size:12px;font-weight:500;line-height:18px;letter-spacing:.5px;cursor:pointer}.record-page .dr-file-uploaded{display:flex;align-items:center;gap:12px}.record-page .dr-file-uploaded .file-data{padding:12px 18px;background-color:#fcfcfd;border:1px solid #EAE7EE;border-radius:64px;display:flex;align-items:center;gap:12px}.record-page .dr-file-uploaded .file-data .file .name-size{display:flex;align-items:center;gap:20px;margin-bottom:8px}.record-page .dr-file-uploaded .file-data .file .name-size .name{font-size:14px;font-weight:500;line-height:23.8px;color:#554864}.record-page .dr-file-uploaded .file-data .file .name-size .size{font-size:12px;font-weight:400;line-height:18px;letter-spacing:.5px;color:#827198}.record-page .dr-file-uploaded .file-data .file .progress{height:100%}.record-page .dr-file-uploaded .file-data .file .progress mat-progress-bar{border-radius:6px}.record-page .dr-file-uploaded .file-data .delete img,.record-page .dr-file-uploaded .upload img{cursor:pointer}.patient-consent .heading{display:flex;align-items:center;justify-content:space-between;padding:18px}.patient-consent .heading .title{font-size:18px;font-weight:500;line-height:27px}.patient-consent .heading .close-btn{cursor:pointer}.patient-consent .model-body{text-align:center;padding:24px;border-top:1px solid #E3DFE7;border-bottom:1px solid #E3DFE7}.patient-consent .model-body .danger-img{margin-bottom:12px}.patient-consent .model-body .description{font-size:14px;font-weight:400;line-height:23.8px}.patient-consent .model-body .consent mat-checkbox{font-size:14px;font-weight:400;line-height:23.8px}.patient-consent .model-footer{display:flex;gap:10px;justify-content:flex-end;padding:12px 18px}.patient-consent .model-footer .cancel{background:transparent;padding:8px 20px;border-radius:8px;border:none;font-size:14px;font-weight:500;line-height:23.8px;color:#4121b3}.patient-consent .model-footer .start{background:#4121b3;padding:8px 20px;border-radius:8px;border:none;color:#fff}.record-started-page{display:flex;align-items:center;justify-content:center;flex-direction:column;height:100%;text-align:center}.record-started-page .frame{position:relative}.record-started-page .frame .audio_wave{position:absolute;top:-40px;right:35%}.record-started-page .frame .audio_wave img{object-fit:fill}.record-started-page .frame .wave img{width:100%;height:200px;object-fit:fill}.record-started-page .timing-status .timing{font-size:24px;font-weight:700;line-height:28.8px;color:#df3529}.record-started-page .timing-status .status{font-size:14px;font-weight:400;line-height:23.8px;color:#2b2532}.record-started-page .action-btn{display:flex;gap:14px;margin-top:20px}.record-started-page .action-btn .pause,.record-started-page .action-btn .stop{width:68px;height:68px;cursor:pointer}.disabled{opacity:.5;-webkit-user-select:none;user-select:none;pointer-events:none}
`;var $=class{constructor(e,t){this.modalService=e,this.toasterService=t,this.startRecord=!0,this.recordingService=d(R),this.changeDetection=d(L),this.isConversationSelected=!1,this.uploadProgress=0,this.uploadedSize=0,this.is_consent_checked=!1,this.isRecording=!1,this.conversationService=d(C),this.isTranscriptGenerated=new T(!1),this.isPatientInConversation=!1,this.destroy$=new v,this.supportedFileExtensions=["mp3","aac","m4a","ogg","wav","flac","opus","aiff","aif","mpeg","x-m4a","mp4"],B(()=>{let i=this.recordingService.audioBlob$();i&&this.processRecordedORUploadAudio(i)})}ngOnChanges(e){this.downloadBackupURL=this.downloadBackupURL,this.downloadBackupURL&&(this.uploadedFile=this.downloadBackupURL,this.processRecordedORUploadAudio(this.uploadedFile),this.downloadBackupURL=URL.createObjectURL(this.downloadBackupURL))}ngOnInit(){}startRecording(){this.isRecording=!0,this.isRecording&&(this.dialogRef=this.modalService.open(this.PatientConsentModel,{width:"550px",disableClose:!0}),this.dialogRef.afterClosed().pipe(p(this.destroy$)).subscribe(e=>{e&&(this.startRecord=!1,this.recordingService.startRecording())}))}selectConversation(e){e?.target?.checked?(this.isConversationSelected=!0,this.conversationService.selectConversation$.set(2)):(this.isConversationSelected=!1,this.conversationService.selectConversation$.set(1))}consentPatient(e){this.isPatientInConversation=e?.target?.checked}closeMode(e){e?this.isConversationSelected&&!this.isPatientInConversation&&this.isRecording?this.toasterService.showToaster({title:"Error",message:"Patient consent is required"},"error-light"):this.dialogRef.close(e):(this.dialogRef.close(e),this.isConversationSelected=!1,this.isPatientInConversation=!1)}consentChecked(e){this.is_consent_checked=e.checked}Start(){this.isRecording?this.closeMode(!0):this.closeMode(!0)}pauseRec(){this.recordingService.isPaused=!0,this.recordingService.pauseRecording()}resumeRec(){this.recordingService.isPaused=!1,this.recordingService.resumeRecording()}stopRec(){this.startRecord=!0,this.recordingService.stopRecording()}processRecordedORUploadAudio(e){let t=new FileReader;this.uploadedFile=e,t.readAsDataURL(e),t.onload=i=>{this.uploadProgress=Math.round(100*i.loaded/i.total),this.uploadedSize=i.loaded}}onFileSelected(e){this.uploadedFile=null,this.uploadProgress=0,this.uploadedSize=0;let t=e.target.files[0],i=t.type.split("/")[1];if(this.supportedFileExtensions.indexOf(i)===-1){this.toasterService.showToaster({title:"Error",message:"Unsupported file format"},"error-light");return}else t.size<=0?this.toasterService.showToaster({title:"Error",message:"File must be greater than 0 mb"},"error-light"):this.processRecordedORUploadAudio(t)}deleteFile(){this.uploadedFile=null,this.uploadProgress=0,this.recordingService.audioBlob$.set(void 0),this.downloadBackupURL=null}goTonext(){this.uploadedFile&&this.isTranscriptGenerated.emit(this.uploadedFile)}showConsenModal(){this.conversationService.selectConversation$.set(1),this.isRecording=!1,this.dialogRef=this.modalService.open(this.PatientConsentModel,{width:"550px",disableClose:!0}),this.dialogRef.afterClosed().pipe(p(this.destroy$)).subscribe(e=>{if(e&&this.audioControl.nativeElement){let t=this.audioControl.nativeElement;t.addEventListener("click",i=>i.stopPropagation()),t.click()}})}ngOnDestroy(){this.destroy$.next(),this.destroy$.complete()}static{this.ctorParameters=()=>[{type:S},{type:P}]}static{this.propDecorators={PatientConsentModel:[{type:u,args:["PatientConsentModel",{static:!0}]}],audioControl:[{type:u,args:["audioControl"]}],isTranscriptGenerated:[{type:k}],downloadBackupURL:[{type:b}]}}};$=x([w({selector:"dr-patient-session",standalone:!0,imports:[_,q],template:oe,styles:[ae]})],$);var be=Se(ye());var ve=class{constructor(e,t,i,s,o,a,n){this.modalService=e,this.patientService=t,this.conversationService=i,this.toasterService=s,this.encryptionService=o,this.ngZone=a,this.route=n,this.currentNote="",this.sessionList=[],this.templateList=[],this.selectedSessionList=[],this.selectedTemplateList=[],this.errors=[],this.summaryDataList=["Summary","ICD Code","CPT Code"],this.grammarWords=["a","an","the","and","but","or","so","yet","for","nor","with","on","in","at","to","from","by","as","of","if","is","are","was","were","be","being","been","do","does","did","have","has","had","i","you","he","she","it","we","they","my","your","his","her","its","our","their","this","that","these","those","there","here","who","whom","which","what","where","when","why","how","not","can","could","should","would","will","shall","may","might","must","about","because","during","while","before","after","over","under","into","upon","out","through","across","up","down","off","against","around","among","between","like","since","than"],this.CPTCodes=[],this.ICDCodes=[],this.tableColumn=["Code","Description"],this.isTranscriptGenerated=!1,this.summaryToggaled=!1,this.transcriptToggaled=!1,this.is_summary_available=!1,this.is_addNote=!1,this.isPlaying=!1,this.isCitationOff=!1,this.isreferralLetter=!1,this.currentErrorIndex=0,this.transcriptOption="original",this.selectedSummary="Summary",this.transcript_value="",this.transcriptValue="",this.summaryDataValue=[],this.notesValue="",this.notesInputValue="",this.currentTime=new Date().toISOString(),this.report_url="",this.file_url="",this.patientData={},this.doctorData={},this.consultationData=[],this.selectedPrompt="",this.pagination={search_key:"",search_column:"",page:1,per_page:10},this.domSanitizer=d(H),this.changeDetectionRef=d(L),this.patientFormService=d(K),this.commonService=d(I),this.authService=d(Y),this.recordingService=d(R),this.collapse_btn=!1,this.$destroy=new v,this.destroy$=new v,this.optimizeTranscriptFailed=!1,this.retryCount=1,this.citaitonHighlightArray=[],this.isCitaionHighlightReady=!1,this.symptomsArray=[],this.referralLetterData=null}ngOnInit(){this.callOnInit(),window.addEventListener("offline",()=>{this.toasterService.showToaster({title:"Error",message:"Internet is not connected"},"error-light")})}showDetail(e){this.doctorData.name=e?.created_by?.full_name,this.doctorData.spaciality=e?.created_by?.specialities.map(t=>({name:t?.name})),e?.sessions?.length?(this.sessionList=e?.sessions,this.symptomsArray=this.sessionList.map(t=>t?.symptoms)[0]&&this.sessionList.map(t=>t?.symptoms)[0].split(","),this.selectedSession=this.sessionList[0],this.appendData(e?.sessions[0]),this.selectedSession?.optimized_transcript?this.optimizeTranscriptFailed=!1:this.optimizeTranscriptFailed=!0):(this.is_summary_available=!1,this.isTranscriptGenerated=!1)}appendData(e){e&&(this.update_summary(e?.summary),this.update_codes(e?.codes),this.update_note(e?.note),this.update_transcript(e?.transcript),this.update_optimized_transcript(e?.optimized_transcript),this.update_report_url(e?.report_url),this.update_file_url(e?.file_url))}flatternNestedObject(e){let t={};if(!e&&typeof e!="object")return[];function i(s,o,a){let n=[];for(let r in a)Object.prototype.hasOwnProperty.call(a,r)&&(n.push(a[r]),o[s].value=n)}for(let s in e)if(Object.prototype.hasOwnProperty.call(e,s)){if(Array.isArray(e[s].value)){let o=e[s].value;if(o.length)for(let a of o)typeof a=="object"&&i(s,e,a)}t[s]=e[s]}return Object.values(t)}checkObject(e){return typeof e=="object"}checkArray(e){return Array.isArray(e)}update_summary(e){if(e){let t=JSON.parse(e);try{t&&(this.summaryDataValue=this.flatternNestedObject(t),this.is_summary_available=!0,this.summaryToggaled=!0,this.collapse_btn=!0,this.transcriptToggaled=!0,this.processHighlightCitations(),this.removeHighlightAfterSummary(),setTimeout(()=>this.removeExistingHighlights(),0),this.changeDetectionRef.detectChanges())}catch{}}else this.is_summary_available=!1,this.summaryToggaled=!1,this.transcriptToggaled=!1}update_codes(e){if(e){let t=JSON.parse(e)?.icd,i=JSON.parse(e)?.cpt;t?this.ICDCodes=t:this.ICDCodes=[],i?this.CPTCodes=i:this.CPTCodes=[]}}update_transcript(e){e?(this.transcript_value=e,this.isTranscriptGenerated=!0,this.transcriptToggaled=!1,this.collapse_btn=!0):(this.transcript_value="",this.transcriptToggaled=!1,this.collapse_btn=!1,this.isTranscriptGenerated=!1)}update_optimized_transcript(e){if(e){this.optimizeTranscriptBackup=e;let t=JSON.parse(e);this.conversationType=Array.isArray(t?.OptimizedTranscription)?2:1,(this.conversationType===1||this.conversationType===2)&&(this.transcriptOption="optimised",this.highlightTranscriptArrayErrors(this.transcriptValue,t).then(s=>{this.optimized_transcrip_value=s.map(o=>({start:o.start,text:this.domSanitizer.bypassSecurityTrustHtml(o.text)}))}).then(()=>{this.transcriptOption="optimised",this.changeDetectionRef.detectChanges(),this.addErrorEventListeners()}));let i=this.encryptionService.getDecryptedData("defaultTemplate");i&&(this.templateList=this.templateList.map(s=>s?.key===i?h(m({},s),{selected:!0}):m({},s)))}else this.optimized_transcrip_value=""}update_report_url(e){e?this.report_url=e:this.report_url=""}update_file_url(e){this.file_url="",e?(this.file_url=e,this.commonService.convertFileObjectFromUrl(this.file_url).then(t=>{t&&(this.retryTranscriptPayload=t)})):this.file_url=""}retryTranscript(){this.retryTranscriptPayload&&this.checkAudioRecorded(this.retryTranscriptPayload,!0)}checkAudioRecorded(e,t){if(e&&e instanceof File){if(!navigator.onLine){this.toasterService.showToaster({title:"Internet Connection",message:"check your network connection "},"error-light");return}this.retryTranscriptPayload=e,this.transcriptOption="original",new FileReader().readAsDataURL(e),this.summaryToggaled&&(this.summaryToggaled=!1,this.summaryDataValue=[]),this.is_addNote=!1,this.notesValue="";let s=new FormData;t?(s.append("session_type","2"),this.conversationService.startNewSession$.update(()=>"0")):s.append("session_type",this.encryptionService.getDecryptedData("session_type")===E.Start_New_Conversation?"1":"2"),s.append("session_model_id",this.encryptionService.getDecryptedData("last_session_modal_id")),s.append("audio_file",e),s.append("type_id","1"),s.append("language",this.conversationService.selectedLangugae()),s.append("is_starting_new_transcription_session",this.conversationService.startNewSession$()),this.encryptionService.getDecryptedData("last_consultation_id")&&s.append("last_consultation_id",this.encryptionService.getDecryptedData("last_consultation_id")),s.append("conversation_type",this.conversationService.selectConversation$().toString()),this.commonService.showLoader(),this.toasterService.showToaster({title:"In Progress",message:"Transcript is Generating"},"info-light"),this.conversationService.generateTranscript(s).pipe(p(this.destroy$)).subscribe({next:o=>{if(o.status===200){this.toasterService.showToaster({title:"Success",message:"Transcript generated successfully"},"success-light"),this.update_transcript(o?.data?.transcript),this.update_file_url(o?.data?.file_url),this.transcripttion_id=o?.data?.id,this.sessionList=o?.data?.sessions.sort((n,r)=>n.id-r.id),this.symptomsArray=this.sessionList.map(n=>n?.symptoms)[0]&&this.sessionList.map(n=>n?.symptoms)[0].split(","),this.sessionList.length&&(this.selectedSession=this.sessionList[this.sessionList.length-1]),this.is_summary_available=!1,this.ngZone.run(()=>{this.isTranscriptGenerated=!0,this.conversationService.isTranslate.set(!1)});let a=this.encryptionService.encrypt(o?.data?.last_consultation_id);localStorage.setItem("last_consultation_id",a)}},error:o=>{o&&(o.message.includes("net::ERR_INTERNET_DISCONNECTED")?this.showDownloadAudio(e):(this.showDownloadAudio(e),o?.error?.message&&this.toasterService.showToaster({title:"Error",message:o?.error?.message},"error-light")))},complete:()=>{this.optimized_transcrip_value="",this.commonService.hideLoader(),this.handleOptimizeTranscript()}})}}retryOptimizeTranscript(){this.transcriptOption="original",this.optimized_transcrip_value="",this.handleOptimizeTranscript()}showDownloadAudio(e){this.isTranscriptGenerated=!1,this.downloadableFileUrl=e,this.toasterService.showToaster({title:"Error",message:"Unfortunately, we couldn't upload your file due to a temporary issue. Please download the recording to keep it safe and avoid any data loss."},"error-light")}handleOptimizeTranscript(){+this.selectedSession?.id&&this.transcripttion_id?(this.retryCount++,this.toasterService.showToaster({title:"In Progress",message:"Optimize Transcript is Generating"},"info-light"),this.conversationService.optimiseTranscript({session_model_id:+this.selectedSession?.id,transcription_id:this.transcripttion_id}).subscribe({next:e=>{e&&e?.status===200&&(e?.data?.optimized_transcript?(this.toasterService.showToaster({title:"Success",message:"Optimized Transcript generated successfully"},"success-light"),this.optimizeTranscriptBackup=e?.data?.optimized_transcript,this.update_optimized_transcript(e?.data?.optimized_transcript),this.optimizeTranscriptFailed=!1):this.optimizeTranscriptFailed=!0)},error:e=>{this.retryCount=0,this.optimized_transcrip_value="",this.optimizeTranscriptFailed=!0,this.transcriptOption="optimised",this.changeDetectionRef.detectChanges(),this.toasterService.showToaster({title:"Error",message:e?.error?.message},"error-light")},complete:()=>{this.transcriptOption="optimised",this.retryCount=1,this.changeDetectionRef.detectChanges()}})):this.toasterService.showToaster({title:"Error",message:"Session model id and transcription id is required to optimize transcript"},"error-light")}cancelSummary(){this.closeModel(!1),this.templateList=this.templateList?.map(e=>h(m({},e),{selected:!1})),this.sessionList=this.sessionList?.map(e=>h(m({},e),{selected:!1}))}isIndeterminate(){return this.seletedData(),this.sessionList.every(e=>e.selected)?!1:this.sessionList.some(e=>e.selected)}isAllChecked(){return this.seletedData(),this.sessionList.every(e=>e.selected)}toggleAll(e){this.sessionList.map(t=>{t.selected=e?.checked}),this.seletedData()}getSelectedTemp(e){let t=this.templateList.indexOf(e);this.templateList.forEach((i,s)=>{t===s?i.selected=!0:i.selected=!1}),this.seletedData()}getSelectedSess(e,t){this.sessionList[t].selected=e?.checked,this.seletedData()}remove(e,t){if(t==="session"){let i=this.sessionList.indexOf(e);this.sessionList[i].selected=!1}t==="templete"&&this.templateList.map(i=>{i.selected=!1}),this.seletedData()}disabled_create(){let e=this.selectedTemplateList.length,t=this.selectedSessionList.length;return!!e&&!!t}dowanloadPdf(){this.conversationService.pdfTemplate(this.transcripttion_id||this.selectedSession?.transcription_id,this.selectedPromptId).subscribe({next:e=>{}})}Create(){if(this.selectedSessionList.length>=5){this.toasterService.showToaster({title:"Error",message:"Please select fewer sessions to generate the summary."},"error-light");return}let e={prompt_id:this.templateList.filter(t=>t?.selected)[0]?.id,session_model_id:this.sessionList[this.sessionList.length-1].id,transcription_id:this.transcripttion_id||this.selectedSession?.transcription_id,selected_sessions:this.selectedSessionList.map(t=>t?.id).join()};this.selectedPromptId=this.templateList.filter(t=>t?.selected)[0]?.id,this.selectedPromptId&&localStorage.setItem("lastselectedPrompt",this.selectedPromptId.toString()),this.isreferralLetter=!1,this.referralLetterData=null,this.commonService.showLoader(),this.toasterService.showToaster({title:"In Progress",message:"Summary is Generating"},"info-light"),this.conversationService.createSummary(e).pipe(p(this.destroy$)).subscribe({next:t=>{t&&t&&t?.status===200&&(this.toasterService.showToaster({title:"Success",message:"Summary generated successfully"},"success-light"),this.currentSummary=t?.data?.summary,this.selectedPrompt=t?.data?.prompt,this.update_summary(t?.data?.summary),this.toggaleSummary(),this.transcriptOption="optimised",this.update_report_url(t?.data?.report_url),this.update_file_url(t?.data?.file_url),this.dialogRef.close(!0),this.notesValue="",this.is_addNote=!1)},error:t=>{t&&this.toasterService.showToaster({title:"Error",message:t?.error?.message},"error-light")},complete:()=>{this.hideSuggestionBox(),this.summaryToggaled=!0,this.removeHighlightAfterSummary(),this.commonService.showLoader()}})}processHighlightCitations(){this.commonService.showLoader(),setTimeout(()=>{this.conversationService.processHighlightCitation(JSON.parse(this.optimizeTranscriptBackup),this.summaryDataValue).pipe(p(this.destroy$)).subscribe({next:e=>{if(e)try{let t=JSON.parse(`${e}`);t.length&&(this.citaitonHighlightArray=t,this.isCitaionHighlightReady=!0)}catch{this.isCitaionHighlightReady=!1}},error:e=>{this.isCitaionHighlightReady=!1},complete:()=>{this.commonService.hideLoader()}})},0)}removeHighlightAfterSummary(){this.summaryDataValue&&setTimeout(()=>{this.optimized_transcrip_value.forEach(e=>{if(e){let t=e?.text?.changingThisBreaksApplicationSecurity.trim().replace(/<span[^>]*>(.*?)<\/span>/g,"$1");e.text=this.domSanitizer.bypassSecurityTrustHtml(t)}})},0)}fetchTemplate(){let e=h(m({},this.pagination),{type:1});this.patientService.getPromptData(e).pipe(p(this.$destroy)).subscribe({next:t=>{t&&(this.templateList=t?.data?.map(i=>h(m({},i),{selected:!1})))}})}seletedData(){this.sessionList?.length&&(this.selectedSessionList=this.sessionList.filter(e=>e.selected)),this.templateList?.length&&(this.selectedTemplateList=this.templateList.filter(e=>e.selected))}callOnInit(){this.fetchTemplate(),this.route.paramMap.subscribe(e=>{let t=e.get("id"),i=this.encryptionService.encrypt(t);localStorage.setItem("patientId",i);let s={uuid:t,session_type:this.encryptionService.getDecryptedData("session_type")===E.Start_New_Conversation?1:2};this.conversationService.fetchConversation(s).pipe(p(this.destroy$)).subscribe({next:o=>{this.setPatientData(o?.data),this.setDoctorData(o?.data),this.handleLocalStorage(o?.data)},error:o=>{},complete:()=>{this.conversationService.conversationType()!==E.Follow_Up_Conversation&&this.handleComplete()}})})}setPatientData(e){this.consultationData=e?.consultations||null,this.currentConsultation=e?.myConsultation||null,this.patientData.name=e?.name||null,this.patientData.avtar=e?.avtar||null,this.patientData.city=e?.city||null,this.patientData.country=e?.country||null,this.patientData.blood=e?.blood||null,this.patientData.height=e?.height||null,this.patientData.weight=e?.weight||null,this.patientData.age=e?.age||null,this.patientData.gender=e?.gender||null,this.patientData.state=e?.location||null,this.patientData.patient_id=e?.patient_id||null,this.patientData.id=e?.id||null,this.patientData.date=e?.date||null,this.symptomsArray=e?.symptoms&&e?.symptoms.split(",")}setDoctorData(e){this.doctorData.name=e?.myConsultation?.created_by?.full_name,this.doctorData.avtar=e?.avtar,this.doctorData.patient_type=e?.patient_type,this.doctorData.spaciality=e?.myConsultation?.created_by?.specialization.map(t=>({name:t}))}handleLocalStorage(e){let t=this.encryptionService.encrypt(e?.last_session_id);if(localStorage.setItem("last_session_modal_id",t),!this.encryptionService.getDecryptedData("last_consultation_id")){let o=this.encryptionService.encrypt(this.consultationData[0]?.id);localStorage.setItem("last_consultation_id",o)}let s=this.encryptionService.encrypt(e?.id);localStorage.setItem("patient_model_id",s)}handleComplete(){if(this.conversationService.startNewSession$()!=="1"){let e=this.encryptionService.getDecryptedData("last_consultation_id");this.conversationService.getAllConsultationDetail(e).pipe(p(this.destroy$)).subscribe({next:t=>{if(t&&t.status===200){let i=t?.data?.sessions;i.length&&(this.appendData(i[0]),this.sessionList=i,this.symptomsArray=this.sessionList.map(s=>s?.symptoms)[0]&&this.sessionList.map(s=>s?.symptoms)[0].split(","),this.selectedSession=i[0],this.doctorData.name=t?.data?.created_by?.full_name,this.doctorData.spaciality=t?.data?.created_by?.specialities.map(s=>({name:s?.name})),this.selectedPrompt=i[0]?.prompt,this.selectedPromptId=this.templateList.filter(s=>s?.key===this.selectedPrompt)[0]?.id,this.transcripttion_id=i[0]?.transcription_id,this.selectedSession.id=i[0]?.id,this.selectedSession?.optimized_transcript||(this.optimizeTranscriptFailed=!0))}}})}}closeModel(e){this.dialogRef.close(e)}clearAll(){this.templateList=this.templateList?.map(e=>h(m({},e),{selected:!1})),this.sessionList=this.sessionList?.map(e=>h(m({},e),{selected:!1})),this.selectedSessionList=[],this.selectedTemplateList=[]}copyToClipboard(e){let t=document.querySelector(`${e}`),i=document.createElement("textarea");t&&(i.value=t.innerText,document.body.appendChild(i),navigator.clipboard.writeText(i.value).then(()=>{this.toasterService.showToaster({title:"Success",message:"Summary Copied"},"success-light"),document.body.removeChild(i)}))}copyTranscript(){let e=document.querySelector("main .transcriptWrapper .Originaltranscript");e&&navigator.clipboard.writeText(e.textContent).then(()=>{this.toasterService.showToaster({title:"Success",message:"Transcript Copied"},"success-light")})}getSelectedSummary(e){this.selectedSummary=e}compareObjects(e,t){return e.id===t.id}getSelectedSession(e){e&&(this.selectedSession=e,this.conversationService.getSessionData({session_id:e?.session_id,session_model_id:e?.id}).pipe(p(this.destroy$)).subscribe({next:t=>{if(t?.status===200&&t?.data.length){let i=t?.data[0];this.transcripttion_id=t?.data[0].transcription_id,this.selectedPrompt=t?.data[0]?.prompt,this.appendData(i)}}}))}transcriptType(e){if(document.querySelector(".output-container").classList.replace("overflow-hidden","overflow-auto"),this.transcriptOption=e,e==="original"){let t=document.querySelector(".highlightboxWrapper");t&&t?.classList.contains("show")&&t.classList.remove("show")}else this.update_optimized_transcript(this.optimizeTranscriptBackup)}playCitation(e){let t=this.audioPlayer.nativeElement;e==="play"&&t.paused?t.play().catch(i=>{this.toasterService.showToaster({title:"Audio playback Failed",message:i},"error-light")}):e==="pause"&&!t.paused&&t.pause(),this.isPlaying=!this.isPlaying}toggaleSummary(){this.summaryToggaled=!this.summaryToggaled,this.summaryToggaled?this.transcriptOption="optimised":this.transcriptOption="original"}GenerateReferralLetter(){this.toasterService.showToaster({title:"In Progress",message:"Follow up letter is generating"},"info-light"),this.conversationService.refereLetter({id:this.transcripttion_id||this.selectedSession?.transcription_id}).subscribe({next:e=>{if(e&&e?.status){this.isreferralLetter=!0;try{let t=JSON.parse(e?.data);if(t){this.referralLetterData=t["Follow-Up Letter"];let s=new DOMParser().parseFromString(this.referralLetterData?.value,"text/html");s.body.querySelectorAll("p").forEach(o=>{(o.textContent?.includes("Best regards")||o.textContent?.includes("Take care")||o.textContent?.includes("Your Doctor")||o.textContent?.includes("Your Name")||o.textContent?.includes("Your Title"))&&o.remove()}),this.referralLetterData.value=s.body.innerHTML,this.toasterService.showToaster({title:"Success",message:"Follow up letter generated Successfully"},"success-light")}}catch{}}}})}Re_Generate_Summary(){this.Generate_Summary()}Show_Summary(){this.toggaleSummary()}Generate_Summary(){let e=localStorage.getItem("lastselectedPrompt");e&&this.templateList.forEach(t=>{t?.id===+e?t.selected=!0:t.selected=!1}),this.sessionList[0].selected=!0,this.dialogRef=this.modalService.open(this.CreateSummaryToolbarModel,{width:"550px",disableClose:!0})}Start_New_Session(){this.isTranscriptGenerated=!1,this.recordingService.audioBlob$.set(void 0),this.conversationService.startNewSession$.update(t=>t="1");let e=this.encryptionService.encrypt(E.Follow_Up_Conversation);localStorage.setItem("session_type",e),this.conversationService.isTranslate.update(t=>t=!0)}getNotesvalue(e){let t=e.target;this.notesInputValue=t.value}addNotes(){if(this.notesInputValue){let e={id:this.transcripttion_id||this.selectedSession?.transcription_id,text:this.notesInputValue};this.patientService.addNotes(e).pipe(p(this.destroy$)).subscribe({next:t=>{t?.status===200&&(this.update_note(t?.data),this.toasterService.showToaster({title:"Success",message:t?.message},"success-light"),this.is_addNote=!1)},error:t=>{this.toasterService.showToaster({title:"Error",message:t?.error?.message},"error-light"),this.is_addNote=!1}})}else this.toasterService.showToaster({title:"Error",message:"Please give some notes first!"},"error-light")}update_note(e){e?(this.notesValue=e,this.conversationService.isTranslate.update(t=>t=!1)):this.notesValue=""}deleteNotes(){let e={id:this.transcripttion_id||this.selectedSession?.transcription_id};this.is_addNote=!1,this.notesValue="",this.notesInputValue}close(){this.dialogRef.close(!0)}scroll_top(e){this.is_addNote=!0;let t=document.getElementById("scroll_top_for_note");t&&t.scrollTo({top:t.scrollHeight,behavior:"smooth"})}highlightTranscriptArrayErrors(e,t){return new Promise(i=>{if(!t){i(e);return}let s=t?.OptimizedTranscription;if(!s){i(e);return}let o;try{o=t.JSONText}catch{i(s);return}for(let n in o)n.toLowerCase()!=="prescription"&&this.errors.push(...o[n].map(r=>h(m({},r),{key:n})));let a=this.errors.reduce((n,r,c)=>{let g=r.error.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),f=r.correction.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),xe=new RegExp(`${g}`,"gi"),we=new RegExp(`${f}`,"gi");return n.map(y=>(y.text&&(y.text.toLowerCase()===r.error.toLowerCase()?y.text=`<span class="error-highlight error" data-id="${c}" data-key="${r.key}">${y.text}</span>`:y.text=y.text.replace(xe,F=>`<span class="error-highlight error" data-id="${c}" data-key="${r.key}">${F}</span>`).replace(we,F=>`<span class="error-highlight correction" data-id="${c}" data-key="${r.key}">${F}</span>`)),y))},[...s]);i(a)})}addErrorEventListeners(){this.transcriptOption="optimised",this.changeDetectionRef.detectChanges(),setTimeout(()=>{let e=document.querySelectorAll(".error-highlight");this.totalError=e.length,e.forEach((t,i)=>{t.addEventListener("click",o=>{let a=o.target.getAttribute("data-id");a!==null&&this.showSuggestionBox(o,+a,i)})})},1e3)}handleHighlightBoxMouseOut(e){let t=document.querySelectorAll(".error-highlight");Array.from(t).some(i=>i.contains(e.relatedTarget))||this.hideSuggestionBox()}handleHighlightBoxMouseOver(){this.highlightboxWrapper.nativeElement.style.display="block"}showSuggestionBox(e,t,i){this.currentErrorIndex=t,this.showIndex=i;let s=this.errors[t],o=this.errors[t]?.key;this.updateHighlightboxContent(s,o);let a=this.highlightboxWrapper.nativeElement;a.classList.add("show"),document.querySelector(".output-container").classList.replace("overflow-auto","overflow-hidden"),document.body.style.overflowY="hidden";let n=a.getBoundingClientRect(),r=window.innerWidth,c=window.innerHeight,g=e.pageX,f=e.pageY;g+n.width>r&&(g=r-n.width-10),f+n.height>c&&(f=c-n.height-10),a.style.left=`${g}px`,a.style.top=`${f}px`}hideSuggestionBox(){let e=this.highlightboxWrapper.nativeElement;e.classList.contains("show")&&(e.classList.remove("show"),document.querySelector(".output-container").classList.replace("overflow-hidden","overflow-auto"),document.body.style.overflowY="auto")}updateHighlightboxContent(e,t){let i=this.highlightboxWrapper.nativeElement.querySelector(".errorText"),s=this.highlightboxWrapper.nativeElement.querySelector(".correctText"),o=this.highlightboxWrapper.nativeElement.querySelector(".errorTag"),a=this.highlightboxWrapper.nativeElement.querySelector(".changesentenceControl");i&&s&&a&&o&&(i.textContent=e.error,s.textContent=e.correction,a.value="",o.textContent=t,s.addEventListener("click",()=>{this.replaceErrorWithCorrection(e,s)}),i.addEventListener("click",()=>{this.replaceCorrectionWithError(e,i)}))}replaceErrorWithCorrection(e,t){let i=this.errors.indexOf(e);if(i!==-1){let s=e.correction||e.corrected;if(s){if(document.querySelectorAll(`.error-highlight[data-id="${i}"]`).forEach(a=>{a.textContent=s}),this.optimiseTranscriptValue){let a=e.key,r=(this.optimiseTranscriptValue["JSONText:"][a]||this.optimiseTranscriptValue[a]).find(c=>c.error===e.error);r&&(r.error=s)}this.hideSuggestionBox()}}}replaceCorrectionWithError(e,t){let i=this.errors.indexOf(e);if(i!==-1){let s=e.error||e.corrected;if(s){if(document.querySelectorAll(`.error-highlight[data-id="${i}"]`).forEach(a=>{a.textContent=s}),this.optimiseTranscriptValue){let a=e.key,r=(this.optimiseTranscriptValue["JSONText:"][a]||this.optimiseTranscriptValue[a]).find(c=>c.error===e.error);r&&(r.error=s)}this.hideSuggestionBox()}}}updateTranscriptWithCorrection(){let t=this.highlightboxWrapper.nativeElement.querySelector(".changesentenceControl").value;if(t){let i=this.errors[this.currentErrorIndex],s=new RegExp(`\\b${i.error}\\b`,"g");if(this.errors[this.currentErrorIndex].correction=t,document.querySelectorAll(`.error-highlight[data-id="${this.currentErrorIndex}"]`).forEach(a=>{a.textContent=t}),this.optimiseTranscriptValue){let a=this.errors[this.currentErrorIndex].key,r=(this.optimiseTranscriptValue["JSONText:"][a]||this.optimiseTranscriptValue[a]).find(c=>c.error===i.error);r&&(r.error=t)}this.hideSuggestionBox()}}nextError(){this.currentErrorIndex<this.totalError-1?this.currentErrorIndex++:this.currentErrorIndex=0;let e=this.errors[this.currentErrorIndex],t=this.errors[this.currentErrorIndex]?.key;this.updateHighlightboxContent(e,t),this.moveSuggestionBoxToError(this.currentErrorIndex)}prevError(){this.currentErrorIndex>0?this.currentErrorIndex--:this.currentErrorIndex=this.totalError-1;let e=this.errors[this.currentErrorIndex],t=this.errors[this.currentErrorIndex]?.key;this.updateHighlightboxContent(e,t),this.moveSuggestionBoxToError(this.currentErrorIndex)}moveSuggestionBoxToError(e){let t=document.querySelector(`.error-highlight[data-id="${e}"]`);if(t){t.scrollIntoView({behavior:"smooth",block:"center"});let i=t.getBoundingClientRect(),s=this.highlightboxWrapper.nativeElement,o=window.innerWidth,a=window.innerHeight,n=i.left+window.scrollX,r=i.bottom+window.scrollY;n+s.offsetWidth>o&&(n=o-s.offsetWidth-10),r+s.offsetHeight>a&&(r=a-s.offsetHeight-10),s.style.left=`${n}px`,s.style.top=`${r}px`,s.classList.add("show")}}wrapWithSpan(e,t){return`<span class="${t}">${e}</span>`}highlightfromSummary(e){if(this.isCitaionHighlightReady){let t=document.querySelector(".highlight");t&&t.classList.remove("highlight"),this.removeExistingHighlights();let i=e?.target,s=i?.textContent?.trim().toLowerCase();if(i&&s&&(i.innerHTML=`<span class="highlight">${i.textContent}</span>`),this.citaitonHighlightArray.length){let o=this.findMostSimilarMatch(s,this.citaitonHighlightArray,"summary");if(o){let a=o?.optimizeTranscript;a&&a.forEach(n=>{this.optimized_transcrip_value.forEach(r=>{if(r){let c=r?.text?.changingThisBreaksApplicationSecurity.trim().toLowerCase().replace(/<span[^>]*>(.*?)<\/span>/g,"$1");if(this.getCosineSimilarity(c,n.trim().toLowerCase())>.7){let g=this.wrapWithSpan(c,"highlight");r.text=this.domSanitizer.bypassSecurityTrustHtml(g);let f=document.querySelector(".doctorPatientConversation .highlight");f&&f.scrollIntoView({behavior:"smooth",block:"start"})}}})})}}}}findMostSimilarMatch(e,t,i){if(!e||!t||!i)return null;let s=null,o=0;return t.forEach(a=>{let n=a[i]?.trim().toLowerCase(),r=this.getCosineSimilarity(e,n);r>o&&(o=r,s=a)}),o>=.7?s:null}getCosineSimilarity(e,t){if(!e||!t)return 0;let i=e.split(/\s+/),s=t.split(/\s+/),o=new Set([...i,...s]),a=Array.from(o).map(r=>i.filter(c=>c===r).length),n=Array.from(o).map(r=>s.filter(c=>c===r).length);return(0,be.default)(a,n)}removeExistingHighlights(){this.optimized_transcrip_value.forEach(e=>{if(e?.text){let t=e.text.changingThisBreaksApplicationSecurity.replace(/<span[^>]*>(.*?)<\/span>/g,"$1");e.text=this.domSanitizer.bypassSecurityTrustHtml(t)}})}removeHighlighedSummary(){this.optimized_transcrip_value.forEach((t,i)=>{if(t&&t?.text?.changingThisBreaksApplicationSecurity){let o=(t?.text?.changingThisBreaksApplicationSecurity).replace(/<span class="highlight">|<\/span>/g,"");this.optimized_transcrip_value[i].text=this.domSanitizer.bypassSecurityTrustHtml(o)}});let e=Array.from(document.querySelectorAll(".highlight"));e.length&&e.forEach(t=>{let i=t;i.classList.contains("highlight")&&i.classList.remove("highlight")})}ShowTranscript(){setTimeout(()=>{this.transcriptToggaled=!this.transcriptToggaled,this.removeHighlighedSummary(),this.transcriptToggaled||this.removeHighlightAfterSummary()},0)}showEditForm(e){e&&(this.dialogRef=this.modalService.open(this.editForm,{panelClass:"editPatientForm",width:"720px",disableClose:!0}))}updatePatientDetails(e){e&&this.patientFormService.updateExistingPatient(e).subscribe({next:t=>{t&&t?.status===200&&(this.patientData.name=t?.data?.name||null,this.patientData.avtar=t?.data?.avtar||null,this.patientData.city=t?.data?.city||null,this.patientData.country=t?.data?.country||null,this.patientData.blood=t?.data?.blood||null,this.patientData.height=t?.data?.height||null,this.patientData.weight=t?.data?.weight||null,this.patientData.age=t?.data?.age||null,this.patientData.gender=t?.data?.gender||null,this.patientData.state=t?.data?.location||null,this.patientData.patient_id=t?.data?.patient_id||null,this.patientData.id=t?.data?.id||null,this.dialogRef.close())}})}hideCitation(e){this.isCitationOff=!this.isCitationOff}ngOnDestroy(){this.destroy$.next(),this.destroy$.complete()}static{this.ctorParameters=()=>[{type:S},{type:Z},{type:C},{type:P},{type:z},{type:j},{type:V}]}static{this.propDecorators={openAddNote:[{type:u,args:["openAddNote",{static:!0}]}],CreateSummaryToolbarModel:[{type:u,args:["CreateSummaryToolbarModel",{static:!0}]}],highlightboxWrapper:[{type:u,args:["highlightboxWrapper"]}],audioPlayer:[{type:u,args:["audioPlayer"]}],editForm:[{type:u,args:["editPatientModal",{static:!0}]}]}}};ve=x([w({selector:"app-dr-home",standalone:!0,imports:[_,$,A,X,W,G],template:ee,styles:[te]})],ve);export{ve as DrNewConversationComponent};
