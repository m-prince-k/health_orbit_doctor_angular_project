import { Component, ElementRef, inject, QueryList, TemplateRef, ViewChild, ViewChildren } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { AbstractControl, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Role } from '../../shared/enum/role';
import { AuthService } from '../../shared/services/auth.service';
import { ConversationService } from '../../shared/services/conversation.service';
import { DoctorService } from '../../shared/services/doctor.service';
import { ToasterService } from '../../shared/services/toaster.service';

@Component({
  selector: 'app-template-create-form',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './template-create-form.component.html',
  styleUrl: './template-create-form.component.scss'
})
export class TemplateCreateFormComponent {

 modalService = inject(MatDialog);
  @ViewChild('createTemplate', { static: true }) createTemplate!: TemplateRef<unknown>;
  @ViewChild('changeToCommunity', { static: true }) changeToCommunity!: TemplateRef<unknown>;
 
   createTemplateForm!: FormGroup;
  authService = inject(AuthService);
  doctorService = inject(DoctorService);
  loginRole = Role;
 

templatePermission:string[] = ['Public','Individual', 'Organisation', 'Speciality'];
 
selectedPermission!:string;
 
 
 
  constructor(private conversationService: ConversationService,private router:Router,
      private toasterService: ToasterService,) { }
  ngOnInit(): void {
    this.intitializeTemplateForm();
    // this.intitializeOtpForm();
    // this.fetchDoctorList();
    // this.fetchOrganizationList();
    // this.fetchSpecialityList();
 
 
    if(this.authService.loginRole === this.loginRole.ROLE_O){
      this.templatePermission = ['Individual', 'Speciality'];
    }
  }
    onKeydown(event: KeyboardEvent) {
    // Check if the pressed key is 'Enter'
    if (event.key === 'Enter') {
      event.preventDefault();  // Prevent the default 'Enter' behavior (form submission, etc.)
 
      const form = (event.target as HTMLElement).closest('form');
      const focusableElements = form?.querySelectorAll(
        'input, select, textarea, button, [tabindex]:not([tabindex="-1"])'
      );
 
      if (focusableElements) {
        // Convert NodeList to an array
        const focusable = Array.prototype.slice.call(focusableElements);
 
        // Find the current index of the focused element
        const index = focusable.indexOf(event.target);
 
        // Move to the next focusable element, if available
        const nextElement = focusable[index + 1];
        if (nextElement) {
          nextElement.focus();
        }
      }
    }
  }
    intitializeTemplateForm() {
      this.createTemplateForm = new FormGroup({
        TemplateName: new FormControl('', [Validators.required]),
        TemplateInstruction: new FormControl('', [Validators.required]),
        TemplateDescription: new FormControl('', [Validators.required]),
        // permission: new FormControl('Public', [Validators.required]), //
        //    organization: new FormControl(null, [Validators.required]),
        //      organizationDoctors:new FormControl({ value: [], disabled: true },),
        //      specialityDoctors:new FormControl({ value: [], disabled: true },),
        //       speciality: new FormControl(null, [Validators.required]),
        //          Individual_doctors: new FormControl(null, [Validators.required]),
                //  public: new FormControl([], [Validators.required])
      })
}
setPermission(){
  
}
}
