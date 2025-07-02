import { Component, inject } from '@angular/core';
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
  showModal = false;
  showFilters = false;

  logService = inject(AuditTrackingService);
  toasterService = inject(ToasterService);
  commonService = inject(CommonService);
  dialog = inject(MatDialog);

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
    const filters = this.searchForm.value;
    this.fetchLogAcitivity(
      filters.search || '',
      1,
      this.paginationConfig.per_page,
      filters.status,
      filters.from_date,
      filters.to_date,
      filters.user_id
    );
  }

  clearFilters() {
    this.searchForm.patchValue({
      search: '',
      status: '',
      from_date: '',
      to_date: '',
      user_id: ''
    });
    this.fetchLogAcitivity();
  }

  toggleFilters() {
    this.showFilters = !this.showFilters;
  }

  onPageChange(event: PageEvent) {
    console.log(event);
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
    this.logService.exportAuditLog({
      status: filters.status || '',
      from_date: filters.from_date || '',
      to_date: filters.to_date || '',
      user_id: filters.user_id || ''
    }).pipe(takeUntil(this.destroy$)).subscribe({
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
      toDate: new FormControl(''),
      fromDate: new FormControl(''),
      userName: new FormControl('')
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
          console.log(response);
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
