import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth.guard';
import { AdminProfileComponent } from './shared/components/profile/admin-profile/admin-profile.component';
import { OrgProfileComponent } from './shared/components/profile/org-profile/org-profile.component';
import { DoctorProfileComponent } from './shared/components/profile/doctor-profile/doctor-profile.component';
import { roleGuard } from './shared/guards/role.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent),
        title: 'login',
    },
    {
        path: 'forgot-password',
        loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent),
        title: 'Reset Password',
    },
    {
        path: 'register',
        redirectTo:'register-doctor',
        title: 'Register',
    },
    {
        path: 'register-doctor',
        loadComponent: () => import('./auth/signup/signup.component').then(m => m.SignupComponent),
        title: 'Doctor registration',
    },
    {
        path: 'register-organization',
        loadComponent: () => import('./auth/signup/signup.component').then(m => m.SignupComponent),
        title: 'Organization registration',
    },
    {
        path: 'home',
        loadChildren: () => import('./home/home.routes').then(m => m.routes),
        title: 'home',
        canActivate: [authGuard]
    },
    {
        path:'doctor',
        loadChildren:()=> import('./doctor-conversation/doctor.module.route').then(m=>m.DoctorRoutes),
        title:'doctor',
        canActivate:[roleGuard, authGuard]
    },
    {
        path: 'profile',
        loadChildren: () => import('./home/home.routes').then(m => [
            {
                path: '',
                redirectTo: 'admin',
                pathMatch: 'full',
            },
            {
                path: 'admin',
                component: AdminProfileComponent,
                title: 'Admin'
            },
            {
                path: 'organization',
                component: OrgProfileComponent,
                title: 'organization'
            },
            {
                path: 'doctor',
                component: DoctorProfileComponent,
                title: 'Doctor'
            }
        ]),
        title: 'Profile',
        canActivate: [authGuard]
    },
    {
        path: 'changelog',
        loadComponent: () => import('./changelog/changelog.component').then(m => m.ChangelogComponent),
    },
    {
        path:'template',
        loadChildren:()=>import('./template-management/template-management.routes').then(m=>m.routes),
        title:'Template',
    }

];
