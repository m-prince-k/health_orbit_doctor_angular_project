import "./chunk-CIDBZ36H.js";

// src/app/home/home.routes.ts
var routes = [
  {
    path: "",
    loadComponent: () => import("./chunk-46P6O7MP.js").then((m) => m.HomeComponent),
    children: [
      {
        path: "",
        redirectTo: "patient-create",
        pathMatch: "full"
      },
      {
        path: "patient",
        loadChildren: () => import("./chunk-MDJJCD2O.js").then((m) => m.routes)
      },
      {
        path: "doctor",
        loadChildren: () => import("./chunk-OMY3BSDN.js").then((m) => m.routes)
      },
      {
        path: "organisation",
        loadChildren: () => import("./chunk-LDHVC25N.js").then((m) => m.routes)
      }
    ]
  }
];
export {
  routes
};
