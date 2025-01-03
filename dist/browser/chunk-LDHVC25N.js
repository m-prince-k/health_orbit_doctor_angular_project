import {
  roleGuard
} from "./chunk-QUCTA4YJ.js";
import "./chunk-HHEVPOTA.js";
import "./chunk-FIL5LHZH.js";
import "./chunk-RGVM6YLI.js";
import "./chunk-IM4TJEU5.js";
import "./chunk-5IRMTUZH.js";
import "./chunk-CIDBZ36H.js";

// src/app/home/admin/organisation.routes.ts
var routes = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-3KF4YR3Y.js").then((m) => m.HomeComponent),
    title: "Home"
    // canActivate:[roleGuard]
  },
  {
    path: "create-organisation",
    loadComponent: () => import("./chunk-PHDFLEQ5.js").then((m) => m.CreateOrganisationComponent),
    title: "Create Organisation",
    canActivate: [roleGuard]
  },
  {
    path: "organisation-list",
    loadComponent: () => import("./chunk-G6MMM2JK.js").then((m) => m.OrganisationListComponent),
    title: "Organisation list",
    canActivate: [roleGuard]
  },
  {
    path: "prompt-list",
    loadComponent: () => import("./chunk-TCNRZVUM.js").then((m) => m.PromptListComponent),
    title: "Prompt List",
    canActivate: [roleGuard]
  },
  {
    path: "specialization-list",
    loadComponent: () => import("./chunk-6COL3U66.js").then((m) => m.SpecializationListComponent),
    title: "Specialization List",
    canActivate: [roleGuard]
  },
  {
    path: "create-specialization",
    loadComponent: () => import("./chunk-X74YRCJB.js").then((m) => m.CreateSpecializationComponent),
    title: "Create Specialization",
    canActivate: [roleGuard]
  },
  {
    path: "create-prompt",
    loadComponent: () => import("./chunk-N2JYC5TG.js").then((m) => m.CreatePromptComponent),
    title: "Create Prompt",
    canActivate: [roleGuard]
  },
  {
    path: "create-prompt/:id",
    loadComponent: () => import("./chunk-N2JYC5TG.js").then((m) => m.CreatePromptComponent),
    title: "Create Prompt"
  },
  {
    path: "settings",
    loadComponent: () => import("./chunk-K4KFQXWY.js").then((m) => m.DrSettingsComponent),
    title: "Settings"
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
