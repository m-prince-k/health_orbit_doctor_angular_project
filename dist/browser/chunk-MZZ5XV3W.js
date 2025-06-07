import {
  roleGuard
} from "./chunk-YZY5OUDG.js";
import "./chunk-GS46VU7W.js";
import "./chunk-HMEL6CAM.js";
import "./chunk-6I2U4332.js";
import "./chunk-BHQEO4K2.js";
import "./chunk-CIDBZ36H.js";

// src/app/home/sales/sales.routes.ts
var routes = [
  {
    path: "",
    redirectTo: "user-list",
    pathMatch: "full"
  },
  {
    path: "user-list",
    loadComponent: () => import("./chunk-PREX6FGQ.js").then((m) => m.UserListComponent),
    title: "User List",
    canActivate: [roleGuard]
  }
];
export {
  routes
};
