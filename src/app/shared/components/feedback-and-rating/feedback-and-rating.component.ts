import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, ElementRef, EventEmitter, Inject, Input, Output, QueryList, ViewChildren } from '@angular/core';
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
  session_id: string = '';

  rating: number = 0;
  emptyStar = 'assets/icons/Stargradient.svg';
  filledStar =  'assets/icons/StarStroke.svg';
  feedback = { comment: '' };
  @ViewChildren('ratingStar') ratingStar!: QueryList<ElementRef<any>>;
  constructor(private conversationService: ConversationService, @Inject(MAT_DIALOG_DATA) public data: any,
    private toasterService: ToasterService,) {
    this.feedbackData = data?.feedbackData;
  }
  ngOnChanges() {

  }
  ngOnInit() {
    this.session_id = this.feedbackData;
  }
  cancel(): void {
    this.closeFeedbackForm.emit(null);
  }



  rate(rating: number) {
    this.rating = rating;
    this.ratingStar.forEach((star: any) => {
      const starId = parseInt(star.nativeElement.id);
      if (starId <= rating) {
        star.nativeElement.src = this.filledStar;
      } else {
        star.nativeElement.src = this.emptyStar;
      }
    });
  }

  submitFeedback(): void {
    const feedbackData = {
      rating: this.rating,
      review: this.feedback.comment,
      session_id: this.session_id,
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
