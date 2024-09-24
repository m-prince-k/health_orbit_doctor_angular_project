import {
  roleGuard
} from "./chunk-EYZSY7P3.js";
import "./chunk-GAUSGWVC.js";
import "./chunk-X55ZLKDK.js";
import "./chunk-XR75TZKI.js";
import "./chunk-QGOMQCPU.js";
import "./chunk-IAZ5COUM.js";
import "./chunk-KBUIKKCC.js";

// src/app/home/admin/organisation.routes.ts
var routes = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-AZHMODPP.js").then((m) => m.HomeComponent),
    title: "Home"
    // canActivate:[roleGuard]
  },
  {
    path: "create-organisation",
    loadComponent: () => import("./chunk-6SCBONMR.js").then((m) => m.CreateOrganisationComponent),
    title: "Create Organisation",
    canActivate: [roleGuard]
  },
  {
    path: "organisation-list",
    loadComponent: () => import("./chunk-FFK44TNY.js").then((m) => m.OrganisationListComponent),
    title: "Organisation list",
    canActivate: [roleGuard]
  },
  {
    path: "prompt-list",
    loadComponent: () => import("./chunk-TXN3MYAF.js").then((m) => m.PromptListComponent),
    title: "Prompt List",
    canActivate: [roleGuard]
  },
  {
    path: "specialization-list",
    loadComponent: () => import("./chunk-NE6DV75Q.js").then((m) => m.SpecializationListComponent),
    title: "Specialization List",
    canActivate: [roleGuard]
  },
  {
    path: "create-specialization",
    loadComponent: () => import("./chunk-SKDLN2O4.js").then((m) => m.CreateSpecializationComponent),
    title: "Create Specialization",
    canActivate: [roleGuard]
  },
  {
    path: "create-prompt",
    loadComponent: () => import("./chunk-UEV5XBVT.js").then((m) => m.CreatePromptComponent),
    title: "Create Prompt",
    canActivate: [roleGuard]
  },
  {
    path: "create-prompt/:id",
    loadComponent: () => import("./chunk-UEV5XBVT.js").then((m) => m.CreatePromptComponent),
    title: "Create Prompt"
  }
  // {
  //     path:'home',
  //     loadComponent:()=>import('./patient-details/patient-details.component').then(m=>m.PatientDetailsComponent),
  //     title:'patient details'
  // }
];
export {
  routes
};
//# sourceMappingURL=chunk-W4UK5PFT.js.map
