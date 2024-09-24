import "./chunk-KBUIKKCC.js";

// src/app/doctor-conversation/doctor.module.route.ts
var DoctorRoutes = [
  {
    path: "",
    loadComponent: () => import("./chunk-JRS27H4X.js").then((m) => m.DoctorConversationComponent),
    title: "Doctor",
    children: [
      {
        path: "",
        redirectTo: "new-conversation",
        pathMatch: "full"
      },
      {
        path: "new-conversation",
        loadComponent: () => import("./chunk-TZORJMJP.js").then((m) => m.CreateConversationComponent),
        title: "New-conversation"
      },
      {
        path: "new-conversation/:id",
        loadComponent: () => import("./chunk-RAMCCTT5.js").then((m) => m.DrNewConversationComponent),
        title: "New-conversation"
      },
      {
        path: "home",
        loadComponent: () => import("./chunk-WG7FH4VV.js").then((m) => m.DrHomeComponent),
        title: "Home"
      },
      {
        path: "settings",
        loadComponent: () => import("./chunk-2SGVNYHA.js").then((m) => m.DrSettingsComponent),
        title: "Settings"
      }
    ]
  }
];
export {
  DoctorRoutes
};
//# sourceMappingURL=chunk-7KXFC6Z2.js.map
