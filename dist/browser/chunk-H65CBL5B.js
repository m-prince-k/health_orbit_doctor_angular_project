import{a as T}from"./chunk-RCSGN6VN.js";import{b,c as P,o as v,q as c,r as w,z as l}from"./chunk-E7UTDSF2.js";import{h as S}from"./chunk-RVX4XTUI.js";import{F as y,V as C,ha as s,ia as p,ib as _,jb as D,l as i,vb as n}from"./chunk-OPMJ6RVE.js";import{a as o,b as r,h as f}from"./chunk-WWX6BADO.js";var x=`<div class="patientHistoryWrapper">
  <div class="">
    <div class="header d-flex align-items-center justify-content-between mx-3">
      <div class="title">
        <h4>Patient's History Listing</h4>
      </div>
      <div class="action d-flex align-items-center justify-content-between my-3">
        <div class="filterToolbar">
          <form [formGroup]="searchForm">
            <input class="input-grey-rounded" type="search" placeholder="Search" formControlName="search">
          </form>
        </div>
      </div>
    </div>
    <div class="tableWrapper m-3">
      <table mat-table [dataSource]="dataSource" matSort (matSortChange)="sortFunction($event)">
        <ng-container matColumnDef="Sr no">
          <th mat-header-cell *matHeaderCellDef> Sr no </th>
          <td mat-cell *matCellDef="let element; let i = index"> {{getIndex(i)}} </td>
        </ng-container>
        <ng-container matColumnDef="Patient Name">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_name"> Patient Name </th>
          <td mat-cell *matCellDef="let element"> {{element.PatientName}} </td>
        </ng-container>
        <ng-container matColumnDef="Patient Id">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="patient_id"> Patient Id </th>
          <td mat-cell *matCellDef="let element"> {{element.PatientId}} </td>
        </ng-container>
        <!-- <ng-container matColumnDef="Audio">
          <th mat-header-cell *matHeaderCellDef> Audio </th>
          <td mat-cell *matCellDef="let element; let i =index">
            <audio controls #audioControl (play)="onPlay(i)">
              <source [src]="element.audioFileURL" type="audio/mp3">
            </audio>
          </td>
        </ng-container> -->
        <ng-container matColumnDef="Prompt Name">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="prompt">Template</th>
          <td mat-cell *matCellDef="let element">
            {{element?.prompt}}
          </td>
        </ng-container>
        <ng-container matColumnDef="Patient Type">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="type_id"> Patient Type </th>
          <td mat-cell *matCellDef="let element">
            {{element.typeId === 1 ? 'IPD': element.typeId ? 'OPD' : 'none'}}
          </td>
        </ng-container>

        <ng-container matColumnDef="Status">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="progress_status">Status</th>
          <td mat-cell *matCellDef="let element">
            @if(element.progressStatus){
              <span class="completionTag" [ngStyle]="{'background-color':element.progressStatus !== '4' ? '#8d79f4':'#339133'}">{{completedStatus[element.progressStatus]}}</span>
            }
          </td>
        </ng-container>
        
        <ng-container matColumnDef="Created Date">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="created_at"> Created Date </th>
          <td mat-cell *matCellDef="let element">
            {{element.createdDate | date : 'd-MMMM-y'}}
          </td>
        </ng-container>
        <!-- <ng-container matColumnDef="Transcript">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="transcript"> Transcript </th>
          <td mat-cell *matCellDef="let element">
            <button class="d-flex align-items-center btn" color="primary" matTooltip="View Transcript"
              matTooltipPosition="above" (click)="showModal(element.transcript, 'Transcript')">
              <mat-icon class="me-2">subject</mat-icon>
            </button>
          </td>
        </ng-container> -->
        <!-- <ng-container matColumnDef="Summary">
          <th mat-header-cell *matHeaderCellDef mat-sort-header="summary"> Summary </th>
          <td mat-cell *matCellDef="let element">
            <button class="d-flex align-items-center btn" color="primary"
              (click)="showModal(element.summary, 'Summary')" matTooltip="View Summary" matTooltipPosition="above">
              <mat-icon class="me-2">description</mat-icon>
            </button>
          </td>
        </ng-container> -->
        <ng-container matColumnDef="Report">
          <th mat-header-cell *matHeaderCellDef>Report</th>
          <td mat-cell *matCellDef="let element">
            <a class="btn" matTooltip="download pdf"
              [href]="element.reportUrl" [attr.download]="element?.PatientId">
              <mat-icon>download</mat-icon>
            </a>
          </td>
        </ng-container>
        <ng-container matColumnDef="View Details">
          <th mat-header-cell *matHeaderCellDef>View Details</th>
          <td mat-cell *matCellDef="let element">
            <a [routerLink]="'/home/patient/patient-details/'+ element.id">

              <mat-icon>visibility</mat-icon>
            </a>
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
      <mat-paginator [pageSizeOptions]="[5, 10, 20]" showFirstLastButtons="true" [pageSize]="pagination.per_page"
        [length]="totalCount" (page)="handlePagination($event)" aria-label="Select page of periodic elements">
      </mat-paginator>
    </div>
  </div>
</div>`;var I=`.patientHistoryWrapper{max-width:1800px;margin:0 auto}.patientHistoryWrapper .patientListWrapper{background:#a799f170;height:100%}.patientHistoryWrapper .tableWrapper{margin:10px 0;border:1px solid #ddd;overflow-x:auto}.patientHistoryWrapper .viewBtn{background:#4b49ac;color:#fff}.patientHistoryWrapper .noData{text-align:center;margin:30px 0}.patientHistoryWrapper .completionTag{padding:4px;text-align:center;color:#fff;border-radius:50px}
`;var H=`<div mat-dialog-title class="d-flex align-items-center justify-content-between p-4">
  <h2>{{data.modalTitle}}</h2>
  <button class="btn" [mat-dialog-close]="true">
    <mat-icon>close</mat-icon>
  </button>

</div>
<mat-dialog-content>

  @if (data && data.data) {
  @if(data.modalTitle === 'Transcript'){
  <p>{{data.data}}</p>

  }@else if (data.modalTitle === 'Summary') {
  <p [innerText]="data.data"></p>

  }@else if (data.modalTitle === 'Optimized Transcript') {
  <p>{{data.data}}</p>
  }@else if (data.modalTitle === 'Citations') {
  <ul>
    @for (item of data.data; track $index) {
    <li>
      <p>{{item?.start}}</p>
      <p>{{item?.text}}</p>
    </li>
    }
  </ul>
  }
  }@else {
  <p>No Data Available</p>
  }
</mat-dialog-content>
<!-- <mat-dialog-actions align="end">
  <button mat-button mat-dialog-close color="primary">Close</button>
</mat-dialog-actions> -->`;var R="";var h=class{constructor(t){this.data=t}static{this.ctorParameters=()=>[{type:void 0,decorators:[{type:p,args:[c]}]}]}};h=i([n({selector:"app-transcript-dialoge",standalone:!0,imports:[l],template:H,styles:[R]})],h);var N=`<h2 mat-dialog-title>Summary</h2>
<mat-dialog-content>

  @if (data.summary) {
    <p [innerText]="data.summary"></p>
  }@else {
    <p>no summary</p>
  }
</mat-dialog-content>
<mat-dialog-actions align="end">
  <button mat-button mat-dialog-close color="primary">Close</button>
</mat-dialog-actions>`;var M="";var u=class{constructor(t){this.data=t}static{this.ctorParameters=()=>[{type:void 0,decorators:[{type:p,args:[c]}]}]}};u=i([n({selector:"app-summary-dialoge",standalone:!0,imports:[l],template:N,styles:[M]})],u);var A=class{constructor(){this.displayedColumns=["Sr no","Patient Name","Patient Id","Patient Type","Prompt Name","Status","Created Date","Report","View Details"],this.dataSource=[],this.pagination={search_key:"",search_column:"",page:1,per_page:10},this.totalCount=0,this.modalService=s(w),this.patientService=s(T),this.activatedRoute=s(S),this.completedStatus={0:"Patient Added",1:"Transcript Completed",2:"Optimize Transcript Completed",3:"Summary Completed",4:"Completed"}}ngOnInit(){let t=this.activatedRoute.snapshot.paramMap.get("id");t&&(this.patientId=t,localStorage.setItem("doctorId",this.patientId)),this.searchForm=new b({search:new P("")}),this.searchForm.get("search")?.valueChanges.pipe(y(500),C(a=>f(this,null,function*(){return this.loadPatientHistory(r(o({},this.pagination),{search_key:a}))}))).subscribe()}ngAfterViewInit(){this.dataSource.paginator=this.paginator,this.loadPatientHistory(this.pagination)}loadPatientHistory(t){let a=r(o({},t),{created_by_id:+this.patientId});this.patientService.retrievePatientHistory(a).subscribe({next:m=>{if(m){let d=m;this.dataSource=d.data.map(e=>({id:e.id,PatientName:e.patient_name,PatientId:e.patient_id,audio:e.audio_file,typeId:e.type_id,audioFileURL:e.file_url,prompt:e.prompt,progressStatus:e.progress_status,createdDate:e.created_at,transcript:e.transcript,optimizedSummary:e.optimize_transcript,citation:e.citation,summary:e.summary,reportUrl:e.report_url?e.report_url.trim():""})),this.pagination.page=d.meta.current_page,this.pagination.per_page=d.meta.per_page,this.totalCount=d.meta.total}}})}showModal(t,a){this.modalService.open(h,{width:"800px",data:{data:a==="Citations"?JSON.parse(t):t,modalTitle:a}})}showsummaryModal(t){this.modalService.open(u,{width:"800px",data:{summary:t}})}handlePagination(t){let a=r(o({},this.pagination),{page:t.pageIndex+1,per_page:t.pageSize,search_key:this.searchForm.get("search").value});this.loadPatientHistory(a)}sortFunction(t){let a=r(o({},this.pagination),{order:t.direction,order_by:t.active});this.loadPatientHistory(a)}searchFunction(t){let a=r(o({},this.pagination),{search_key:t});this.loadPatientHistory(a)}getIndex(t){return t+1+this.paginator.pageIndex*this.paginator.pageSize}downloadReport(t){this.patientService.downloadReport(t).subscribe()}onPlay(t){Array.from(this.audioControl).forEach((a,m)=>{m!==t&&a.nativeElement.pause()})}static{this.propDecorators={paginator:[{type:D,args:[v]}],audioControl:[{type:_,args:["audioControl"]}]}}};A=i([n({selector:"app-patient-history",standalone:!0,imports:[l],template:x,styles:[I]})],A);export{A as a};
