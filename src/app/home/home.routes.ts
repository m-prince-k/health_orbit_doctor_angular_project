import { Routes } from '@angular/router';
import { roleGuard } from '../shared/guards/role.guard';
import { inject } from '@angular/core';
import { AuthService } from '../shared/services/auth.service';

export const routes: Routes = [

    {
        path: '',
        loadComponent: () => import('./home.component').then(m => m.HomeComponent),
        children: [
            {
                path: '',
                redirectTo: 'patient-create',
                pathMatch: 'full',
            },
            {
                path:'patient',
                loadChildren:()=>import('./doctor/patient.routes').then(m=>m.routes)
            },
            {
                path:'doctor',
                loadChildren:()=>import('./organisation/doctor.routes').then(m=>m.routes)
            },
            {
                path: 'organisation',
                loadChildren: () => import('./admin/organisation.routes').then(m => m.routes),
            }
        ]
    },
    // {
    //     path:'home',
    //     loadComponent:()=>import('./patient-details/patient-details.component').then(m=>m.PatientDetailsComponent),
    //     title:'patient details'
    // }
]