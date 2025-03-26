import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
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
  constructor(private conversationService: ConversationService,
    private toasterService: ToasterService,) { }
  ngOnInit() {
    if (this.feedbackData?.showOptimized) {
      this.checkingSummary = this.feedbackData?.showOptimized;
    }
  }
  cancel(): void {
    this.closeFeedbackForm.emit(null);
  }

  rating: number = 1;
  stars = new Array(5);
  emptyStar = '../../../../assets/icons/Star Stroke.svg';
  filledStar = '../../../../assets/icons/Star   gradient.svg';
  feedback = { comment: '' };


  rate(star: number) {
    this.rating = star;
  }

  submitFeedback(): void {
    const feedbackData = {
      rating: this.rating,
      review: this.feedback.comment,
      is_summary: this.checkingSummary,
    };
    this.conversationService.feedBack(feedbackData).subscribe({
      next: (response: any) => {
        if (response && response?.status === 200) {
          this.closeFeedbackForm.emit(feedbackData);
          this.toasterService.showToaster({
            title: "Success",
            message: 'Optimized Transcript saved successfully',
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
