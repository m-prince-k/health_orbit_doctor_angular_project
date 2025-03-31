import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, EventEmitter, Inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatInputModule } from '@angular/material/input';
import { ConversationService } from '../../services/conversation.service';
import { ToasterService } from '../../services/toaster.service';

@Component({
  selector: 'app-feedback-and-rating',
  standalone: true,
  imports: [FormsModule, CommonModule,
    FormsModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule],
  templateUrl: './feedback-and-rating.component.html',
  styleUrl: './feedback-and-rating.component.scss'
})
export class FeedbackAndRatingComponent {
  @Output() closeFeedbackForm = new EventEmitter<any>();
  @Input() feedbackData: any;
  checkingSummary: boolean = false;

  rating: number = 1;
  stars = new Array(5);
  emptyStar = '../../../../assets/icons/Star Stroke.svg';
  filledStar = '../../../../assets/icons/Star   gradient.svg';
  feedback = { comment: '' };
  feedbackItems = [
    { id: 1, question: '1. How was your experience with Transcript & Optimize Transcript ?', rating: 1, comment: '', section: "transcript" },
    { id: 2, question: '2. How was your experience with Summary Generation ?', rating: 1, comment: '', section: "summary" },
    { id: 3, question: '3. How was your experience with Code Generation ?', rating: 1, comment: '', section: "code" }
  ];
  constructor(private conversationService: ConversationService, @Inject(MAT_DIALOG_DATA) public data: any,
    private toasterService: ToasterService,) {
    this.feedbackData = data?.feedbackData;
  }
  ngOnChanges() {

  }
  ngOnInit() {
    this.checkingSummary = this.feedbackData;
  }
  cancel(): void {
    this.closeFeedbackForm.emit(null);
  }


  rate(index: number, item: any) {
    item.rating = index + 1;
  }
  submitFeedback(): void {
    // const feedbackData = {
    //   rating: this.rating,
    //   review: this.feedback.comment,
    //   is_summary: this.checkingSummary,
    // };
    const feedbackData: { feedbacks: { rating: number; review: string; section: string, }[] } = {
      feedbacks: this.feedbackItems.map(item => ({
        section: item.section,
        rating: item.rating,
        review: item.comment,
        // is_summary: this.checkingSummary,
      }))
    };
    this.conversationService.feedBack(feedbackData).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          this.closeFeedbackForm.emit(feedbackData);
          this.toasterService.showToaster({
            title: "Success",
            message: response.message,
          }, 'success-light');
        }

      },
      error: (error: HttpErrorResponse) => {
        this.toasterService.showToaster({
          title: "Error",
          message: error.error || error.error.message,
        }, 'error-light');
      }
    })
  }
}
