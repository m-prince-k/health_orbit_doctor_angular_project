import{a as y}from"./chunk-H2C3S6WY.js";import{a as b}from"./chunk-UKRVQGXP.js";import{a as _}from"./chunk-7COQE6TN.js";import"./chunk-KHRIAJVZ.js";import{b as c}from"./chunk-TOLZ7LVK.js";import{a as x}from"./chunk-4H3NRNTM.js";import"./chunk-HUYSEPN2.js";import"./chunk-VFNXWVHD.js";import{b as h,c as p,o as g,r as u,u as f,z as C}from"./chunk-4VTRN7CA.js";import"./chunk-5NLL5WLP.js";import"./chunk-LNJG4CY6.js";import"./chunk-7IWRDXS4.js";import{F as m,ha as n,jb as l,l as s,vb as d}from"./chunk-OPMJ6RVE.js";import{a as r,b as i}from"./chunk-WWX6BADO.js";var v=`<div class="adminDashboard mt-4">
  <div class="container-fluid">
    <app-chartview [chartAuth]="'Admin'"></app-chartview>
    <div class="tableWrapper p-3">
      <div class="header d-flex align-items-center justify-content-between">
        <div class="title">
          <h4>User's Listing</h4>
        </div>
        <div class="action d-flex align-items-center justify-content-between my-3">
          <div class="filter" [matMenuTriggerFor]="filterMenu">
            <span class="d-flex">
              <mat-icon class="me-1">filter_list</mat-icon> <span>Filter</span>
            </span>
            <mat-menu #filterMenu="matMenu" yPosition="below" xPosition="before">
              <button mat-menu-item (click)="getFiltered('')">Clear</button>
              <button mat-menu-item [ngClass]="{'flt_active': filter_search_key===2}" (click)="getFiltered('doctor')">Doctor</button>
              <button mat-menu-item [ngClass]="{'flt_active': filter_search_key===1}"  (click)="getFiltered('organization')">Organization</button>
            </mat-menu>
          </div>
          <div class="filterToolbar">
            <form [formGroup]="searchForm">
              <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">
            </form>
          </div>
        </div>
      </div>
      <div class="tableWrapper mb-3">
        <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">
          <ng-container matColumnDef="Sr no">
            <th mat-header-cell *matHeaderCellDef> Sr no </th>
            <td mat-cell *matCellDef="let element; let i = index;"> {{getIndex(i)}} </td>
          </ng-container>
          <ng-container matColumnDef="Full Name">
            <th mat-header-cell *matHeaderCellDef mat-sort-header="full_name"> Full Name </th>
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
          <ng-container matColumnDef="Role">
            <th mat-header-cell *matHeaderCellDef>Role</th>
            <td mat-cell *matCellDef="let element"> {{element.role}} </td>
          </ng-container>
          <ng-container matColumnDef="Created Date">
            <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at">Created Date</th>
            <td mat-cell *matCellDef="let element">
              {{element.createdDate | date : 'd-MMMM-y'}}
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
</div>`;var w=`.adminDashboard{max-width:1800px;margin:0 auto}.detailsCard{background-color:#f4e8ff;color:#000;padding:12px 20px;display:flex;align-items:center;justify-content:center;flex-direction:column;border-radius:12px;margin:0 0 12px}.detailsCard:nth-of-type(1){background-color:#fff4de}.detailsCard:nth-of-type(2){background-color:#dcfce7}.detailsCard:nth-of-type(3){background-color:#ffe2e6}.chart-list{margin:24px 0;display:flex;width:100%;flex-wrap:wrap;gap:24px;justify-content:center}.chart-list .chart,.chart-list .ptchart,.chart-list .drchart,.chart-list .orgchart,.chart-list .card-box{transition:.5s;border:0;border-radius:.55rem;box-shadow:0 1px 2px #0000001f;padding:12px 16px;width:23%;position:relative}@media (max-width: 1300px){.chart-list .chart,.chart-list .ptchart,.chart-list .drchart,.chart-list .orgchart,.chart-list .card-box{width:23%}}@media (max-width: 900px){.chart-list .chart,.chart-list .ptchart,.chart-list .drchart,.chart-list .orgchart,.chart-list .card-box{width:48%}}@media (max-width: 680px){.chart-list .chart,.chart-list .ptchart,.chart-list .drchart,.chart-list .orgchart,.chart-list .card-box{width:100%}}.chart-list .chart .menu,.chart-list .ptchart .menu,.chart-list .drchart .menu,.chart-list .orgchart .menu,.chart-list .card-box .menu{position:absolute;top:6px;right:6px;cursor:pointer;background-color:transparent;border-radius:4px;padding:0 2px}.chart-list .chart .menu mat-icon,.chart-list .ptchart .menu mat-icon,.chart-list .drchart .menu mat-icon,.chart-list .orgchart .menu mat-icon,.chart-list .card-box .menu mat-icon{margin-bottom:-5px}.chart-list .orgchart{background-color:#f4e8ff}.chart-list .drchart{background-color:#fff4de}.chart-list .ptchart{background-color:#dcfce7}::ng-deep .mat-mdc-menu-panel{min-width:160px!important;max-width:160px!important}::ng-deep .mat-mdc-menu-panel .mat-mdc-menu-item-text{font-size:14px!important}::ng-deep .mat-mdc-menu-panel .mat-mdc-menu-item{min-height:32px!important}.flt_active{background:#170dfdad;color:#fff}
`;var D=class{constructor(){this.displayedColumns=["Sr no","Full Name","Email","Country","Role","Created Date"],this.dataSource=[],this.pagination={search_key:"",search_column:"",page:1,per_page:10,role_id:0},this.totalCount=0,this.filter_search_key="",this.modalService=n(u),this.doctorService=n(_),this.commonService=n(x),this.statsCount=[],this.cardBackgroundColor=["rgb(244 232 255)","rgb(255 244 222)","rgb(220 252 231)","rgb(255 226 230)"]}ngOnInit(){this.searchForm=new h({search:new p("")}),this.searchForm.get("search")?.valueChanges.pipe(m(500)).subscribe({next:t=>{t?this.searchFunction(t):this.searchFunction("")}}),this.getTotalCount()}getTotalCount(){this.commonService.getTotalCount().subscribe({next:t=>{t&&(this.statsCount=t?.data)}})}ngAfterViewInit(){this.dataSource.paginator=this.paginator,this.loadPatientHIstory(this.pagination)}loadPatientHIstory(t){this.doctorService.retrieveDoctorHistory(t).subscribe({next:e=>{if(e){let o=e;this.dataSource=o.data.map(a=>({id:a.id,fullName:a.full_name,email:a.email,country:a.country_name,role:a.role,createdDate:a.created_at})),this.pagination.page=o.meta.current_page,this.pagination.per_page=o.meta.per_page,this.totalCount=o.meta.total}}})}showEditOrganisationModal(t){this.modalService.open(y,{width:"800px",height:"90vh",data:{isEdit:!0,organisationId:t}})}handlePagination(t){let e=i(r({},this.pagination),{page:t.pageIndex+1,per_page:t.pageSize});this.loadPatientHIstory(i(r({},e),{search_key:this.filter_search_key,search_column:this.filter_search_key!==""?"role_id":""}))}sortFunction(t){let e=i(r({},this.pagination),{order:t.direction,order_by:t.active});this.loadPatientHIstory(e)}searchFunction(t){let e=i(r({},this.pagination),{search_key:t});this.loadPatientHIstory(e)}getFiltered(t){this.filter_search_key=t==="doctor"?c.ROLE_D:t==="organization"?c.ROLE_O:"";let e=i(r({},this.pagination),{search_key:this.filter_search_key,search_column:this.filter_search_key!==""?"role_id":""});this.loadPatientHIstory(e)}getIndex(t){return t+1+this.paginator.pageIndex*this.paginator.pageSize}static{this.propDecorators={paginator:[{type:l,args:[g]}],sort:[{type:l,args:[f]}]}}};D=s([d({selector:"app-home",standalone:!0,imports:[C,b],template:v,styles:[w]})],D);export{D as HomeComponent};
