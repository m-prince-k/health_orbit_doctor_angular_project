import { Component, inject, ViewChild } from '@angular/core';
import { AuditTrackingService } from '../../service/audit-tracking.service';
import { Subject, takeUntil } from 'rxjs';
import { SharedModule } from '../../../shared/shared.module';
import { ToasterService } from '../../../shared/services/toaster.service';
import { FormControl, FormGroup } from '@angular/forms';
import { LOGDATA, LOGRESPONSE } from '../../model/audit-tracking.model';
import { CommonService } from '../../../shared/services/common.service';
import { MatDialog } from '@angular/material/dialog';
import { CdkVirtualScrollable } from '@angular/cdk/scrolling';
import { MatPaginator, PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-audit-log',
  imports: [SharedModule],
  templateUrl: './audit-log.component.html',
  styleUrl: './audit-log.component.scss'
})
export class AuditLogComponent {

  displayColumn = ['id', 'name', 'email', 'event', 'created_at', 'view'];
  dataSource: Array<LOGDATA> = [];
  selectedLog: LOGDATA | null = null;
  statusList = ['LOGIN','LOGOUT', 'ERROR', 'CREATED','UPDATED','DELETED']
  showModal = false;
  showFilters = false;

  exportFilters = {
    status: '',
    from_date: '',
    to_date: '',
    user_id: ''
  }

  logService = inject(AuditTrackingService);
  toasterService = inject(ToasterService);
  commonService = inject(CommonService);
  dialog = inject(MatDialog);

  @ViewChild("matPaginator") paginator!: MatPaginator;


  paginationConfig = {
    page: 1,
    per_page: 10,
    totalItems: 0
  }

  searchForm!: FormGroup;
  filterForm!: FormGroup;

  private destroy$: Subject<void> = new Subject<void>();

  ngOnInit() {
    this.fetchLogAcitivity();
    this.initForm();
  }

  getIndex(index: number): number {
    return index + 1 + this.paginator.pageIndex * this.paginator.pageSize;
  }

  filterLog(event: any) {
    const searchValue = (event.target.value as string);
    setTimeout(() => {
      if (searchValue) {
        this.fetchLogAcitivity(searchValue);
      } else {
        this.fetchLogAcitivity('');
      }
    }, 1500)
  }


  applyFilters() {
    const filters = this.filterForm.value;
    this.exportFilters = this.filterForm.value;
    this.showFilters = false;
  }

  clearFilters() {
    this.filterForm.reset();
    this.showFilters = false;
  }

  toggleFilters() {
    this.showFilters = !this.showFilters;
  }

  onPageChange(event: PageEvent) {
    const filters = this.searchForm.value;
    this.fetchLogAcitivity(
      filters.search || '',
      event.pageIndex + 1,
      event.pageSize,
      filters.status,
      filters.from_date,
      filters.to_date,
      filters.user_id
    );
  }

  exportCSV() {
    const filters = this.searchForm.value;
    this.logService.exportAuditLog(this.exportFilters).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response: any) => {
        if (response) {
          this.commonService.downloadCSV(response)
        }
      }
    })
  }

  initForm() {
    this.searchForm = new FormGroup({
      search: new FormControl('')
    });
    this.filterForm = new FormGroup({
      status: new FormControl(''),
      from_date: new FormControl(''),
      to_date: new FormControl(''),
      user_id: new FormControl('')
    });

  }

  fetchLogAcitivity(
    searchKey = '',
    page = 1,
    perPage = 10,
    status = '',
    fromDate = '',
    toDate = '',
    userId = ''
  ) {
    this.logService.getAuditLog(searchKey, page, perPage, status, fromDate, toDate, userId).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response: LOGRESPONSE) => {
        if (response) {
          this.toasterService.showToaster({
            title: 'Success',
            message: response?.message
          }, 'success-light');
          this.paginationConfig.totalItems = response?.meta?.total;
          this.dataSource = response?.data;
        }
      }
    })
  }


  detectBrowser(userAgent:string):{name:string, version:string}{
    if(userAgent){
      return this.commonService.detectBrowser(userAgent)
    }else{
      return {name:'Unknown', version:'0.0.0'}
    }
  }

  showDetails(detailedData: LOGDATA) {
    this.selectedLog = detailedData;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.selectedLog = null;
  }

  ngOnDestroy() {
    this.destroy$.complete();
    this.destroy$.unsubscribe();
  }
}
