import { Routes } from "@angular/router";
import { roleGuard } from "../../shared/guards/role.guard";

export const routes:Routes = [
    
    {
        path:'',
        redirectTo:'user-list',
        pathMatch:'full'
    },
    {
        path:'user-list',
        loadComponent:()=>import('./user-list/user-list.component').then(m=>m.UserListComponent),
        title:'User List',
        canActivate:[roleGuard]
    }
 ];