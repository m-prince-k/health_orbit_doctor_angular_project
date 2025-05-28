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


  onPageChange(event: PageEvent) {
    console.log(event);
    this.fetchLogAcitivity('', event.pageIndex + 1, event.pageSize);
  }


  exportCSV() {
    this.logService.exportAuditLog().pipe(takeUntil(this.destroy$)).subscribe({
      next: (response: any) => {
        if (response) {
          this.commonService.downloadCSV(response, 'auditReport')
        }
      }
    })
  }

  initForm() {
    this.searchForm = new FormGroup({
      search: new FormControl('')
    })
  }

  fetchLogAcitivity(searchKey = '', page = 1, perPage = 10) {
    this.logService.getAuditLog(searchKey, page, perPage).pipe(takeUntil(this.destroy$)).subscribe({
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
