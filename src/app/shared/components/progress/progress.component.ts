import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { MatStepper } from '@angular/material/stepper';

@Component({
  selector: 'app-progress',
  imports: [SharedModule],
  standalone:true,
  templateUrl: './progress.component.html',
  styleUrl: './progress.component.scss'
})
export class ProgressComponent {
  @Input() apiResponse: any;
  @Input() manualStepControl: boolean = false; // Enable manual control

  steps = [
    { title: 'Audio Upload', active: false, completed: false, error: false },
    { title: 'Transcript', active: false, completed: false, error: false },
    // { title: 'Optimize Transcript', active: false, completed: false, error: false },
    { title: 'Summary', active: false, completed: false, error: false },
  ];


  @Output() stepEmitter = new EventEmitter();

  currentStep: number = 0;
  errorText: string = '';

  ngOnChanges() {
    if (this.apiResponse && !this.manualStepControl) {
      this.updateStepStatus(this.apiResponse);
    }
  }

  ngOnInit() {
    if (this.apiResponse && !this.manualStepControl) {
      this.updateStepStatus(this.apiResponse);
    }
  }

  emitSteps(stepTitle:string){
    this.stepEmitter.emit(stepTitle);
  }

  /**
   * ✅ Dynamically update step status based on API response
   */
  updateStepStatus(response: any) {
    this.steps.forEach((step, index) => {
      step.completed = response[step.title.replace(/\s+/g, '')] || false;
      step.error = response[`${step.title.replace(/\s+/g, '')}Error`] || false;
    });

    this.updateCurrentStep();
    this.setErrorText();
  }

  /**
   * ✅ Manually control individual step states
   */
  setStepStatus(index: number, status: Partial<{ title:string,active: boolean; completed: boolean; error: boolean }>) {
    if (this.manualStepControl && this.steps[index]) {
      this.steps[index] = { ...this.steps[index], ...status };
      this.updateCurrentStep();
      this.setErrorText();
    }
  }


  resetStepStatus() {
    this.steps.forEach((step: any) => {
      step.active = false;
      step.completed = false;
      step.error = false;
    })
  }

  /**
   * ✅ Update current step after state change
   */
  private updateCurrentStep() {
    const nextStepIndex = this.steps.findIndex((step) => !step.completed && !step.error);
    this.currentStep = nextStepIndex !== -1 ? nextStepIndex : this.steps.length;
  }

  /**
   * ✅ Set error message if any error exists
   */
  private setErrorText() {
    const errorStep = this.steps.find((step) => step.error);
    this.errorText = errorStep ? `${errorStep.title} failed. Please retry.` : '';
  }

  /**
   * ✅ Check if a step is active
   */
  isActive(index: number): boolean {
    return this.steps[index]?.active || (index === this.currentStep && !this.steps[index]?.completed && !this.steps[index]?.error);
  }
}
