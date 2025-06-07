import {
  roleGuard
} from "./chunk-YZY5OUDG.js";
import "./chunk-GS46VU7W.js";
import "./chunk-HMEL6CAM.js";
import "./chunk-6I2U4332.js";
import "./chunk-BHQEO4K2.js";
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
    loadComponent: () => import("./chunk-CGWKNADR.js").then((m) => m.HomeComponent),
    title: "Home"
    // canActivate:[roleGuard]
  },
  {
    path: "create-organisation",
    loadComponent: () => import("./chunk-YTHMIK7O.js").then((m) => m.CreateOrganisationComponent),
    title: "Create Organisation",
    canActivate: [roleGuard]
  },
  {
    path: "organisation-list",
    loadComponent: () => import("./chunk-ECUBI2G4.js").then((m) => m.OrganisationListComponent),
    title: "Organisation list",
    canActivate: [roleGuard]
  },
  {
    path: "prompt-list",
    loadComponent: () => import("./chunk-MLJJSREH.js").then((m) => m.PromptListComponent),
    title: "Prompt List",
    canActivate: [roleGuard]
  },
  {
    path: "specialization-list",
    loadComponent: () => import("./chunk-5FBOVCPF.js").then((m) => m.SpecializationListComponent),
    title: "Specialization List",
    canActivate: [roleGuard]
  },
  {
    path: "create-specialization",
    loadComponent: () => import("./chunk-BMVJI6RC.js").then((m) => m.CreateSpecializationComponent),
    title: "Create Specialization",
    canActivate: [roleGuard]
  },
  {
    path: "create-prompt",
    loadComponent: () => import("./chunk-BKKYXZQL.js").then((m) => m.CreatePromptComponent),
    title: "Create Prompt",
    canActivate: [roleGuard]
  },
  {
    path: "create-prompt/:id",
    loadComponent: () => import("./chunk-BKKYXZQL.js").then((m) => m.CreatePromptComponent),
    title: "Create Prompt"
  },
  {
    path: "templatelist",
    loadChildren: () => import("./chunk-6NUSRG7Y.js").then((m) => m.routes),
    title: "Template List"
  },
  {
    path: "settings",
    loadComponent: () => import("./chunk-A4ODRM47.js").then((m) => m.DrSettingsComponent),
    title: "Settings"
  },
  {
    path: "feedback",
    loadComponent: () => import("./chunk-BBHQC33W.js").then((m) => m.AdminFeedbackComponentComponent),
    title: "feedback"
  }
];
export {
  routes
};
