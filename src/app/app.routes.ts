import { Routes } from '@angular/router';
import { authGuard } from './shared/guards/auth.guard';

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
        path: 'home',
        loadChildren: () => import('./home/home.routes').then(m => m.routes),
        title: 'home',
        canActivate: [authGuard]
    }
];
