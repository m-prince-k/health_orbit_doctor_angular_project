import "./chunk-CIDBZ36H.js";

// src/app/doctor-conversation/doctor.module.route.ts
var DoctorRoutes = [
  {
    path: "",
    loadComponent: () => import("./chunk-7VLKT6BT.js").then((m) => m.DoctorConversationComponent),
    title: "Doctor",
    children: [
      {
        path: "",
        redirectTo: "new-conversation",
        pathMatch: "full"
      },
      {
        path: "home",
        loadComponent: () => import("./chunk-Y6VRVQV5.js").then((m) => m.CreateConversationComponent),
        title: "Home"
      },
      {
        path: "home/:id",
        loadComponent: () => import("./chunk-BGY4SLLT.js").then((m) => m.DrNewConversationComponent),
        title: "Home"
      },
      {
        path: "new-consultation",
        loadComponent: () => import("./chunk-BGY4SLLT.js").then((m) => m.DrNewConversationComponent),
        title: "New Consultation"
      },
      {
        path: "new-consultation/:id",
        loadComponent: () => import("./chunk-BGY4SLLT.js").then((m) => m.DrNewConversationComponent),
        title: "New Consultation"
      },
      {
        path: "new-session",
        loadComponent: () => import("./chunk-BGY4SLLT.js").then((m) => m.DrNewConversationComponent),
        title: "New Session"
      },
      {
        path: "new-session/:id",
        loadComponent: () => import("./chunk-BGY4SLLT.js").then((m) => m.DrNewConversationComponent),
        title: "New Session"
      },
      {
        path: "patient-list",
        loadComponent: () => import("./chunk-LUIRGBGM.js").then((m) => m.DrHomeComponent),
        title: "Patient List"
      },
      {
        path: "settings",
        loadComponent: () => import("./chunk-K4KFQXWY.js").then((m) => m.DrSettingsComponent),
        title: "Settings"
      },
      {
        path: "market",
        loadComponent: () => import("./chunk-STWN3JN3.js").then((m) => m.MarketPlaceComponent),
        title: "Market Place"
      }
    ]
  }
];
export {
  DoctorRoutes
};
