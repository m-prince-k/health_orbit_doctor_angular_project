import {
  Role
} from "./chunk-GS46VU7W.js";
import {
  AuthService
} from "./chunk-HMEL6CAM.js";
import {
  inject
} from "./chunk-BHQEO4K2.js";

// src/app/shared/guards/role.guard.ts
var roleGuard = (route, state) => {
  const authService = inject(AuthService);
  const role = authService?.loginRole;
  const path = route?.routeConfig?.path;
  const roleRoutes = {
    [Role.ROLE_A]: [
      "create-organisation",
      "organisation-list",
      "doctor-list",
      "create-doctor",
      "create-prompt",
      "create-specialization",
      "specialization-list",
      "prompt-list",
      "dashboard",
      "admin"
    ],
    [Role.ROLE_O]: [
      "create-doctor",
      "doctor-list",
      "patient-history",
      "prompt-list",
      "Organization"
    ],
    [Role.ROLE_D]: [
      "patient-create",
      "patient-history",
      "doctor"
    ],
    [Role.ROLE_S]: ["user-list"],
    [Role.ROLE_N]: [
      "patient-create",
      "patient-history",
      "doctor"
    ]
  };
  if (role && path && roleRoutes[role]?.includes(path)) {
    return true;
  } else {
    return false;
  }
};

export {
  roleGuard
};
