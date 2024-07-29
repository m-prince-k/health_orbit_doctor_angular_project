import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { AuthService } from '../../shared/services/auth.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-dr-sidebar',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './dr.sidebar.component.html',
    styleUrl: './dr.sidebar.component.scss',
})
export class DrSidebarComponent implements OnInit {

    constructor(
        private authService: AuthService,
        private routerService: Router,
    ) { }

    ngOnInit(): void {

    }

    logout() {
        this.authService.logoutUser().subscribe({
            next: (response: any) => {
                if (response) {
                    localStorage.removeItem('token');
                    localStorage.removeItem('role');
                    localStorage.removeItem('roleId');
                    localStorage.removeItem('userData');
                    this.routerService.navigateByUrl('/')
                }
            }
        });
    }

    createNew(){
        // window.location.reload();
    }
}
