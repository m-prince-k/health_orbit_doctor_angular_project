import "./chunk-CIDBZ36H.js";

// src/app/home/home.routes.ts
var routes = [
  {
    path: "",
    loadComponent: () => import("./chunk-RBQ5FXVU.js").then((m) => m.HomeComponent),
    children: [
      {
        path: "",
        redirectTo: "patient-create",
        pathMatch: "full"
      },
      {
        path: "patient",
        loadChildren: () => import("./chunk-BS5VVHJ2.js").then((m) => m.routes)
      },
      {
        path: "doctor",
        loadChildren: () => import("./chunk-AD4S5PXZ.js").then((m) => m.routes)
      },
      {
        path: "organisation",
        loadChildren: () => import("./chunk-FJ2CXCN5.js").then((m) => m.routes)
      },
      {
        path: "sales",
        loadChildren: () => import("./chunk-MZZ5XV3W.js").then((m) => m.routes)
      }
    ]
  }
];
export {
  routes
};
