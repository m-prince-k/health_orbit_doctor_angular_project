import { inject } from '@angular/core';
import { CanDeactivateFn } from '@angular/router';
import { RecodingService } from '../services/recoding.service';
import { DrPatientSessionComponent } from '../../doctor-conversation/dr-patient-session/dr.patient.session.component';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmComponent } from '../components/confirm/confirm.component';
import { lastValueFrom } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const dataLossGuard: CanDeactivateFn<unknown> = async (component, currentRoute, currentState, nextState) => {
  const recordingService = inject(RecodingService);
  const dialog = inject(MatDialog);
  const authService = inject(AuthService);

  // ✅ Always check logout first, before audioBlob
  if (recordingService.isLogoutUser()) {
    authService.logoutUser().subscribe({
      next: (response: any) => {
          if (response) {
              localStorage.removeItem('token');
              localStorage.removeItem('role');
              localStorage.removeItem('roleId');
              localStorage.removeItem('userData');
              authService.clearSessionData();
              authService.clearLocalStorage();
              recordingService.isLogoutUser.update((prevValue)=>prevValue = false);
              recordingService.audioBlob$.update(() => undefined);
          }
      }
  });
    return true;
  }

  if (recordingService.audioBlob$()) {
    const isDialogConfirmed = await showConfirmationDialog(dialog);
    if (isDialogConfirmed) {
      recordingService.audioBlob$.update(() => undefined);
    }
    return isDialogConfirmed;
  }

  return true;
};

function showConfirmationDialog(dialog: MatDialog): Promise<boolean> {
  const dialogRef = dialog.open(ConfirmComponent, {
    width: '550px',
    disableClose: true,
    data: {
      title: 'Leave This Page?',
      message: "You’re in a consultation. Leaving now will erase your work. Continue?",
      primaryBtnText: 'Leave Anyway',
      secondaryBtnText: 'Stay Here'
    }
  });
  return lastValueFrom(dialogRef.afterClosed());
}