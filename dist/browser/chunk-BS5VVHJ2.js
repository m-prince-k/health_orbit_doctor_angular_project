import {
  roleGuard
} from "./chunk-YZY5OUDG.js";
import "./chunk-GS46VU7W.js";
import "./chunk-HMEL6CAM.js";
import "./chunk-6I2U4332.js";
import "./chunk-BHQEO4K2.js";
import "./chunk-CIDBZ36H.js";

// src/app/home/doctor/patient.routes.ts
var routes = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-GPPWDO2L.js").then((m) => m.HomeComponent),
    title: "Home"
  },
  {
    path: "patient-create",
    loadComponent: () => import("./chunk-WKCLUINV.js").then((m) => m.PatientDetailsComponent),
    title: "Create Patient",
    canActivate: [roleGuard]
  },
  {
    path: "patient-history",
    loadComponent: () => import("./chunk-7NVI4RFI.js").then((m) => m.PatientHistoryComponent),
    title: "History",
    canActivate: [roleGuard]
  },
  {
    path: "patient-history/:id",
    loadComponent: () => import("./chunk-7NVI4RFI.js").then((m) => m.PatientHistoryComponent),
    title: "History"
  },
  {
    path: "patient-details/:id",
    loadComponent: () => import("./chunk-6MXMBQUA.js").then((m) => m.PatientDetailsComponent),
    title: "Patient Details"
  }
];
export {
  routes
};
