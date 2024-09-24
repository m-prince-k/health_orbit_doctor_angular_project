import "./chunk-KBUIKKCC.js";

// src/app/home/home.routes.ts
var routes = [
  {
    path: "",
    loadComponent: () => import("./chunk-KOP3ZVJD.js").then((m) => m.HomeComponent),
    children: [
      {
        path: "",
        redirectTo: "patient-create",
        pathMatch: "full"
      },
      {
        path: "patient",
        loadChildren: () => import("./chunk-UQBJKJDM.js").then((m) => m.routes)
      },
      {
        path: "doctor",
        loadChildren: () => import("./chunk-C4VFX7EU.js").then((m) => m.routes)
      },
      {
        path: "organisation",
        loadChildren: () => import("./chunk-W4UK5PFT.js").then((m) => m.routes)
      }
    ]
  }
];
export {
  routes
};
//# sourceMappingURL=chunk-XQCQ3QPA.js.map
