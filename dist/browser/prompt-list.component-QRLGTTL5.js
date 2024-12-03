import{a as s}from"./chunk-5UUGDUUD.js";import{a as S}from"./chunk-R6CJEEHJ.js";import"./chunk-TOLZ7LVK.js";import{a as v}from"./chunk-XCPPVD6T.js";import"./chunk-B2D4CB23.js";import"./chunk-T5RAYPEI.js";import{A as b,b as h,c as g,o as f,r as u,u as C,z as y}from"./chunk-2H3HX4TH.js";import"./chunk-5NLL5WLP.js";import"./chunk-PZQVK5UF.js";import"./chunk-7IWRDXS4.js";import{F as d,Rb as p,ha as r,jb as l,l as m,vb as c}from"./chunk-OPMJ6RVE.js";import{a as i,b as n}from"./chunk-WWX6BADO.js";var x=`<div class="promptListWrapper mt-4">
    <div class="tableWrapper1">
        <div class="header d-flex align-items-center justify-content-between mx-3">
            <div class="title">
                <h4>Prompt's Listing</h4>
            </div>
            <div class="action d-flex align-items-center justify-content-between my-3">
                <div class="filterToolbar">
                    <form [formGroup]="searchForm">
                        <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">
                    </form>
                </div>
                <button class="submit-btn1 btn d-flex align-items-center justify-content-center" style="width: auto;"
                    (click)="createPrompt()"><mat-icon class="me-2">add</mat-icon> Create Prompt</button>
            </div>
        </div>
        <div class="tableWrapper mx-3 mb-3">
            <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">
                <ng-container matColumnDef="Sr no">
                    <th mat-header-cell *matHeaderCellDef> Sr no </th>
                    <td mat-cell *matCellDef="let element; let i = index;"> {{getIndex(i)}} </td>
                </ng-container>
                <ng-container matColumnDef="Template">
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="key">Template Name</th>
                    <td mat-cell *matCellDef="let element"> {{element.promptName}} </td>
                </ng-container>
                <ng-container matColumnDef="Prompt Text">
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="value">Prompt Text</th>
                    <td mat-cell *matCellDef="let element"> {{element.text}} </td>
                </ng-container>
                <ng-container matColumnDef="Template Type">
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="type">Template Type</th>
                    <td mat-cell *matCellDef="let element"> {{element.type}} </td>
                </ng-container>
                <ng-container matColumnDef="Created Date">
                    <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at"> Created Date</th>
                    <td mat-cell *matCellDef="let element"> {{element.createdAt | date : 'd-MMMM-y'}} </td>
                </ng-container>
                <ng-container matColumnDef="Edit">
                    <th mat-header-cell *matHeaderCellDef>Edit</th>
                    <td mat-cell *matCellDef="let element">

                        @if(element?.id !== 13 &&  element?.id !== 6 && element?.id !== 15 && element?.id !== 16 ){
                            <button class="btn" (click)="showEditPromptModal(element)"
                                matTooltip="update organisation details">
                                <mat-icon>edit</mat-icon>
                            </button>
                        }@else {
                            <p>Restricted</p>
                        }
                    </td>
                </ng-container>
                <ng-container matColumnDef="Status">
                    <th mat-header-cell *matHeaderCellDef>Status </th>
                    <td mat-cell *matCellDef="let element">
                        @if(element?.id !== 13 &&  element?.id !== 6 && element?.id !== 15 && element?.id !== 16  ){
                            <mat-slide-toggle class="example-margin" #togChecked (change)="getSlideValue($event, element)"
                                [color]="'primary'" [matTooltip]="togChecked?.checked?'Disable':'Enable'"  [checked]="element?.state_id===1?true:false">
                            </mat-slide-toggle>
                        }@else {
                            <p>Restricted</p>
                        }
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
</div>`;var D=`.promptListWrapper{max-width:1800px;margin:0 auto}.detailsCard{background-color:#f4e8ff;color:#000;padding:20px;display:flex;align-items:center;justify-content:center;flex-direction:column;border-radius:12px}.detailsCard:nth-of-type(1){background-color:#fff4de}.detailsCard:nth-of-type(2){background-color:#dcfce7}.detailsCard:nth-of-type(3){background-color:#ffe2e6}
`;var _=class{constructor(e){this.cdr=e,this.displayedColumns=["Sr no","Template","Prompt Text","Template Type","Created Date","Edit","Status"],this.dataSource=[],this.pagination={search_key:"",search_column:"",order:"desc",page:1,per_page:10,role_id:1},this.totalCount=0,this.modalService=r(u),this.doctorService=r(S),this.commonService=r(v),this.checked=!1,this.toasterService=r(b)}ngOnInit(){this.searchForm=new h({search:new g("")}),this.searchForm.get("search")?.valueChanges.pipe(d(500)).subscribe({next:e=>{e?this.searchFunction(e):this.searchFunction("")}})}ngAfterViewInit(){this.dataSource.paginator=this.paginator,this.loadPromptHIstory(this.pagination)}loadPromptHIstory(e){this.doctorService.retrievePromptList(e).subscribe({next:t=>{if(t){let a=t;this.dataSource=a.data.map(o=>({id:o.id,state_id:o.state_id,promptName:o.key,text:o.value,createdAt:o.created_at,type:o.type,typeId:o.type_id,edit:"",status:""})),this.pagination.page=a.meta.current_page,this.pagination.per_page=a.meta.per_page,this.totalCount=a.meta.total}}})}showEditPromptModal(e){this.modalService.open(s,{width:"600px",maxHeight:"90vh",data:{isEdit:!0,promptdata:e}}).afterClosed().subscribe({next:a=>{a&&this.loadPromptHIstory(this.pagination)}})}handlePagination(e){let t=n(i({},this.pagination),{page:e.pageIndex+1,per_page:e.pageSize});this.loadPromptHIstory(t)}sortFunction(e){let t=n(i({},this.pagination),{order:e.direction,order_by:e.active});this.loadPromptHIstory(t)}searchFunction(e){let t=n(i({},this.pagination),{search_key:e});this.loadPromptHIstory(t)}getSlideValue(e,t){this.doctorService.enableDisable(t?.id,{}).subscribe({next:a=>{a?.status===200&&this.toasterService.showToaster({title:"Success",message:a?.message},"success-light")}})}createPrompt(){this.modalService.open(s,{width:"600px",maxHeight:"90vh",data:{isEdit:!1}}).afterClosed().subscribe({next:t=>{t&&this.loadPromptHIstory(this.pagination)}})}getIndex(e){return e+1+this.paginator.pageIndex*this.paginator.pageSize}ngAfterViewChecked(){this.cdr.detectChanges()}static{this.ctorParameters=()=>[{type:p}]}static{this.propDecorators={paginator:[{type:l,args:[f]}],sort:[{type:l,args:[C]}]}}};_=m([c({selector:"app-prompt-list",standalone:!0,imports:[y],template:x,styles:[D]})],_);export{_ as PromptListComponent};
