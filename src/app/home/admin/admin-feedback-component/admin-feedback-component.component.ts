import { CommonModule, DatePipe } from '@angular/common';
import { Component, ElementRef, inject, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';
import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup, AbstractControl, FormControl, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import { ConversationService } from '../../../shared/services/conversation.service';
import { ToasterService } from '../../../shared/services/toaster.service';
interface Doctor {
  id: number;
  name: string;
  email: string;
}
@Component({
  selector: 'app-admin-feedback-component',
  standalone: true,
  imports: [SharedModule, CommonModule, DatePipe],
  templateUrl: './admin-feedback-component.component.html',
  styleUrl: './admin-feedback-component.component.scss'
})
export class AdminFeedbackComponentComponent {
  tableColumn = [
    // 'Type',
    'Name',
    'Email',
    'Country',
    'Rating',
    'Comments',
    'Date',
    // 'Organisation'
  ];
  private readonly _formBuilder = inject(FormBuilder);

  emptyStar = '../../../../assets/icons/Star Stroke.svg';
  filledStar = '../../../../assets/icons/Star   gradient.svg';
  private destroy$: Subject<void> = new Subject<void>();
  otpForm!: FormGroup;
  searchForm!: FormGroup;
  otpBox: string[] = new Array(6).fill('');
  conservationService = inject(ConversationService);
  selectedPermission!: string;
  dataSource: any;
  pageSize: number = 10;
  page!: number;
  totalItem!: number;
  selctedkey: string = '';


  constructor(private conversationService: ConversationService, private router: Router,
    private toasterService: ToasterService, private fb: FormBuilder) {
  }
  ngOnInit(): void {
    this.fetchfeedbackList();
  }


  onPageChange(event: any) {
    this.page = event.pageIndex + 1;
    this.pageSize = event.pageSize;
    this.fetchfeedbackList();
  }
  fetchfeedbackList() {
    this.selctedkey = "";
    this.conservationService.adminFeedbackList(this.page, this.pageSize, this.selctedkey).pipe(takeUntil(this.destroy$)).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          this.dataSource = response?.data;
          this.totalItem = response?.meta?.total;
          this.page = response?.meta?.current_page;
          this.toasterService.showToaster({ title: 'Success', message: response?.message }, 'success-light',);

        }
      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.showToaster({
          title: 'Error',
          message: error?.error?.message || error?.error || error?.error?.error
        }, 'error-light');
      }
    });
  }
}