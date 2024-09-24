import {
  AuthService
} from "./chunk-GAUSGWVC.js";
import {
  Role
} from "./chunk-X55ZLKDK.js";
import {
  inject
} from "./chunk-IAZ5COUM.js";

// src/app/shared/guards/role.guard.ts
var roleGuard = (route, state) => {
  const authService = inject(AuthService);
  const role = authService?.loginRole;
  const path = route?.routeConfig?.path;
  const roleRoutes = {
    [Role.admin]: [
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
    [Role.organisation]: [
      "create-doctor",
      "doctor-list",
      "patient-history",
      "prompt-list",
      "Organization"
    ],
    [Role.doctor]: [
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
//# sourceMappingURL=chunk-EYZSY7P3.js.map
