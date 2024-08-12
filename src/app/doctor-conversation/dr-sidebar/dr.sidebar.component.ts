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
        private router: Router,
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
                    this.router.navigateByUrl('/')
                }
            }
        });

        this.authService.clearAllCookies();
        this.authService.clearSessionData();
        this.authService.clearLocalStorage();
        this.router.navigate(['/login']);
    }

    createNew() {
        const currentUrl = this.router.url;
        if (currentUrl === '/doctor/new-conversation') {
            this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
                this.router.navigate([currentUrl]);
            });
            localStorage.removeItem('patientId');
        }
    }
}
