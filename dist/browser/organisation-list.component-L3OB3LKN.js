import{a as s}from"./chunk-YEMDY3AA.js";import{a as S}from"./chunk-R6CJEEHJ.js";import"./chunk-KHRIAJVZ.js";import"./chunk-TOLZ7LVK.js";import{A as b,b as g,c as p,o as u,p as f,r as C,u as D,z as v}from"./chunk-2H3HX4TH.js";import"./chunk-5NLL5WLP.js";import"./chunk-PZQVK5UF.js";import"./chunk-7IWRDXS4.js";import{F as c,Rb as h,ha as o,jb as l,l as m,vb as d}from"./chunk-OPMJ6RVE.js";import{a as n,b as r}from"./chunk-WWX6BADO.js";var y=`<div class="organisationListWrapper mt-4">
  <div class="tableWrapper1">
    <div class="header d-flex align-items-center justify-content-between mx-3">
      <div class="title">
        <h4>Organisation's Listing</h4>
      </div>
      <div class="action d-flex align-items-center justify-content-between my-3">
        <div class="filterToolbar">
          <form [formGroup]="searchForm">
            <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">
          </form>
        </div>
        <button class="submit-btn1 btn d-flex align-items-center justify-content-center" style="width: auto;"
          (click)="createOrganisation()"><mat-icon class="me-2">add</mat-icon> Create Organisation</button>
      </div>
    </div>
    <div class="tableWrapper m-3">
      <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">
        <ng-container matColumnDef="Sr no">
          <th mat-header-cell *matHeaderCellDef> Sr no </th>
          <td mat-cell *matCellDef="let element; let i = index;"> {{getIndex(i)}} </td>
        </ng-container>
        <ng-container matColumnDef="Organization Name">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="full_name"> Organization Name </th>
          <td mat-cell *matCellDef="let element"> {{element.fullName}} </td>
        </ng-container>
        <ng-container matColumnDef="Email">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="email"> Email</th>
          <td mat-cell *matCellDef="let element"> {{element.email}} </td>
        </ng-container>
        <ng-container matColumnDef="Country">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="country">Country</th>
          <td mat-cell *matCellDef="let element"> {{element.country}} </td>
        </ng-container>
        <ng-container matColumnDef="Created Date">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at">Created Date</th>
          <td mat-cell *matCellDef="let element">
            {{element.createdDate | date : 'd-MMMM-y'}}
          </td>
        </ng-container>
        <ng-container matColumnDef="Edit">
          <th mat-header-cell *matHeaderCellDef>Edit</th>
          <td mat-cell *matCellDef="let element">
            <button class="btn" (click)="showEditOrganisationModal(element.id)"
              matTooltip="update organisation details">
              <mat-icon>edit</mat-icon>
            </button>
          </td>
        </ng-container>
        <ng-container matColumnDef="View">
          <th mat-header-cell *matHeaderCellDef>View</th>
          <td mat-cell *matCellDef="let element">
            <a [routerLink]="'/home/doctor/doctor-list/'+ element.id" class="btn" matTooltip="view doctor list">
              <mat-icon>visibility</mat-icon>
            </a>
          </td>
        </ng-container>
        <!-- <ng-container matColumnDef="Status">
          <th mat-header-cell *matHeaderCellDef>Status</th>
          <td mat-cell *matCellDef="let element">
            <mat-slide-toggle class="example-margin" #togChecked (change)="getSlideValue($event, element)"
              [color]="'primary'" [matTooltip]="togChecked?.checked?'Disable':'Enable'" [checked]="element?.state_id===1?true:false">
            </mat-slide-toggle>
          </td>
        </ng-container> -->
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
</div>`;var _=`.organisationListWrapper{max-width:1800px;margin:0 auto}
`;var w=class{constructor(t){this.cdr=t,this.displayedColumns=["Sr no","Organization Name","Email","Country","Created Date","Edit","View"],this.dataSource=[],this.pagination={search_key:"",search_column:"",page:1,per_page:10,role_id:1},this.totalCount=0,this.modalService=o(C),this.doctorService=o(S),this.toasterService=o(b),this.dialogRef=o(f,{optional:!0})}ngOnInit(){this.searchForm=new g({search:new p("")}),this.searchForm.get("search")?.valueChanges.pipe(c(500)).subscribe({next:t=>{t?this.searchFunction(t):this.searchFunction("")}})}ngAfterViewInit(){this.dataSource.paginator=this.paginator,this.loadDoctorList(this.pagination)}loadDoctorList(t){this.doctorService.retrieveDoctorHistory(t).subscribe({next:e=>{if(e){let a=e;this.dataSource=a.data.map(i=>({id:i.id,fullName:i.full_name,email:i.email,country:i.country_name,role:i.role,createdDate:i.created_at,edit:"",view:"",state_id:i.state_id})),this.pagination.page=a.meta.current_page,this.pagination.per_page=a.meta.per_page,this.totalCount=a.meta.total,this.dialogRef?.close(!0)}}})}showEditOrganisationModal(t){this.modalService.open(s,{width:"700px",height:"90vh",data:{isEdit:!0,organisationId:t}}).afterClosed().subscribe(a=>{a&&this.loadDoctorList(this.pagination)})}createOrganisation(){this.modalService.open(s,{width:"700px",height:"90vh",data:{isEdit:!1}}).afterClosed().subscribe(e=>{e&&this.loadDoctorList(this.pagination)})}handlePagination(t){let e=r(n({},this.pagination),{page:t.pageIndex+1,per_page:t.pageSize,search_key:this.searchForm.get("search").value});this.loadDoctorList(e)}sortFunction(t){let e=r(n({},this.pagination),{order:t.direction,order_by:t.active});this.loadDoctorList(e)}searchFunction(t){let e=r(n({},this.pagination),{search_key:t});this.loadDoctorList(e)}getIndex(t){return t+1+this.paginator.pageIndex*this.paginator.pageSize}getSlideValue(t,e){this.doctorService.organizationEnableDisable(e?.id,{}).subscribe({next:a=>{a?.status===200&&this.toasterService.showToaster({title:"Success",message:a?.message},"success-light")}})}ngAfterViewChecked(){this.cdr.detectChanges()}static{this.ctorParameters=()=>[{type:h}]}static{this.propDecorators={paginator:[{type:l,args:[u]}],sort:[{type:l,args:[D]}]}}};w=m([d({selector:"app-organisation-list",standalone:!0,imports:[v],template:y,styles:[_]})],w);export{w as OrganisationListComponent};
