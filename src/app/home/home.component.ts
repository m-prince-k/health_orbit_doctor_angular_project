import { Component, inject } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { RouterOutlet } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { SidebarComponent } from './sidebar/sidebar/sidebar.component';
import { DrHeaderComponent } from "../doctor-conversation/dr-header/dr.header.component";
import { DrSidebarComponent } from '../doctor-conversation/dr-sidebar/dr.sidebar.component';
import { AuthService } from '../shared/services/auth.service';
import {Role} from '../shared/enum/role';

@Component({
    selector: 'app-home',
    imports: [SharedModule, DrHeaderComponent, DrSidebarComponent],
    templateUrl: './home.component.html',
    styleUrl: './home.component.scss'
})
export class HomeComponent {

  isOpen:boolean = true;
  loginRole = Role;

  authService = inject(AuthService);


}
