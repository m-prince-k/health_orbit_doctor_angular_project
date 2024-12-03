import{a as f}from"./chunk-6XOQ5CM2.js";import{a as m}from"./chunk-R6CJEEHJ.js";import{b as S}from"./chunk-B2D4CB23.js";import{b as _}from"./chunk-T5RAYPEI.js";import{b as x,c as v,o as D,p as C,r as y,z as d}from"./chunk-2H3HX4TH.js";import{h as b}from"./chunk-PZQVK5UF.js";import{F as s,ha as i,jb as u,l as n,vb as c,xb as g}from"./chunk-OPMJ6RVE.js";import{a as r,b as l}from"./chunk-WWX6BADO.js";var k=`<div class="doctorListWrapper">\r
  <div class="tableWrapper1 p-3 m-3">\r
    <div class="header d-flex align-items-center justify-content-between mx-3">\r
      <div class="title">\r
        <h4>Doctor's Listing</h4>\r
      </div>\r
      <div class="action d-flex align-items-center justify-content-between my-3">\r
        <div class="filterToolbar">\r
          <form [formGroup]="searchForm">\r
            <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">\r
          </form>\r
        </div>\r
        @if(!isDashboard){\r
        <button class="add-doctor btn d-flex align-items-center justify-content-center" style="width: auto;"\r
          (click)="createDoctor()"><mat-icon class="me-2">add</mat-icon><p class="body mb-0">Create Doctor</p></button>\r
         @if(authService.loginRole === 'Admin'){\r
          <button class="btn exportToCSV  d-flex align-items-center justify-content-center" (click)="exportToCSV()">\r
            <mat-icon> import_export</mat-icon>\r
            <p class="mb-0 body">Export to CSV</p>\r
          </button>\r
         }\r
        <!-- <button class="btn submit-btn1 d-flex align-items-center justify-content-center" style="width: auto;"\r
            (click)="giveFeatures()" matTooltipPosition="above" matTooltip="Features and Flag"><mat-icon>settings</mat-icon></button> -->\r
        }\r
      </div>\r
    </div>\r
\r
    <div class="tableWrapper my-3">\r
      <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">\r
        <ng-container matColumnDef="Sr no">\r
          <th mat-header-cell *matHeaderCellDef> Sr no </th>\r
          <td mat-cell *matCellDef="let element; let i = index;"> {{getIndex(i)}} </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Doctor Name">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="full_name"> Doctor Name </th>\r
          <td mat-cell *matCellDef="let element"> {{element.fullName}} </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Email">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="email"> Email</th>\r
          <td mat-cell *matCellDef="let element"> {{element.email}} </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Role">\r
          <th mat-header-cell *matHeaderCellDef>Role</th>\r
          <td mat-cell *matCellDef="let element"> {{element.role}} </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Specialities">\r
          <th mat-header-cell *matHeaderCellDef>Specialities</th>\r
          <td mat-cell *matCellDef="let element">\r
            @if(element.specialities && element.specialities.length){\r
            @for (item of element.specialities; track $index; let isLast = $last; let isFirst = $first) {\r
\r
            @if(item.name){\r
            <span>{{item.name}}{{!isLast ? ', ':''}}</span>\r
            }\r
            }\r
            }\r
          </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Country">\r
          <th mat-header-cell *matHeaderCellDef>Country</th>\r
          <td mat-cell *matCellDef="let element">{{element.country}}</td>\r
        </ng-container>\r
        <ng-container matColumnDef="Organization Name">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="created_by">Organization Name</th>\r
          <td mat-cell *matCellDef="let element"> {{element.orgName}} </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Created Date">\r
          <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at">Created Date</th>\r
          <td mat-cell *matCellDef="let element">\r
            {{element.createdDate | date : 'd-MMMM-y'}}\r
          </td>\r
        </ng-container>\r
        <ng-container matColumnDef="Actions">\r
          <th mat-header-cell *matHeaderCellDef>Actions</th>\r
          <td mat-cell *matCellDef="let element">\r
            @if(!isDashboard){\r
            <button class="btn" (click)="showDoctorEditForm(element.id)">\r
              <mat-icon>edit</mat-icon>\r
            </button>\r
            }\r
            @if(authService.loginRole !== 'Admin'){\r
            <a [routerLink]="'/home/patient/patient-history/'+ element.id" class="btn">\r
              <mat-icon>visibility</mat-icon>\r
            </a>\r
            }\r
          </td>\r
        </ng-container>\r
        <ng-container>\r
          <tr class="mat-row text-center" *matNoDataRow style="height: 60px;">\r
            <td class="mat-cell" [attr.colspan]="displayedColumns.length"> No Data Available.</td>\r
          </tr>\r
        </ng-container>\r
        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>\r
        <tr mat-row *matRowDef="let row; columns: displayedColumns;" [id]="row.id"></tr>\r
      </table>\r
    </div>\r
    <mat-paginator [pageSizeOptions]="[10, 20, 30]" [pageSize]="pagination.per_page" [length]="totalCount"\r
      showFirstLastButtons="true" (page)="handlePagination($event)" aria-label="Select page of periodic elements">\r
    </mat-paginator>\r
  </div>\r
</div>`;var w=`.doctorListWrapper{max-width:1800px;margin:0 auto}.doctorListWrapper .action .filterToolbar{margin-right:12px}.doctorListWrapper .action .exportToCSV,.doctorListWrapper .action .add-doctor{border:1px solid #827198;border-radius:64px;margin-right:12px;padding:8px 12px}.doctorListWrapper .action .exportToCSV mat-icon,.doctorListWrapper .action .add-doctor mat-icon{margin-right:8px}.doctorListWrapper .action .exportToCSV:hover,.doctorListWrapper .action .add-doctor:hover{background:#4b26d2;border:1px solid #4B26D2;color:#fff}
`;var F=`<div class="features-fluid">
    <button class="closemodel btn" [mat-dialog-close]="true" (click)="closeModel(false)">
        <mat-icon>close</mat-icon>
    </button>
    <div class="features-list">
        <form class="feature-form">
            <mat-label class="control-label">Features and Flags</mat-label>
            @if (featuresListing.length) {
            @for (feature of featuresListing; track $index) {
            <div class="listing">
                <div class="feature">
                    <span class="name">{{feature.name}} </span>
                    <mat-icon class="ms-2" [matTooltip]="feature.description"
                        matTooltipPosition="above">info_outline</mat-icon>
                </div>
                <mat-slide-toggle [checked]="feature?.checked" [name]="feature?.name" color="primary"
                    (change)="getSlideValue($event, feature)"></mat-slide-toggle>
            </div>
            <div class="flag-data">
                <form>
                    <mat-form-field class="example-chip-list" appearance="outline">
                        <mat-chip-grid #chipGrid aria-label="Doctor selection">
                            @for (doctor of feature.selectedDoctor; track $index) {
                            <mat-chip-row (removed)="remove(doctor, feature)">
                                <span [matTooltip]="doctor?.email"
                                    matTooltipPosition="above">{{doctor?.full_name}}</span>
                                <button matChipRemove
                                    [attr.aria-label]="'remove ' + doctor?.full_name"><mat-icon>cancel</mat-icon></button>
                            </mat-chip-row>
                            }
                        </mat-chip-grid>
                        <input placeholder="Search doctor..." (input)="searchDoctors($event)"
                            [matChipInputFor]="chipGrid" [matAutocomplete]="auto" />
                        <mat-autocomplete #auto="matAutocomplete" (optionSelected)="selected($event, feature)">
                            @for (alldr of allDoctors; track alldr?.id) {
                            <!-- <mat-option>
                                <mat-checkbox [checked]="isAllSelected" (change)="toggleSelectAll()"
                                    (click)="$event.stopPropagation()">
                                    Select All
                                </mat-checkbox>
                            </mat-option> -->
                            <mat-option [value]="alldr">
                                <mat-checkbox color="primary" [checked]="false">
                                    <span>{{alldr?.email}}</span></mat-checkbox>
                            </mat-option>
                            }
                        </mat-autocomplete>
                    </mat-form-field>
                </form>
            </div>
            }
            }@else{
            <p class="text-center">Features not found!</p>
            }
        </form>
    </div>
    <div class="action my-3 d-flex justify-content-end">
        <button class="submit-btn1 btn" (click)="saveFeatures()"><mat-icon>save</mat-icon>Save</button>
    </div>
</div>`;var I=`.features-fluid{padding:16px;position:relative}.features-fluid .closemodel{position:absolute;top:0;right:0}.features-fluid .flag-data{padding:10px 0}.features-fluid .flag-data .example-chip-list{width:100%}.features-fluid .features-list .feature-form .listing{display:flex;padding:6px 4px;margin:4px 0;justify-content:space-between}.features-fluid .features-list .feature-form .listing mat-slide-toggle{margin-right:4px}.features-fluid .features-list .feature-form .listing .feature{display:flex}.features-fluid .features-list .feature-form .listing .feature mat-icon{cursor:pointer}.features-fluid .features-list .feature-form .listing .feature .name{font-size:16px;font-weight:600}.features-fluid .action{display:flex;align-items:center;justify-content:space-between}.features-fluid .action button{display:flex;align-items:center;padding:4px 8px}.features-fluid .action button mat-icon{font-size:18px;width:18px;height:18px;margin-right:6px}.features-fluid .control-label{font-size:18px;font-weight:600}mat-chip-grid{max-height:80px;overflow:auto}mat-chip-grid::-webkit-scrollbar{width:12px}mat-chip-grid::-webkit-scrollbar-track{background:#f1f1f1}mat-chip-grid::-webkit-scrollbar-thumb{background:#888;border-radius:10px}mat-chip-grid::-webkit-scrollbar-thumb:hover{background:#555}mat-chip-grid{scrollbar-width:thin;scrollbar-color:#888 #f1f1f1}mat-chip-grid::-ms-scrollbar{width:12px}mat-chip-grid::-ms-scrollbar-track{background:#f1f1f1}mat-chip-grid::-ms-scrollbar-thumb{background:#888;border-radius:10px}mat-chip-grid::-ms-scrollbar-thumb:hover{background:#555}
`;var p=class{constructor(){this.dialogRef=i(C,{optional:!0}),this.selectedDoctor=[],this.allDoctors=[],this.doctorService=i(m),this.featuresListing=[]}ngOnInit(){this.loadDoctorsList({search_key:""})}remove(t,e){let a=this.featuresListing.indexOf(e);if(a>=0){let o=this.featuresListing[a].selectedDoctor.indexOf(t);o>=0&&this.featuresListing[a].selectedDoctor.splice(o,1)}}selected(t,e){let a=t.option.value,o=this.featuresListing.indexOf(e);if(o>=0){let h=this.featuresListing[o].selectedDoctor;h.includes(a)||h.push(a)}}searchDoctors(t){let e=t.target.value.toLowerCase();this.loadDoctorsList({search_key:e})}closeModel(t){this.dialogRef?.close(t)}loadDoctorsList(t){let e={search_key:t?.search_key,page:1,per_page:10,role_id:2};this.doctorService.retrieveDoctorHistory(e).pipe(s(300)).subscribe({next:a=>{if(a){let o=a?.data;o.length?this.allDoctors=o:this.allDoctors=[]}}})}loadFeaturesList(){let t={search_key:"",page:1,per_page:10,role_id:2};this.doctorService.getFeatures(t).subscribe({next:e=>{if(e){let a=e?.data;a.length?this.featuresListing=a.map(o=>l(r({},o),{selectedDoctor:[],checked:!1})):this.featuresListing=[]}}})}saveFeatures(){let t=this.featuresListing.map(e=>({feature_id:e?.id,checked:e?.checked,selectedDoctor:e?.selectedDoctor?.map(a=>a?.id)}));this.closeModel(!0)}getSlideValue(t,e){if(t){let a=this.featuresListing.indexOf(e);this.featuresListing[a].checked=t.checked}}};p=n([c({selector:"app-features-flag",standalone:!0,imports:[d],template:F,styles:[I]})],p);var L=class{constructor(){this.isDashboard=!1,this.displayedColumns=["Sr no","Doctor Name","Email","Role","Specialities","Country","Organization Name","Created Date","Actions"],this.dataSource=[],this.pagination={search_key:"",search_column:"",page:1,per_page:10,role_id:2},this.totalCount=0,this.modalService=i(y),this.doctorService=i(m),this.activatedRoute=i(b),this.commonService=i(S),this.authService=i(_)}ngOnInit(){this.searchForm=new x({search:new v("")});let t=this.activatedRoute.snapshot.paramMap.get("id");t&&(this.organisationId=t),this.searchForm.get("search")?.valueChanges.pipe(s(500)).subscribe({next:e=>{e?this.searchFunction(e):this.searchFunction("")}})}ngAfterViewInit(){this.dataSource.paginator=this.paginator,this.loadPatientHIstory(this.pagination)}loadPatientHIstory(t){this.organisationId&&(t=l(r({},t),{created_by_id:this.organisationId})),this.doctorService.retrieveDoctorHistory(t).subscribe({next:e=>{if(e){let a=e;a.data.length?this.dataSource=a.data.map(o=>({id:o.id,fullName:o.full_name,email:o.email,role:o.role,specialities:o.specialities,country:o.country_name,createdDate:o.created_at,orgName:o.created_by?o.created_by:"Individual",actions:""})):this.dataSource=[],this.pagination.page=a.meta.current_page,this.pagination.per_page=a.meta.per_page,this.totalCount=a.meta.total}}})}handlePagination(t){let e=l(r({},this.pagination),{page:t.pageIndex+1,per_page:t.pageSize,search_key:this.searchForm.get("search").value});this.loadPatientHIstory(e)}sortFunction(t){let e=l(r({},this.pagination),{order:t.direction,order_by:t.active});this.loadPatientHIstory(e)}showDoctorEditForm(t){this.modalService.open(f,{width:"600px",maxHeight:"90vh",data:{isEdit:!0,doctorId:t,organisationId:this.organisationId}}).afterClosed().subscribe(a=>{a&&this.loadPatientHIstory(this.pagination)})}searchFunction(t){let e=l(r({},this.pagination),{search_key:t});this.loadPatientHIstory(e)}createDoctor(){this.modalService.open(f,{width:"600px",maxHeight:"90vh",data:{isEdit:!1,organisationId:this.organisationId}}).afterClosed().subscribe(e=>{e&&this.loadPatientHIstory(this.pagination)})}getIndex(t){return t+1+this.paginator.pageIndex*this.paginator.pageSize}giveFeatures(){this.modalService.open(p,{width:"600px",maxHeight:"90vh",data:{},disableClose:!0}).afterClosed().subscribe(e=>{})}exportToCSV(){this.doctorService.downloadDoctorReport().subscribe({next:t=>{t&&this.commonService.exportDataToCSV(t,"doctor-report")}})}static{this.propDecorators={isDashboard:[{type:g}],paginator:[{type:u,args:[D]}]}}};L=n([c({selector:"app-doctor-list",standalone:!0,imports:[d],template:k,styles:[w]})],L);export{L as a};
