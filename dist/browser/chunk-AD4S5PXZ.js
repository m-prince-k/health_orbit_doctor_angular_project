import {
  roleGuard
} from "./chunk-YZY5OUDG.js";
import "./chunk-GS46VU7W.js";
import "./chunk-HMEL6CAM.js";
import "./chunk-6I2U4332.js";
import "./chunk-BHQEO4K2.js";
import "./chunk-CIDBZ36H.js";

// src/app/home/organisation/doctor.routes.ts
var routes = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-XTVYGFNK.js").then((m) => m.DashboardComponent),
    title: "Home"
  },
  {
    path: "create-doctor",
    loadComponent: () => import("./chunk-7BRHMNYS.js").then((m) => m.CreateDoctorComponent),
    title: "Create Doctor",
    canActivate: [roleGuard]
  },
  {
    path: "doctor-list",
    loadComponent: () => import("./chunk-IJ6W3V6X.js").then((m) => m.DoctorListComponent),
    title: "Doctor List",
    canActivate: [roleGuard]
  },
  {
    path: "doctor-list/:id",
    loadComponent: () => import("./chunk-IJ6W3V6X.js").then((m) => m.DoctorListComponent),
    title: "Doctor List"
  },
  {
    path: "prompt-list",
    loadComponent: () => import("./chunk-MLJJSREH.js").then((m) => m.PromptListComponent),
    title: "Prompt List",
    canActivate: [roleGuard]
  },
  {
    path: "setting",
    loadComponent: () => import("./chunk-A4ODRM47.js").then((m) => m.DrSettingsComponent),
    title: "Setting"
  }
];
export {
  routes
};
