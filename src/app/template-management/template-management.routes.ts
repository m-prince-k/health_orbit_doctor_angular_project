import { Routes } from "@angular/router";

export const routes:Routes =[

    {
        path:'template',
        loadComponent:() => import('./template-list/template-list.component').then(m=>m.TemplateListComponent) 
    },
    {
        path:'community',
        loadComponent:() => import('./community/community.component').then(m=>m.CommunityComponent)
    }
]