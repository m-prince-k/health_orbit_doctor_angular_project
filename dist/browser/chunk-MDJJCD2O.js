import {
  roleGuard
} from "./chunk-QUCTA4YJ.js";
import "./chunk-HHEVPOTA.js";
import "./chunk-FIL5LHZH.js";
import "./chunk-RGVM6YLI.js";
import "./chunk-IM4TJEU5.js";
import "./chunk-5IRMTUZH.js";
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
    loadComponent: () => import("./chunk-ZMB7PBSP.js").then((m) => m.HomeComponent),
    title: "Home"
  },
  {
    path: "patient-create",
    loadComponent: () => import("./chunk-FQFTFEQE.js").then((m) => m.PatientDetailsComponent),
    title: "Create Patient",
    canActivate: [roleGuard]
  },
  {
    path: "patient-history",
    loadComponent: () => import("./chunk-LJLAMZZD.js").then((m) => m.PatientHistoryComponent),
    title: "History",
    canActivate: [roleGuard]
  },
  {
    path: "patient-history/:id",
    loadComponent: () => import("./chunk-LJLAMZZD.js").then((m) => m.PatientHistoryComponent),
    title: "History"
  },
  {
    path: "patient-details/:id",
    loadComponent: () => import("./chunk-ZXEFKUTT.js").then((m) => m.PatientDetailsComponent),
    title: "Patient Details"
  }
];
export {
  routes
};
