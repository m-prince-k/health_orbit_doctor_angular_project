import {
  roleGuard
} from "./chunk-QUCTA4YJ.js";
import "./chunk-HHEVPOTA.js";
import "./chunk-FIL5LHZH.js";
import "./chunk-RGVM6YLI.js";
import "./chunk-IM4TJEU5.js";
import "./chunk-5IRMTUZH.js";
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
    loadComponent: () => import("./chunk-7LGAW2MU.js").then((m) => m.DashboardComponent),
    title: "Home"
  },
  {
    path: "create-doctor",
    loadComponent: () => import("./chunk-PYBRU62X.js").then((m) => m.CreateDoctorComponent),
    title: "Create Doctor",
    canActivate: [roleGuard]
  },
  {
    path: "doctor-list",
    loadComponent: () => import("./chunk-DPWESVC2.js").then((m) => m.DoctorListComponent),
    title: "Doctor List",
    canActivate: [roleGuard]
  },
  {
    path: "doctor-list/:id",
    loadComponent: () => import("./chunk-DPWESVC2.js").then((m) => m.DoctorListComponent),
    title: "Doctor List"
  },
  {
    path: "prompt-list",
    loadComponent: () => import("./chunk-TCNRZVUM.js").then((m) => m.PromptListComponent),
    title: "Prompt List",
    canActivate: [roleGuard]
  },
  {
    path: "setting",
    loadComponent: () => import("./chunk-K4KFQXWY.js").then((m) => m.DrSettingsComponent),
    title: "Setting"
  }
];
export {
  routes
};
