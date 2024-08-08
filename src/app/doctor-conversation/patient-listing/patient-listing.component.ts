import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { FormControl, FormGroup } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'patient-listing',
  standalone: true,
  imports: [SharedModule, InitialsPipe],
  templateUrl: './patient-listing.component.html',
  styleUrls: ['./patient-listing.component.scss'],
})
export class PatientListingComponent implements OnInit {
  patientListData: any[] = [];
  searchForm!: FormGroup;
  constructor(
    private modalService: MatDialog,
    private router: Router,
    private conversationService: ConversationService,
    private encryptionService: EncryptionService

  ) { }

  ngOnInit(): void {
    this.searchForm = new FormGroup({
      search: new FormControl('')
    });
    this.searchForm.get('search')?.valueChanges.pipe(debounceTime(500)).subscribe({
      next: (response: string) => {
        if (response) {
          this.getPatientList(response);
        } else {
          this.getPatientList('');
        }
      }
    });
    this.getPatientList('');
   
  }

  showConsulatation(data: any) {
    const dialogRef = this.modalService.open(DrConsultationComponent, {
      width: '80vw',
      height: '80vh',
      disableClose: true,
      data: { type: 'patient-listing', id: data?.id }
    });
    dialogRef.afterClosed().subscribe((res: any) => {
      const patientId = data?.patient_id ? data?.patient_id : this.encryptionService.getDecryptedData('patientId');
      if (res) {
        this.router.navigateByUrl(`/doctor/new-conversation/${patientId}`);
      }
    });
  }

  startNewConsultation() {
    this.router.navigate(['/doctor/new-conversation']);
  }

  getPatientList(search_key: string) {
    const payload = {
      search_key: search_key
    };
    this.conversationService.getAllPatient(payload).subscribe({
      next: (res) => {
        if (res) {
          this.patientListData = res.data;
        }
      }
    });
  }

}
