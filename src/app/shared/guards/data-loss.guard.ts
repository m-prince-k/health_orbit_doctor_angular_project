import { inject } from '@angular/core';
 import { CanDeactivateFn } from '@angular/router';
 import { RecodingService } from '../services/recoding.service';
 import { DrPatientSessionComponent } from '../../doctor-conversation/dr-patient-session/dr.patient.session.component';
 import { MatDialog } from '@angular/material/dialog';
 import { ConfirmComponent } from '../components/confirm/confirm.component';
 import { lastValueFrom } from 'rxjs';
 
 export const dataLossGuard: CanDeactivateFn<unknown> = async (component, currentRoute, currentState, nextState) => {
   console.log(component, "Now component is going to change");
   let recordingService = inject(RecodingService);
   let dialog = inject(MatDialog);
   let  isDialogeRef:boolean;
   console.log(recordingService.audioBlob$(), "Now component is going to change");
   if (recordingService.audioBlob$()) {
     isDialogeRef = await showConfiramtionDialoge(dialog);
   
 
   }
   return isDialogeRef!;
 };
 
 
 function showConfiramtionDialoge(dialoge: MatDialog): Promise<boolean> {
   const dialogeRef = dialoge.open(ConfirmComponent, {
     width: '550px',
     disableClose: true,
     data: {
       title: 'Leave This Page?',
       message: "You’re in a consultation. Leaving now will erase your work. Continue?",
       primaryBtnText: 'Stay Here',
       secondaryBtnText: 'Leave Anyway'
     }
   });
   return lastValueFrom(dialogeRef.afterClosed());
 }