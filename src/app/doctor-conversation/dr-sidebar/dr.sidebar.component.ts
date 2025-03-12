import { Component, inject, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { AuthService } from '../../shared/services/auth.service';
import { Router } from '@angular/router';
import { PendoService } from '../../shared/services/pendo.service';
import { CommonService } from '../../shared/services/common.service';

@Component({
    selector: 'app-dr-sidebar',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './dr.sidebar.component.html',
    styleUrl: './dr.sidebar.component.scss',
})
export class DrSidebarComponent implements OnInit {


    doctorRoutes = [
        {
            label: 'Home',
            icon: 'assets/icons/sidebar/message-add.svg',
            activeRouteClass: ['active-route'],
            url: 'home'
        },
        {
            label: 'Patients',
            icon: 'assets/icons/sidebar/category.svg',
            activeRouteClass: ['active-route'],
            url: 'patient-list'
        }, {
            label: 'Setting',
            icon: 'assets/icons/sidebar/setting.svg',
            activeRouteClass: ['active-route'],
            url: 'settings'
        },
        // {
        //     label: 'Template',
        //     icon: 'assets/icons/task-square.svg',
        //     activeRouteClass: ['active-route'],
        //     url: 'templatelist'
        // },
        //  {
        //     label: 'Community',
        //     icon: 'assets/icons/global.svg',
        //     activeRouteClass: ['active-route'],
        //     url: 'community'
        // },
    ];

    organizationRoutes = [
        {
            label: 'Home',
            icon: 'assets/icons/sidebar/message-add.svg',
            activeRouteClass: ['active-route'],
            url: 'doctor/dashboard'
        },
        {
            label: 'Doctors',
            icon: 'assets/icons/sidebar/category.svg',
            activeRouteClass: ['active-route'],
            url: 'doctor/doctor-list'
        },
        {
            label: 'Template',
            icon: 'assets/icons/task-square.svg',
            activeRouteClass: ['active-route'],
            url: '/home/doctor/templatelist'
        },
        {
            label: 'Setting',
            icon: 'assets/icons/sidebar/setting.svg',
            activeRouteClass: ['active-route'],
            url: '/home/doctor/setting'
        }
    ]

    adminRoutes = [
        {
            label: 'Home',
            icon: 'assets/icons/sidebar/message-add.svg',
            activeRouteClass: ['active-route'],
            url: '/home/organisation/dashboard'
        },
        {
            label: 'Organisation List',
            icon: 'assets/icons/sidebar/category.svg',
            activeRouteClass: ['active-route'],
            url: '/home/organisation/organisation-list'
        },
        {
            label: 'Doctor List',
            icon: 'assets/icons/sidebar/category.svg',
            activeRouteClass: ['active-route'],
            url: '/home/doctor/doctor-list'
        },
        {
            label: 'Prompt List',
            icon: 'assets/icons/sidebar/category.svg',
            activeRouteClass: ['active-route'],
            url: '/home/organisation/prompt-list'
        },
        {
            label: 'Specialization List',
            icon: 'assets/icons/sidebar/category.svg',
            activeRouteClass: ['active-route'],
            url: '/home/organisation/specialization-list'
        },
        {
            label: 'Template',
            icon: 'assets/icons/task-square.svg',
            activeRouteClass: ['active-route'],
            url: '/home/organisation/templatelist'
        },
        {
            label: 'Setting',
            icon: 'assets/icons/sidebar/setting.svg',
            activeRouteClass: ['active-route'],
            url: '/home/organisation/settings'
        },

    ];


    salesRole = [
        {
            label: 'User List',
            icon: 'assets/icons/sidebar/category.svg',
            activeRouteClass: ['active-route'],
            url: '/home/sales/user-list'
        },
    ]

    authService = inject(AuthService);
    router = inject(Router);
    commonService = inject(CommonService);

    constructor() { }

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
                    this.authService.clearSessionData();
                    this.authService.clearLocalStorage();
                    this.router.navigateByUrl('/login')
                }
            }
        });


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
