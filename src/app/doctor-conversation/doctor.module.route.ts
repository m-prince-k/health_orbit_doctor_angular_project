import { Routes } from '@angular/router';
import { roleGuard } from '../shared/guards/role.guard';
import { fetchDetailsResolver } from '../shared/resolver/fetch-details.resolver';
import { dataLossGuard } from '../shared/guards/data-loss.guard';

export const DoctorRoutes: Routes = [
    {
        path: '',
        loadComponent: () => import('./doctor.conversation.component').then(m => m.DoctorConversationComponent),
        title: 'Doctor',
        children: [
            {
                path: '',
                redirectTo: 'new-conversation',
                pathMatch: 'full',
            },
            {
                path: 'home',
                loadComponent: () => import('./create-conversation/create-conversation.component').then(m => m.CreateConversationComponent),
                title: 'Home',
                canDeactivate:[dataLossGuard]
            },
            {
                path: 'home/:id',
                loadComponent: () => import('./dr-new-conversation/dr.new.conversation.component').then(m => m.DrNewConversationComponent),
                title: 'Home',
                canDeactivate:[dataLossGuard]
            },
            {
                path: 'new-consultation',
                loadComponent: () => import('./dr-new-conversation/dr.new.conversation.component').then(m => m.DrNewConversationComponent),
                title: 'New Consultation',
                canDeactivate:[dataLossGuard]
            },
            {
                path: 'new-consultation/:id',
                loadComponent: () => import('./dr-new-conversation/dr.new.conversation.component').then(m => m.DrNewConversationComponent),
                title: 'New Consultation',
                canDeactivate:[dataLossGuard]
            },
            {
                path: 'new-session',
                loadComponent: () => import('./dr-new-conversation/dr.new.conversation.component').then(m => m.DrNewConversationComponent),
                title: 'New Session',
                canDeactivate:[dataLossGuard]

            },
            {
                path: 'new-session/:id',
                loadComponent: () => import('./dr-new-conversation/dr.new.conversation.component').then(m => m.DrNewConversationComponent),
                title: 'New Session',
                canDeactivate:[dataLossGuard]
            },
            {
                path: 'patient-list',
                loadComponent: () => import('./dr-home/dr-home.component').then(m => m.DrHomeComponent),
                title: 'Patient List',
                canDeactivate:[dataLossGuard]
            },
            {
                path: 'settings',
                loadComponent: () => import('./dr-settings/dr.settings.component').then(m => m.DrSettingsComponent),
                title: 'Settings',
                canDeactivate:[dataLossGuard]
            },
            {
                path:'templatelist',
                loadChildren:()=>import('../template-management/template-management.routes').then(m=>m.routes),
                title:'Template List'
            },
        ]
    },

];
