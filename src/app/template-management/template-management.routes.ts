import { Routes } from "@angular/router";

export const routes:Routes =[

    {
        path:'',
        redirectTo:'template',
        pathMatch:'full'
    },  
    {
        path:'template',
        loadComponent:() => import('./template-list/template-list.component').then(m=>m.TemplateListComponent) 
    },
    {
        path:'community',
        loadComponent:() => import('./community/community.component').then(m=>m.CommunityComponent)
    },
    {
        path:'template-form',
        loadComponent:() => import('./template-create-form/template-create-form.component').then(m=>m.TemplateCreateFormComponent)
    },
    {
        path:'template-form/:id',
        loadComponent:() => import('./template-create-form/template-create-form.component').then(m=>m.TemplateCreateFormComponent)
    }
]