import {
  RecodingService
} from "./chunk-H7LU2QOA.js";
import {
  ConfirmComponent
} from "./chunk-2GICYEBV.js";
import {
  MatDialog
} from "./chunk-6KKJVXVL.js";
import "./chunk-V7IHUSW6.js";
import {
  AuthService
} from "./chunk-HMEL6CAM.js";
import "./chunk-6I2U4332.js";
import {
  inject,
  lastValueFrom
} from "./chunk-BHQEO4K2.js";
import {
  __async
} from "./chunk-CIDBZ36H.js";

// src/app/shared/guards/data-loss.guard.ts
var dataLossGuard = (component, currentRoute, currentState, nextState) => __async(void 0, null, function* () {
  const recordingService = inject(RecodingService);
  const dialog = inject(MatDialog);
  const authService = inject(AuthService);
  if (recordingService.isLogoutUser()) {
    authService.logoutUser().subscribe({
      next: (response) => {
        if (response) {
          localStorage.removeItem("token");
          localStorage.removeItem("role");
          localStorage.removeItem("roleId");
          localStorage.removeItem("userData");
          authService.clearSessionData();
          authService.clearLocalStorage();
          recordingService.isLogoutUser.update((prevValue) => prevValue = false);
          recordingService.audioBlob$.update(() => void 0);
        }
      }
    });
    return true;
  }
  if (recordingService.audioBlob$()) {
    const isDialogConfirmed = yield showConfirmationDialog(dialog);
    if (isDialogConfirmed) {
      recordingService.audioBlob$.update(() => void 0);
    }
    return isDialogConfirmed;
  }
  return true;
});
function showConfirmationDialog(dialog) {
  const dialogRef = dialog.open(ConfirmComponent, {
    width: "550px",
    disableClose: true,
    data: {
      title: "Leave This Page?",
      message: "You\u2019re in a consultation. Leaving now will erase your work. Continue?",
      primaryBtnText: "Stay Here",
      secondaryBtnText: "Leave Anyway"
    }
  });
  return lastValueFrom(dialogRef.afterClosed());
}

// src/app/doctor-conversation/doctor.module.route.ts
var DoctorRoutes = [
  {
    path: "",
    loadComponent: () => import("./chunk-UP5D4C7B.js").then((m) => m.DoctorConversationComponent),
    title: "Doctor",
    children: [
      {
        path: "",
        redirectTo: "new-conversation",
        pathMatch: "full"
      },
      {
        path: "home",
        loadComponent: () => import("./chunk-BLU6E4EG.js").then((m) => m.CreateConversationComponent),
        title: "Home",
        canDeactivate: [dataLossGuard]
      },
      {
        path: "home/:id",
        loadComponent: () => import("./chunk-FQEDHKOX.js").then((m) => m.DrNewConversationComponent),
        title: "Home",
        canDeactivate: [dataLossGuard]
      },
      {
        path: "new-consultation",
        loadComponent: () => import("./chunk-FQEDHKOX.js").then((m) => m.DrNewConversationComponent),
        title: "New Consultation",
        canDeactivate: [dataLossGuard]
      },
      {
        path: "new-consultation/:id",
        loadComponent: () => import("./chunk-FQEDHKOX.js").then((m) => m.DrNewConversationComponent),
        title: "New Consultation",
        canDeactivate: [dataLossGuard]
      },
      {
        path: "new-session",
        loadComponent: () => import("./chunk-FQEDHKOX.js").then((m) => m.DrNewConversationComponent),
        title: "New Session",
        canDeactivate: [dataLossGuard]
      },
      {
        path: "new-session/:id",
        loadComponent: () => import("./chunk-FQEDHKOX.js").then((m) => m.DrNewConversationComponent),
        title: "New Session",
        canDeactivate: [dataLossGuard]
      },
      {
        path: "patient-list",
        loadComponent: () => import("./chunk-XHZ6RM3J.js").then((m) => m.DrHomeComponent),
        title: "Patient List",
        canDeactivate: [dataLossGuard]
      },
      {
        path: "settings",
        loadComponent: () => import("./chunk-A4ODRM47.js").then((m) => m.DrSettingsComponent),
        title: "Settings",
        canDeactivate: [dataLossGuard]
      },
      {
        path: "templatelist",
        loadChildren: () => import("./chunk-6NUSRG7Y.js").then((m) => m.routes),
        title: "Template List"
      }
    ]
  }
];
export {
  DoctorRoutes
};
