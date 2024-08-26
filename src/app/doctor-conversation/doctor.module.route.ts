import { Routes } from '@angular/router';
import { roleGuard } from '../shared/guards/role.guard';
import { fetchDetailsResolver } from '../shared/resolver/fetch-details.resolver';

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
                path: 'new-conversation',
                loadComponent: () => import('./create-conversation/create-conversation.component').then(m => m.CreateConversationComponent),
                title: 'New-conversation',
            },
            {
                path: 'new-conversation/:id',
                loadComponent: () => import('./dr-new-conversation/dr.new.conversation.component').then(m => m.DrNewConversationComponent),
                title: 'New-conversation',
                resolve:{
                    data:fetchDetailsResolver
                }
            },
            {
                path: 'home',
                loadComponent: () => import('./dr-home/dr-home.component').then(m => m.DrHomeComponent),
                title: 'Home',
            },
            {
                path: 'settings',
                loadComponent: () => import('./dr-settings/dr.settings.component').then(m => m.DrSettingsComponent),
                title: 'Settings',
            },
        ]
    },

];
