import {
  roleGuard
} from "./chunk-EYZSY7P3.js";
import "./chunk-GAUSGWVC.js";
import "./chunk-X55ZLKDK.js";
import "./chunk-XR75TZKI.js";
import "./chunk-QGOMQCPU.js";
import "./chunk-IAZ5COUM.js";
import "./chunk-KBUIKKCC.js";

// src/app/home/organisation/doctor.routes.ts
var routes = [
  {
    path: "",
    redirectTo: "dashboard",
    pathMatch: "full"
  },
  {
    path: "dashboard",
    loadComponent: () => import("./chunk-VEQWIRBF.js").then((m) => m.DashboardComponent),
    title: "Home"
  },
  {
    path: "create-doctor",
    loadComponent: () => import("./chunk-FFWUVM4I.js").then((m) => m.CreateDoctorComponent),
    title: "Create Doctor",
    canActivate: [roleGuard]
  },
  {
    path: "doctor-list",
    loadComponent: () => import("./chunk-TJJ6VEUO.js").then((m) => m.DoctorListComponent),
    title: "Doctor List",
    canActivate: [roleGuard]
  },
  {
    path: "doctor-list/:id",
    loadComponent: () => import("./chunk-TJJ6VEUO.js").then((m) => m.DoctorListComponent),
    title: "Doctor List"
  },
  {
    path: "prompt-list",
    loadComponent: () => import("./chunk-TXN3MYAF.js").then((m) => m.PromptListComponent),
    title: "Prompt List",
    canActivate: [roleGuard]
  }
];
export {
  routes
};
//# sourceMappingURL=chunk-C4VFX7EU.js.map
