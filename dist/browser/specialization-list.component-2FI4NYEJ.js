import{a as w}from"./chunk-7COQE6TN.js";import{a as F}from"./chunk-4H3NRNTM.js";import{b as _}from"./chunk-HUYSEPN2.js";import"./chunk-VFNXWVHD.js";import{A as C,a as f,b as l,c,o as S,r as b,u as z,z as v}from"./chunk-4VTRN7CA.js";import"./chunk-5NLL5WLP.js";import"./chunk-LNJG4CY6.js";import"./chunk-7IWRDXS4.js";import{F as h,Rb as u,ha as i,jb as r,l as p,vb as g}from"./chunk-OPMJ6RVE.js";import{a as m,b as d}from"./chunk-WWX6BADO.js";var y=`<div class="specializationWrapper mt-4">
    <div class="tableWrapper1">
        <div class="header d-flex align-items-center justify-content-between mx-3">
            <div class="title">
                <h4>Specialization's Listing</h4>
            </div>
            <div class="action d-flex align-items-center justify-content-between my-3">
                <div class="filterToolbar">
                    <form [formGroup]="searchForm">
                        <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">
                    </form>
                </div>
                <button class="submit-btn1 btn d-flex align-items-center justify-content-center" style="width: auto;"
                    (click)="ShowAddModal()"><mat-icon class="me-2">add</mat-icon> Create Specialization</button>
            </div>
        </div>
        <div class="tableWrapper m-3">
            <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">
                <ng-container matColumnDef="Sr no">
                    <th mat-header-cell *matHeaderCellDef> Sr no </th>
                    <td mat-cell *matCellDef="let element; let i = index;"> {{getIndex(i)}} </td>
                </ng-container>
                <ng-container matColumnDef="Name">
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="name">Specialization Name</th>
                    <td mat-cell *matCellDef="let element"> {{element.name}} </td>
                </ng-container>
                <ng-container matColumnDef="Created Date">
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at"> Created Date</th>
                    <td mat-cell *matCellDef="let element"> {{element.created_at | date : 'd-MMMM-y'}} </td>
                </ng-container>
                <ng-container matColumnDef="Actions">
                    <th mat-header-cell *matHeaderCellDef>Actions</th>
                    <td mat-cell *matCellDef="let element">
                        <button class="btn" (click)="showEditDeleteOrg('edit', element)" matTooltip="update">
                            <mat-icon>edit</mat-icon>
                        </button>
                        <!-- <button class="btn" (click)="showEditDeleteOrg('delete', element)" matTooltip="delete">
                            <mat-icon>delete_outline</mat-icon>
                        </button> -->
                        <!-- <mat-slide-toggle class="example-margin" #togChecked (change)="getSlideValue($event, element)"
                            [color]="'primary'" [matTooltip]="togChecked?.checked?'Disable':'Enable'"  [checked]="element?.state_id===1?true:false">
                        </mat-slide-toggle> -->
                    </td>
                </ng-container>
                <ng-container>
                    <tr class="mat-row text-center" *matNoDataRow style="height: 60px;">
                        <td class="mat-cell" [attr.colspan]="displayedColumns.length"> No Data Available.</td>
                    </tr>
                </ng-container>
                <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
                <tr mat-row *matRowDef="let row; columns: displayedColumns;" [id]="row.id"></tr>
            </table>
        </div>
        <mat-paginator [pageSizeOptions]="[10, 20, 30]" showFirstLastButtons="true" [pageSize]="pagination.per_page"
            [length]="totalCount" showFirstLastButtons="true" (page)="handlePagination($event)"
            aria-label="Select page of periodic elements">
        </mat-paginator>
    </div>
</div>


<ng-template #addEditForm>
    <div class="specializationForm d-flex align-items-center justify-content-between  flex-wrap">
        <form [formGroup]="specializationForm" style="width: 100%;">
            <div class="form-group">
                <mat-label class="control-label d-flex justify-content-between align-items-center">Specialization Name
                    <button class="btn" [mat-dialog-close]="false">
                        <mat-icon>close</mat-icon>
                    </button>
                </mat-label>
                <mat-form-field appearance="outline" class="form-field">
                    <input matInput placeholder="Enter specialization name..." formControlName="name"
                        autocomplete="off" />
                </mat-form-field>
                @if(specializationForm.get('name')?.invalid && specializationForm.get('name')?.touched ){
                <mat-error class="error-msg mt-2">Specialization is required</mat-error>
                }
            </div>
            <button class="btn submit-btn w-100" (click)="createSpecialization()">{{subBtnName}}</button>
        </form>
    </div>
</ng-template>`;var D=`.specializationWrapper{max-width:1800px;margin:0 auto}.specializationForm{padding:24px}
`;var x=class{constructor(e){this.cdr=e,this.displayedColumns=["Sr no","Name","Created Date","Actions"],this.dataSource=[],this.pagination={search_key:"",search_column:"",order_by:"",order:"asc",per_page:10,page:1},this.totalCount=0,this.modalService=i(b),this.doctorService=i(w),this.commonService=i(F),this.cardBackgroundColor=["rgb(244 232 255)","rgb(255 244 222)","rgb(220 252 231)","rgb(255 226 230)"],this.subBtnName="Create",this.toasterService=i(C),this.commanService=i(_)}ngOnInit(){this.forminitialize(),this.callOninit()}loadSpecialization(e,a){this.doctorService.retrieveSpecialization(e,a).subscribe({next:t=>{if(t){let o=t?.data?t?.data:[],n=t?.meta;this.dataSource=o?.map(s=>({id:s.id,state_id:s.state_id,name:s.name,created_at:s.created_at,actions:""})),this.pagination.page=n?.current_page,this.pagination.per_page=n?.per_page,this.totalCount=n?.total}}})}showEditDeleteOrg(e,a){if(this.stats_id=a?.id,e==="edit"&&(this.specializationForm.patchValue({name:a?.name}),this.subBtnName="Update",this.dialogRef=this.modalService.open(this.addEditForm,{width:"500px"})),e==="delete"){this.subBtnName="Create",this.forminitialize(),this.commanService.openAlert({type:"delete_specialization",name:a?.name});let t=this.commanService.$onCloseConfirm.subscribe(o=>{o?.confirmed&&o?.type==="delete_specialization"&&this.deleteSpecialization(),t.unsubscribe(),this.commanService.$onCloseConfirm.next({type:"",confirmed:!1})})}}deleteSpecialization(){this.doctorService.deleteSpecialization(this.stats_id?this.stats_id:"").subscribe({next:e=>{e&&(this.stats_id="",this.loadSpecialization({per_page:9999}),this.toasterService.showToaster({title:"Success",message:e.message},"success-light"))},error:e=>{this.toasterService.showToaster({title:"Error",message:e?.error?.message},"error-light")}})}handlePagination(e){let a={page:e.pageIndex+1,per_page:e.pageSize};this.loadSpecialization(a)}sortFunction(e){let a=d(m({},this.pagination),{order:e.direction,order_by:e.active});this.loadSpecialization(a)}searchFunction(e){let a={search_key:e,per_page:10};this.loadSpecialization(a)}createSpecialization(){let a={name:this.specializationForm.get("name").value};if(this.subBtnName==="Create"){if(this.specializationForm.invalid){this.specializationForm.markAllAsTouched(),this.specializationForm.markAsDirty();return}this.doctorService.createSpecialization(a).subscribe({next:t=>{t&&(this.specializationForm.reset(),this.toasterService.showToaster({title:"Success",message:"Specialization created Successfully"},"success-light"),this.specializationForm.get("name")?.setValue(""),this.specializationForm.updateValueAndValidity(),this.subBtnName="Create",this.stats_id="",this.loadSpecialization({per_page:10}),this.dialogRef.close())},error:t=>{this.specializationForm.reset(),this.specializationForm.get("name")?.setValue(""),this.specializationForm.updateValueAndValidity(),this.subBtnName="Create",this.toasterService.showToaster({title:"Error",message:t?.error?.message},"error-light")}})}this.subBtnName==="Update"&&this.doctorService.updateSpecialization(a,this.stats_id?this.stats_id:"").subscribe({next:t=>{t&&(this.specializationForm.reset(),this.specializationForm.get("name")?.setValue(""),this.specializationForm.updateValueAndValidity(),this.toasterService.showToaster({title:"Success",message:"Specialization updated Successfully"},"success-light"),this.subBtnName="Create",this.stats_id="",this.loadSpecialization({per_page:10}),this.dialogRef.close())},error:t=>{this.specializationForm.reset(),this.specializationForm.get("name")?.setValue(""),this.specializationForm.updateValueAndValidity(),this.toasterService.showToaster({title:"Error",message:t?.error?.message},"error-light")}})}ngAfterViewInit(){this.dataSource.paginator=this.paginator,this.loadSpecialization({per_page:10})}callOninit(){this.searchForm.get("search")?.valueChanges.pipe(h(500)).subscribe({next:e=>{e?this.searchFunction(e):this.searchFunction("")}})}forminitialize(){this.searchForm=new l({search:new c("")}),this.specializationForm=new l({name:new c("",[f.required])})}ShowAddModal(){this.dialogRef=this.modalService.open(this.addEditForm,{width:"500px"})}getIndex(e){return e+1+this.paginator.pageIndex*this.paginator.pageSize}getSlideValue(e,a){this.doctorService.specializationEnableDisable(a?.id,{}).subscribe({next:t=>{t?.status===200&&this.toasterService.showToaster({title:"Success",message:t?.message},"success-light")}})}ngAfterViewChecked(){this.cdr.detectChanges()}static{this.ctorParameters=()=>[{type:u}]}static{this.propDecorators={paginator:[{type:r,args:[S]}],sort:[{type:r,args:[z]}],addEditForm:[{type:r,args:["addEditForm",{static:!0}]}]}}};x=p([g({selector:"app-specialization-list",standalone:!0,imports:[v],template:y,styles:[D]})],x);export{x as SpecializationListComponent};
