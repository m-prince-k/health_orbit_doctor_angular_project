import { ActivatedRouteSnapshot, CanActivateFn, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { Role } from '../enum/role';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = inject(AuthService);
  const role: Role = authService?.loginRole;
  const path = route?.routeConfig?.path;
  const roleRoutes: any = {
    [Role.ROLE_A]: [
      'create-organisation',
      'organisation-list',
      'doctor-list',
      'create-doctor',
      'create-prompt',
      'create-specialization',
      'specialization-list',
      'prompt-list',
      'dashboard',
      'admin',
    ],
    [Role.ROLE_O]: [
      'create-doctor',
      'doctor-list',
      'patient-history',
      'prompt-list',
      'Organization',
    ],
    [Role.ROLE_D]: [
      'patient-create',
      'patient-history',
      'doctor',
    ],
    [Role.ROLE_S] :["user-list"],
    [Role.ROLE_N]: ['patient-create',
      'patient-history',
      'doctor']
  };
  if (role && path && roleRoutes[role]?.includes(path)) {
    return true;
  } else {
    return false;
  }

};
