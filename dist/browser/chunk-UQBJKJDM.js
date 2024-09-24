import {
  roleGuard
} from "./chunk-EYZSY7P3.js";
import "./chunk-GAUSGWVC.js";
import "./chunk-X55ZLKDK.js";
import "./chunk-XR75TZKI.js";
import "./chunk-QGOMQCPU.js";
import "./chunk-IAZ5COUM.js";
import "./chunk-KBUIKKCC.js";

// src/app/home/doctor/patient.routes.ts
var routes = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-DSGBURZF.js").then((m) => m.HomeComponent),
    title: "Home"
  },
  {
    path: "patient-create",
    loadComponent: () => import("./chunk-MWIS7T6W.js").then((m) => m.PatientDetailsComponent),
    title: "Create Patient",
    canActivate: [roleGuard]
  },
  {
    path: "patient-history",
    loadComponent: () => import("./chunk-FVRXYQUN.js").then((m) => m.PatientHistoryComponent),
    title: "History",
    canActivate: [roleGuard]
  },
  {
    path: "patient-history/:id",
    loadComponent: () => import("./chunk-FVRXYQUN.js").then((m) => m.PatientHistoryComponent),
    title: "History"
  },
  {
    path: "patient-details/:id",
    loadComponent: () => import("./chunk-Z5OWDFDB.js").then((m) => m.PatientDetailsComponent),
    title: "Patient Details"
  }
];
export {
  routes
};
//# sourceMappingURL=chunk-UQBJKJDM.js.map
