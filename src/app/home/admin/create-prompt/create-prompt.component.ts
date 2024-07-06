import { Component, Inject, Optional, inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { SharedModule } from '../../../shared/shared.module';
import { DoctorService } from '../../../shared/services/doctor.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ToastrService } from 'ngx-toastr';
import { PatientService } from '../../../shared/services/patient.service';

@Component({
  selector: 'app-create-prompt',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './create-prompt.component.html',
  styleUrl: './create-prompt.component.scss'
})
export class CreatePromptComponent {
  createPromptForm!: FormGroup;
  apiService = inject(DoctorService);
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);
  toasterService = inject(ToastrService);
  modalService = inject(MatDialog);
  patientService = inject(PatientService)
  promptData!: any;
  promptTemplate: any;
  private dialogRef = inject(MatDialogRef<CreatePromptComponent>, { optional: true });

  constructor(@Optional() @Inject(MAT_DIALOG_DATA) private data: { isEdit: boolean, promptdata: any }) {
    if (this.data) {
      this.promptData = this.data;
    }
  }

  ngOnInit() {
    this.initForm();
    this.retrievePromptType()
    if (this.promptData?.isEdit) {
      this.patchValue();
    }
  }

  retrievePromptType() {
    this.apiService.retrievePromptType().pipe().subscribe({
      next: (response: any) => {
        if (response.data.length) {
          this.promptTemplate = response.data;
        }
      }
    })
  }

  patchValue() {
    this.createPromptForm.get('key')?.setValue(this.promptData.promptdata.promptName)
    this.createPromptForm.get('value')?.setValue(this.promptData.promptdata.text)
    this.createPromptForm.get('type')?.setValue(+this.promptData.promptdata.type)
  }

  initForm() {
    this.createPromptForm = new FormGroup({
      key: new FormControl('', [Validators.required]),
      value: new FormControl('', [Validators.required]),
      type: new FormControl('', [Validators.required])
    })
  }

  createPrompt() {
    if (this.createPromptForm.valid) {
      this.apiService.createPrompt(this.createPromptForm.value).subscribe({
        next: (response: any) => {
          if (response && response.status === 200) {
            this.toasterService.success("Prompt Added Successfully");
            // this.router.navigateByUrl('/home/organisation/prompt-list');
            this.closeModel(true);
          }
        },
        error: (error) => {
          console.error(error)
        },
        complete: () => {
          console.log("complete")
        }
      })
    } else {
      this.createPromptForm.markAllAsTouched();
      this.createPromptForm.markAsDirty();
    }
  }

  updatePrompt(promptId: string) {
    if (this.createPromptForm.valid) {
      const payload = { ...this.createPromptForm.value, prompt_id: promptId }
      this.apiService.updatePrompt(promptId, payload).pipe(

      ).subscribe({
        next: (response: any) => {
          if (response && response.status === 200) {
            this.toasterService.success("Prompt Updated Successfully");
            // this.modalService.closeAll();
            this.closeModel(true);
          }
        },
        error: (error) => {
          console.error(error)
        },
        complete: () => {
          console.log("complete")
        }
      })
    } else {
      this.createPromptForm.markAllAsTouched();
      this.createPromptForm.markAsDirty();
    }
  }

  closeModel(value: boolean) {
    this.dialogRef?.close(value);
  }

}
