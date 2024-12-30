import { Component, inject } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-regenerate-confirmation',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './regenerate-confirmation.component.html',
  styleUrl: './regenerate-confirmation.component.scss'
})
export class RegenerateConfirmationComponent {
  modalData = inject(MAT_DIALOG_DATA);
}
