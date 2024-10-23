import { Component } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { RouterOutlet } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { SidebarComponent } from './sidebar/sidebar/sidebar.component';
import { DrHeaderComponent } from "../doctor-conversation/dr-header/dr.header.component";
import { DrSidebarComponent } from '../doctor-conversation/dr-sidebar/dr.sidebar.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent, SharedModule, SidebarComponent, DrHeaderComponent, DrSidebarComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  isOpen:boolean = true;

}
