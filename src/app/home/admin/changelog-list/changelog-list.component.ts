import { Component, AfterViewChecked, ViewChild, TemplateRef, inject, ChangeDetectorRef } from "@angular/core";
import { FormGroup, FormControl, Validators, FormArray, FormBuilder } from "@angular/forms";
import { MatDialog, MatDialogRef } from "@angular/material/dialog";
import { MatPaginator, PageEvent } from "@angular/material/paginator";
import { MatSort, Sort } from "@angular/material/sort";
import { debounceTime } from "rxjs";
import { DateService } from "../../../shared/services/date.service";
import { PatientService } from "../../../shared/services/patient.service";
import { ToasterService } from "../../../shared/services/toaster.service";
import { SharedModule } from "../../../shared/shared.module";
import { ChangelogService } from "../../../changelog/service/changelog.service";
import { ConfirmComponent } from "../../../shared/components/confirm/confirm.component";

@Component({
  selector: 'app-changelog-list',
  imports: [SharedModule],
  templateUrl: './changelog-list.component.html',
  styleUrl: './changelog-list.component.scss'
})
export class ChangelogListComponent implements AfterViewChecked {

  displayedColumns: string[] = ['version', 'change_log','notify_message', 'created_at','actions'];
  dataSource = <any>([]);
  pagination: any = { search_key: '', search_column: '', order_by: '', order: 'asc', per_page: 10, page: 1 };
  totalCount: number = 0;
  loading: boolean = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild('addEditForm', { static: true }) addEditForm!: TemplateRef<any>;

  modalService = inject(MatDialog);
  commonService = inject(PatientService);
  changelogService = inject(ChangelogService);
  dateService = inject(DateService);
  toasterService = inject(ToasterService);
  fb = inject(FormBuilder);

  searchForm!: FormGroup;
  changelogForm!: FormGroup;

  subBtnName: string = 'Create';
  changelogId!: any;
  dialogRef!: MatDialogRef<TemplateRef<any>>;

  constructor(private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.forminitialize();
    this.setupSearchHandler();
    this.loadChangelogs(); 
  }

  /**
   * Fetches changelog data from API with optional filters
   */
  loadChangelogs(payload: any = {}) {
    const queryParams = {
      ...this.pagination,
      ...payload
    };

    console.log('Loading changelogs with params:', queryParams);
    this.loading = true;

    this.changelogService.listAllVersions(queryParams).subscribe({
      next: (response: any) => {
        console.log('API Response:', response);
        this.loading = false;
        if (response && response.data) {
          this.dataSource = response.data.map((item: any) => {
            // Handle both old string format and new array format
            let changeLogDisplay: { title: string; data: string }[] = [];
            if (Array.isArray(item.change_log)) {
              // New format: change_log is an array of objects with title and data
              changeLogDisplay = item.change_log;
            } else if (typeof item.change_log === 'string') {
              // Old format: change_log is a string - convert to array format for display
              changeLogDisplay = [{
                title: 'Changes',
                data: item.change_log
              }];
            }

            return {
              id: item.id,
              version: item.version,
              platform: item.platform || 'web',
              change_log: changeLogDisplay,
              notify_users: item.notify_users || false,
              notify_message: item.notify_message || '',
              notify_duration_days: item.notify_duration_days || 1,
              created_at: this.dateService.formatToDDMMYYYY(item.created_at)
            };
          });

          console.log('Processed dataSource:', this.dataSource);
          this.totalCount = response.meta?.total || response.data.length;
          this.pagination.page = response.meta?.current_page || 1;
          this.pagination.per_page = response.meta?.per_page || 10;
        } else {
          console.log('No data in response or response is null');
          this.dataSource = [];
        }
      },
      error: (err) => {
        console.error('Error loading changelogs:', err);
        this.loading = false;
        this.dataSource = [];
      }
    });
  }

  /**
   * Handles both edit and delete actions for changelog
   */
  showEditDeleteChangelog(type: string, value: any) {
    this.changelogId = value?.id;

    if (type === 'edit') {
      // Clear existing form array
      while (this.changeLogArray.length !== 0) {
        this.changeLogArray.removeAt(0);
      }

      // Add existing change log entries
      if (value?.change_log && Array.isArray(value.change_log)) {
        // New format: change_log is an array of objects with title and data
        value.change_log.forEach((entry: any) => {
          this.addChangeLogEntry(entry.title, entry.data);
        });
      } else if (typeof value?.change_log === 'string') {
        // Old format: change_log is a string - convert to array format for editing
        this.addChangeLogEntry('Changes', value.change_log);
      } else {
        // Add at least one empty entry
        this.addChangeLogEntry();
      }

      this.changelogForm.patchValue({
        version: value?.version,
        platform: value?.platform || 'web',
        notify_users: value?.notify_users || false,
        notify_message: value?.notify_message || '',
        notify_duration_days: value?.notify_duration_days || 1
      });
      this.subBtnName = 'Update';
      this.dialogRef = this.modalService.open(this.addEditForm, {
        width: '800px',
        maxWidth: '90vw',
        maxHeight: '90vh',
        disableClose: true
      });
    }

    if (type === 'delete') {
      const confirmDialog = this.modalService.open(ConfirmComponent, {
        width: '400px',
        data: {
          title: 'Delete Changelog',
          iconSrc: 'assets/icons/danger.svg',
          message: `Are you sure you want to delete version ${value.version}?`,
          primaryBtnText: 'Cancel',
          secondaryBtnText: 'Delete'
        }
      });

      confirmDialog.afterClosed().subscribe((confirmed: boolean) => {
        if (confirmed) {
          this.deleteChangelog();
        }
      });
    }
  }

  /**
   * Handles create and update of changelog entries
   */
  saveChangelog() {
    if (this.changelogForm.invalid) {
      this.toasterService.showToaster({
        title: 'Error',
        message: 'Please fill all required fields.'
      }, 'error-light');
      return;
    }

    // Validate change log entries
    const changeLogEntries = this.changeLogArray.value;
    const validEntries = changeLogEntries.filter((entry: any) => 
      entry.title && entry.title.trim() && entry.data && entry.data.trim()
    );

    if (validEntries.length === 0) {
      this.toasterService.showToaster({
        title: 'Error',
        message: 'Please add at least one change log entry with title and description.'
      }, 'error-light');
      return;
    }

    const payload = {
      version: this.changelogForm.value.version,
      platform: this.changelogForm.value.platform,
      change_log: validEntries,
      notify_users: this.changelogForm.value.notify_users,
      notify_message: this.changelogForm.value.notify_message,
      notify_duration_days: this.changelogForm.value.notify_duration_days
    };

    if (this.changelogId) {
      this.changelogService.updateVersion(this.changelogId, payload).subscribe({
        next: (res: any) => this.resetFormAfterSave('Version updated successfully'),
        error: (err: any) => this.handleFormError(err)
      });
    } else {
      this.changelogService.createVersion(payload).subscribe({
        next: (res: any) => this.resetFormAfterSave('Version created successfully'),
        error: (err: any) => this.handleFormError(err)
      });
    }
  }

  /**
   * Shared function to reset form state after successful API call
   */
  private resetFormAfterSave(successMsg: string) {
    this.changelogForm.reset();
    this.changeLogArray.clear();
    this.addChangeLogEntry(); 
    this.subBtnName = 'Create';
    this.changelogId = '';
    this.loadChangelogs({ per_page: 10 });
    this.dialogRef.close();

    this.toasterService.showToaster({
      title: 'Success',
      message: successMsg
    }, 'success-light');
  }

  /**
   * Handles API error response for form submission
   */
  private handleFormError(err: any) {
    const status = err?.status;
    const backendMessage = err?.error?.message || 'Something went wrong. Please try again.';

    let message = backendMessage;

    if (status === 500) {
      message = 'A server error occurred while saving the changelog. Please contact the support team.';
    } else if (status === 400) {
      message = 'Invalid input. Please check your form and try again.';
    } else if (status === 404) {
      message = 'The requested version was not found.';
    }

    // Don't reset form for server errors
    if (status !== 500) {
      this.changelogForm.reset();
      this.changeLogArray.clear();
      this.addChangeLogEntry();
      this.subBtnName = 'Create';
    }

    this.toasterService.showToaster({
      title: 'Error',
      message
    }, 'error-light');
  }

  /**
   * Initializes both search and changelog forms
   */
  forminitialize() {
    this.changelogForm = this.fb.group({
      version: ['', [
        Validators.required,
        Validators.pattern(/^\d+(\.\d+)*$/) 
      ]],
      platform: ['web'],
      change_log: this.fb.array([]),
      notify_users: [false],
      notify_message: [''],
      notify_duration_days: [1]
    });

    // Add initial change log entry
    this.addChangeLogEntry();
    this.searchForm = new FormGroup({
      search: new FormControl('')
    });
  }

  /**
   * Getter for change log form array
   */
  get changeLogArray() {
    return this.changelogForm.get('change_log') as FormArray;
  }

  /**
   * Adds a new change log entry to the form
   */
  addChangeLogEntry(title: string = '', data: string = '') {
    const changeLogEntry = this.fb.group({
      title: [title, Validators.required],
      data: [data, Validators.required]
    });
    this.changeLogArray.push(changeLogEntry);
  }

  /**
   * Removes a change log entry from the form
   */
  removeChangeLogEntry(index: number) {
    if (this.changeLogArray.length > 1) {
      this.changeLogArray.removeAt(index);
    }
  }

  /**
   * Opens modal to add a new changelog
   */
  ShowAddModal() {
    this.changeLogArray.clear();
    this.addChangeLogEntry();
    
    this.dialogRef = this.modalService.open(this.addEditForm, {
      width: '800px',
      maxWidth: '90vw',
      maxHeight: '90vh',
      disableClose: true,
      autoFocus:false,
    });
  }

  /**
   * Track by function for ngFor optimization
   */
  trackByVersion(index: number, item: any): string {
    return item.version;
  }

  /**
   * Handles pagination changes
   */
  handlePagination(event: PageEvent) {
    this.pagination.page = event.pageIndex + 1;
    this.pagination.per_page = event.pageSize;
    this.loadChangelogs();
  }

  /**
   * Handles sorting changes
   */
  handleSort(event: Sort) {
    this.pagination.order_by = event.active;
    this.pagination.order = event.direction;
    this.loadChangelogs();
  }

  /**
   * Sets up search handler with debounce
   */
setupSearchHandler() {
  this.searchForm.get('search')?.valueChanges
    .pipe(debounceTime(500))
    .subscribe((value: string) => {
      const trimmed = value?.trim().toLowerCase() || '';
      this.pagination.search_key = trimmed;
      this.pagination.page = 1;
      this.loadChangelogs();
    });
}


  /**
   * Performs search manually (for search button click)
   */
  performSearch() {
    const searchValue = this.searchForm.get('search')?.value;
    console.log('Manual search triggered:', searchValue);
    this.pagination.search_key = searchValue;
    this.pagination.page = 1;
    this.loadChangelogs();
  }

  /**
   * Capitalizes first letter of platform
   */
  capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  /**
   * Allows only version format input
   */
  allowOnlyVersionFormat(event: KeyboardEvent): boolean {
    const allowedChars = /[0-9.]/;
    const key = event.key;
    
    if (!allowedChars.test(key) && key !== 'Backspace' && key !== 'Delete' && key !== 'Tab') {
      event.preventDefault();
      return false;
    }
    return true;
  }

  /**
   * Deletes a changelog entry
   */
  deleteChangelog() {
    this.changelogService.deleteVersion(this.changelogId).subscribe({
      next: (res: any) => {
        this.loadChangelogs({ per_page: 10 });
        this.toasterService.showToaster({
          title: 'Success',
          message: 'Version deleted successfully'
        }, 'success-light');
      },
      error: (err: any) => {
        this.toasterService.showToaster({
          title: 'Error',
          message: 'Failed to delete version. Please try again.'
        }, 'error-light');
      }
    });
  }

  /**
   * Cancels the form and resets it
   */
  onCancel() {
    this.changelogForm.reset({
      version: '',
      platform: 'web',
      notify_users: false,
      notify_message: '',
      notify_duration_days: 1
    });
    this.changeLogArray.clear();
    this.addChangeLogEntry();
    this.subBtnName = 'Create';
    this.changelogId = '';
    this.dialogRef.close();
  }

  get isFirstEntryValid(): boolean {
  const firstEntry = this.changeLogArray.at(0);
  if (!firstEntry) return false;

  const isTitleValid = !!firstEntry.get('title')?.valid;
  const isDataValid = !!firstEntry.get('data')?.valid;

  return isTitleValid && isDataValid;
}


  ngAfterViewChecked() {
    this.cdr.detectChanges();
  }
}