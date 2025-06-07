import "./chunk-CIDBZ36H.js";

// src/app/template-management/template-management.routes.ts
var routes = [
  {
    path: "",
    redirectTo: "template",
    pathMatch: "full"
  },
  {
    path: "template",
    loadComponent: () => import("./chunk-E4KOAGD5.js").then((m) => m.TemplateListComponent)
  },
  {
    path: "template-form",
    loadComponent: () => import("./chunk-JZ3JOYXJ.js").then((m) => m.TemplateCreateFormComponent)
  },
  {
    path: "template-form/:id",
    loadComponent: () => import("./chunk-JZ3JOYXJ.js").then((m) => m.TemplateCreateFormComponent)
  }
];
export {
  routes
};
