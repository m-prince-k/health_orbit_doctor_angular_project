import { Routes } from "@angular/router";

export const routes:Routes = [
    {
        path:'',
        redirectTo:'audit-tracking',
        pathMatch:'full'
    },
    {
        path:'audit-tracking',
        loadComponent:()=>import('./components/dashboard/dashboard.component').then(m=>m.DashboardComponent),
        title:'Audit Tracking'
    },
    {
        path:'audit-log',
        loadComponent:()=>import('./components/audit-log/audit-log.component').then(m=>m.AuditLogComponent),
        title:'Audit Log'
    }
]