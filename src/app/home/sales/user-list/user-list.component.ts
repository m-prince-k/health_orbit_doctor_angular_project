import { Component, inject, ViewChild } from '@angular/core';
import { DoctorListResponse, HistoryPayload } from '../../../shared/modal/payload.modal';
import { FormGroup, FormControl } from '@angular/forms';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../shared/services/auth.service';
import { CommonService } from '../../../shared/services/common.service';
import { DateService } from '../../../shared/services/date.service';
import { DoctorService } from '../../../shared/services/doctor.service';
import { SharedModule } from '../../../shared/shared.module';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent {
    displayedColumns: string[] = ['Sr no', 'Doctor Name', 'Email', 'Country', 'Created Date'];
    dataSource = <any>([]);
    pagination: HistoryPayload = {
      search_key: '',
      search_column: '',
      page: 1,
      per_page: 10,
      role_id: 2,
    }
    totalCount: number = 0;
    @ViewChild(MatPaginator) paginator!: MatPaginator;
    organisationId!: string
    searchForm!: FormGroup;
    doctorService = inject(DoctorService)
    activatedRoute = inject(ActivatedRoute);
    commonService = inject(CommonService);
    authService = inject(AuthService);
    dateService = inject(DateService);
  
    ngOnInit() {
      this.searchForm = new FormGroup({
        search: new FormControl('')
      })
      const organisationId = this.activatedRoute.snapshot.paramMap.get('id');
      if (organisationId) {
        this.organisationId = organisationId;
      }
    }
  
    ngAfterViewInit(): void {
      this.dataSource.paginator = this.paginator;
      this.loadPatientHIstory(this.pagination);
    }
  
    loadPatientHIstory(payload: HistoryPayload) {
      if (this.organisationId) {
        payload = { ...payload , created_by_id:this.organisationId }
      }
      this.doctorService.retrieveDoctorHistory(payload).subscribe({
        next: (response: any) => {
          if (response) {
            const list = response as DoctorListResponse;
            if (list.data.length) {
              this.dataSource = list.data.map((doctorList) => {
                return { 
                  id: doctorList.id, 
                  fullName: doctorList.full_name, 
                  email: doctorList.email, 
                  role: doctorList.role, 
                  specialities: doctorList.specialities, 
                  country:doctorList.country_name,
                  createdDate: doctorList.created_at && this.dateService.formatToDDMMYYYY(doctorList.created_at),
                  orgName: doctorList.created_by ? doctorList.created_by : 'Individual' ,
                  actions: '' }
              });
            } else {
              this.dataSource = [];
            }
            this.pagination.page = list.meta.current_page;
            this.pagination.per_page = list.meta.per_page;
            this.totalCount = list.meta.total;
  
          }
        }
      })
    }
  
    handlePagination(event: PageEvent) {
   
        const paginationPayload = {
          ...this.pagination,
          page: event.pageIndex + 1,
          per_page: event.pageSize,
          search_key:this.searchForm.get('search')!.value
        }
        this.loadPatientHIstory(paginationPayload);
      
    }
  
    sortFunction(sortColumn: Sort) {
      const payload = { ...this.pagination, order: sortColumn.direction, order_by: sortColumn.active }
      this.loadPatientHIstory(payload);
    }

    getIndex(index: number): number {
      return index + 1 + this.paginator.pageIndex * this.paginator.pageSize;
    }
  
    exportToCSV(){
      this.doctorService.downloadDoctorReport().subscribe({
        next:(response:any)=>{
          if(response){
            this.commonService.exportDataToCSV(response, 'doctor-report');
          }
        }
      })
    }
}