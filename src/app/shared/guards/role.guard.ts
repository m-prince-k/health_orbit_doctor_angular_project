import { ActivatedRouteSnapshot, CanActivateFn, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';
import { Role } from '../enum/role';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = inject(AuthService);
  const role: Role = authService?.loginRole;
  const path = route?.routeConfig?.path;
  
  const roleRoutes: any = {
    [Role.admin]: [
      'create-organisation',
      'organisation-list',
      'doctor-list',
      'create-doctor',
      'create-prompt',
      'create-specialization',
      'specialization-list',
      'prompt-list',
      'dashboard'



    ],
    [Role.organisation]: [
      'create-doctor',
      'doctor-list',
      'patient-history'
    ],
    [Role.doctor]: [
      'patient-create',
      'patient-history'
    ]
  };

  // if ((route.routeConfig?.path === 'create-organisation' || route.routeConfig?.path === 'organisation-list' ||  route.routeConfig?.path === 'doctor-list' || route.routeConfig?.path === 'create-doctor'  ) && role === Role.admin) {
  //   return true; 
  // } else if ((route.routeConfig?.path === 'create-doctor' || route.routeConfig?.path === 'doctor-list' || route.routeConfig?.path === 'patient-history') && role === Role.organisation) {
  //   return true;
  // } else if ((route.routeConfig?.path === 'patient-create' || route.routeConfig?.path === 'patient-history') && role === Role.doctor) {
  //   return true;
  // } else {
  //   return false;
  // }

  if (role && path && roleRoutes[role]?.includes(path)) {
    return true;
  } else {
    return false;
  }

};
