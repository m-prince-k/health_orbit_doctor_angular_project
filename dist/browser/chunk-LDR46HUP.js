import{a as p}from"./chunk-7COQE6TN.js";import{a as b}from"./chunk-TOLZ7LVK.js";import{a as F}from"./chunk-4H3NRNTM.js";import{A as S,a,b as f,c as i,p as v,q as P,r as g,z as y}from"./chunk-4VTRN7CA.js";import{h,j as u}from"./chunk-LNJG4CY6.js";import{ha as r,ia as c,ja as d,l,vb as n}from"./chunk-OPMJ6RVE.js";import{a as m,b as s}from"./chunk-WWX6BADO.js";var _=`<div class="createPromptWrapper">
    <h2 class="d-flex align-items-center justify-content-between">{{promptData.isEdit?'Update':'Create'}} Prompt
        {{promptData.isEdit?'Details':''}}
        <button class="btn" [mat-dialog-close]="true" (click)="closeModel(false)">
            <mat-icon>close</mat-icon>
        </button>
    </h2>
    <div class="container-fluid">
        <form [formGroup]="createPromptForm" class="promptForm">
            <div class="row">
                @if(showPrompt){
                <div class="col-12 my-3">
                    <mat-label class="control-label">Select prompt</mat-label>
                    <mat-form-field appearance="outline" class="form-field">
                        <mat-select placeholder="Select your prompt" (selectionChange)="onSelectionChange($event)">
                            @if(promptList&&promptList.length){
                            @for (item of promptList; track $index) {
                            <mat-option [value]="item">{{item?.key}}</mat-option>
                            }
                            }
                        </mat-select>
                    </mat-form-field>
                </div>
                }
                <div class="col-12 my-3">
                    <div class="form-group">
                        <mat-label class="control-label">Template name</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <input matInput placeholder="Prompt name" formControlName="key" autocomplete="off" />
                        </mat-form-field>
                    </div>
                    @if(createPromptForm.get('key')?.hasError('required') &&
                    createPromptForm.get('key')?.touched){
                    <mat-error class="error-msg mt-2">Prompt name is required</mat-error>
                    }
                </div>
                <div class="col-12 my-3">
                    <div class="form-group">
                        <mat-label class="control-label">Prompt text</mat-label>
                        <mat-form-field appearance="outline" class="form-field">
                            <textarea matInput placeholder="Prompt text" formControlName="value" autocomplete="off"
                                rows="4"></textarea>
                        </mat-form-field>
                    </div>
                    @if(createPromptForm.get('value')?.hasError('required') &&
                    createPromptForm.get('value')?.touched){
                    <mat-error class="error-msg mt-2">Prompt text is required</mat-error>
                    }
                </div>
                <div class="col-12 my-3">
                    <mat-label class="control-label">Template type</mat-label>
                    <mat-form-field appearance="outline" class="form-field">
                        <mat-select formControlName="type" placeholder="Select your template type">
                            @if(promptTemplate && promptTemplate.length){
                            @for (item of promptTemplate; track $index) {
                            <mat-option [value]="item.id">{{item.title}}</mat-option>
                            }
                            }
                        </mat-select>
                    </mat-form-field>
                    @if(createPromptForm.get('type')?.hasError('required') &&
                    createPromptForm.get('type')?.touched){
                    <mat-error class="error-msg mt-2">Template type is required</mat-error>
                    }
                </div>
            </div>
            @if(promptData && promptData.isEdit){
            <button class="btn submit-btn w-100" (click)="updatePrompt(promptData.promptdata.id)">Update</button>
            }@else {
            <button class="btn submit-btn w-100" (click)="createPrompt()">Save</button>
            }
        </form>
    </div>
</div>`;var T=`.createPromptWrapper{padding:24px}
`;var D=class{constructor(t){this.data=t,this.apiService=r(p),this.router=r(u),this.activatedRoute=r(h),this.toasterService=r(S),this.modalService=r(g),this.patientService=r(F),this.dialogRef=r(v,{optional:!0}),this.doctorService=r(p),this.promptList=[],this.pagination={search_key:"",search_column:"",order:"desc",page:1},this.showPrompt=!1,this.data&&(this.promptData=this.data)}ngOnInit(){this.initForm(),localStorage.getItem("role")===b.ROLE_O?(this.showPrompt=!0,this.loadPromptHIstoryForOrg(this.pagination)):this.loadPromptHIstory(this.pagination),this.retrievePromptType(),this.promptData?.isEdit&&this.patchValue()}retrievePromptType(){this.apiService.retrievePromptType().pipe().subscribe({next:t=>{t.data.length&&(this.promptTemplate=t.data)}})}patchValue(){this.createPromptForm.get("key")?.setValue(this.promptData.promptdata.promptName),this.createPromptForm.get("value")?.setValue(this.promptData.promptdata.text),this.createPromptForm.get("type")?.setValue(+this.promptData.promptdata.typeId)}initForm(){this.createPromptForm=new f({key:new i("",[a.required]),value:new i("",[a.required]),type:new i("",[a.required])})}createPrompt(){if(this.createPromptForm.valid){let t=s(m({},this.createPromptForm.value),{type:this.createPromptForm.get("type").value});this.apiService.createPrompt(t).subscribe({next:e=>{e&&e.status===200&&(this.toasterService.showToaster({title:"Success",message:"Prompt Added Successfully"},"success-light"),this.closeModel(!0))},error:e=>{this.toasterService.showToaster({title:"Error",message:e?.error?.message},"error-light")}})}else this.createPromptForm.markAllAsTouched(),this.createPromptForm.markAsDirty()}updatePrompt(t){if(this.createPromptForm.valid){let e=s(m({},this.createPromptForm.value),{prompt_id:t});this.apiService.updatePrompt(t,e).subscribe({next:o=>{o&&o.status===200&&(this.toasterService.showToaster({title:"Success",message:"Prompt Updated Successfully"},"success-light"),this.closeModel(!0))},error:o=>{this.toasterService.showToaster({title:"Error",message:o?.error?.message},"error-light")}})}else this.createPromptForm.markAllAsTouched(),this.createPromptForm.markAsDirty()}closeModel(t){this.dialogRef?.close(t)}loadPromptHIstory(t){this.doctorService.retrievePromptList(t).subscribe({next:e=>{e&&(this.promptList=e?.data)}})}loadPromptHIstoryForOrg(t){this.doctorService.retrievePromptforOrg(t).subscribe({next:e=>{e&&(this.promptList=e?.data)}})}onSelectionChange(t){let e=t.value;this.createPromptForm.get("value")?.setValue(e?.value),this.createPromptForm.get("type")?.setValue(+e?.type),this.createPromptForm.get("type")?.disable()}static{this.ctorParameters=()=>[{type:void 0,decorators:[{type:d},{type:c,args:[P]}]}]}};D=l([n({selector:"app-create-prompt",standalone:!0,imports:[y],template:_,styles:[T]})],D);export{D as a};
