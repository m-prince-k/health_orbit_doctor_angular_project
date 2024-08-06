import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DrConsultationComponent } from '../dr-consultation/dr-consultation.component';
import { ConversationService } from '../../shared/services/conversation.service';
import { EncryptionService } from '../../shared/services/encryption-service';

@Component({
  selector: 'patient-listing',
  standalone: true,
  imports: [SharedModule, InitialsPipe],
  templateUrl: './patient-listing.component.html',
  styleUrls: ['./patient-listing.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PatientListingComponent implements OnInit {

  patientListData: any[] = [
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    },
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    },
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    },
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    },
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    },
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    },
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    },
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    },
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    },
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    },
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    },
    {
      name: "Jacob Jones",
      patient_id: "GP-0103-HPRSC",
      gender: "male",
      age: '32 years',
      blood: "O+",
      height: "170cm",
      weight: "70kg",
      last_visit: "09/09/2024",
      patient_type: "Out-pateint",
    }
  ];

  constructor(
    private modalService: MatDialog,
    private router: Router,
    private conversationService: ConversationService,
    private encryptionService:EncryptionService

  ) { }

  ngOnInit(): void {

  }

  showConsulatation() {
    const dialogRef = this.modalService.open(DrConsultationComponent, {
      width: '80vw',
      height: '80vh',
      disableClose: true,
      data: 'patient-listing'
    });
    dialogRef.afterClosed().subscribe((res: any) => {
      const patientId = this.encryptionService.getDecryptedData('patientId');
      if (res) {
        if (!res?.data?.summary || !res?.data?.codes) {
          const currentUrl = this.router.url;
          // if (currentUrl === '/doctor/home') {
            if (currentUrl === `/doctor/new-conversation/${patientId}`) {
            this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
              this.router.navigate([currentUrl]);
            });
          }
        } else {
          this.conversationService.summaryCreatedData$.set(res?.data);
          this.conversationService.showSummary$.set(true);
          this.conversationService.currentActiveTab$.next('summary');
          // this.router.navigate(['doctor/home']);
          this.router.navigateByUrl(`/doctor/new-conversation/${patientId}`);
          
        }
      }
    });
  }

  startNewConsultation() {
    this.router.navigate(['/doctor/new-conversation']);
  }

}
