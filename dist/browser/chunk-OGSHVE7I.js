import{b as l}from"./chunk-T5RAYPEI.js";import{z as r}from"./chunk-2H3HX4TH.js";import{j as n}from"./chunk-PZQVK5UF.js";import{ha as t,l as a,vb as o}from"./chunk-OPMJ6RVE.js";var s=`<div class="header-wrapper">\r
    <div class="brand-logo">\r
        <a\r
            [routerLink]="authService.loginRole === 'Admin' ? '/home/organisation/dashboard' : authService.loginRole === 'Organization' ? '/home/doctor/dashboard':'/home/patient/dashboard'">\r
            <img src="../../../assets/HealtOrbitlogo.svg" alt="logo" />\r
        </a>\r
    </div>\r
\r
    <div class="menuWrapper d-flex">\r
        @if(authService.loginRole === 'Doctor'){\r
        <ul class="navlist" [ngClass]="isShowMobileMenu ? 'show' :''">\r
            @for (link of doctorLink; track $index) {\r
            <li class="navlistItem">\r
                <a [routerLink]="link.link" routerLinkActive='active' class="navLink body"\r
                    (click)="gotoRoute(link)">{{link.label}}</a>\r
            </li>\r
            }\r
            <li class="navlistItem">\r
                <button class="btn close-btn body" (click)="hideMobileMenu()">X</button>\r
            </li>\r
        </ul>\r
        }@else if(authService.loginRole === 'Admin'){\r
        <ul class="navlist" [ngClass]="{'show': isShowMobileMenu}">\r
            @for (link of superAdminLink; track $index) {\r
            <li class="navlistItem">\r
                <a [routerLink]="link.link" routerLinkActive="active" class="navLink body">{{link.label}}</a>\r
            </li>\r
            }\r
            <li class="navlistItem">\r
                <button class="btn close-btn body" (click)="hideMobileMenu()">X</button>\r
            </li>\r
        </ul>\r
        }@else{\r
        <ul class="navlist" [ngClass]="{'show': isShowMobileMenu}">\r
            @for (link of organisationLink; track $index) {\r
            <li class="navlistItem">\r
                <a [routerLink]="link.link" routerLinkActive="active" class="navLink body">{{link.label}}</a>\r
            </li>\r
            }\r
            <li class="navlistItem">\r
                <button class="btn close-btn body" (click)="hideMobileMenu()">X</button>\r
            </li>\r
        </ul>\r
        }\r
        <div class="cta-wrapper d-flex align-items-center ">\r
            <button class="mobileBtn" (click)="showMobileMenu()">\r
                <img src="../../../assets/hamburger.svg" alt="mobile btn" class="iconbtn img-fluid body" width="40"\r
                    height="40" />\r
            </button>\r
            <button mat-button [matMenuTriggerFor]="menuUser">\r
                <mat-icon [matMenuTriggerFor]="menuUser"\r
                    style="font-size: 30px;width: 30px;height: 30px;">account_circle</mat-icon>\r
            </button>\r
            <mat-menu #menuUser="matMenu">\r
                <button mat-menu-item (click)="UserSetting()"><mat-icon class="me-2">manage_accounts</mat-icon>\r
                    {{authService.loginRole}}</button>\r
                <button mat-menu-item (click)="logout()"><mat-icon class="me-2">logout</mat-icon> Logout</button>\r
            </mat-menu>\r
        </div>\r
    </div>\r
\r
\r
</div>`;var c=`.header-wrapper{background:#fff;padding:16px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 0 22px 5px #0000001a}.header-wrapper .menuWrapper .navlist{list-style:none;display:flex;align-items:center;padding:0;margin-left:auto;margin-bottom:0;transition:all .3s ease-in}@media screen and (max-width: 768px){.header-wrapper .menuWrapper .navlist{position:fixed;top:0;bottom:0;left:0;background:#fff;z-index:99;width:50%;padding:24px;display:block;transform:translate(-100%)}}.header-wrapper .menuWrapper .navlist .navlistItem{position:relative}.header-wrapper .menuWrapper .navlist .navlistItem .navLink{padding:12px;text-decoration:none;display:inline-block;transition:all .3s ease-in;border-radius:8px;width:100%;color:#000}.header-wrapper .menuWrapper .navlist .navlistItem .navLink:hover:after{width:50%}.header-wrapper .menuWrapper .navlist .navlistItem .navLink.active:after{width:50%}.header-wrapper .menuWrapper .navlist .navlistItem .navLink:after{content:"";position:absolute;top:100%;z-index:99;display:block;width:0;background:#4b49ac;height:2px;transition:width .3s ease-in}.header-wrapper .menuWrapper .navlist .navlistItem .close-btn{display:none}@media screen and (max-width: 768px){.header-wrapper .menuWrapper .navlist .navlistItem .close-btn{display:block;position:fixed;top:1%;right:0;z-index:999}}@media screen and (max-width: 768px){.header-wrapper .menuWrapper .logout-btn{display:none!important}}.header-wrapper .menuWrapper .logout-btn.mobile{display:none!important}@media screen and (max-width: 768px){.header-wrapper .menuWrapper .logout-btn.mobile{display:block!important}}.header-wrapper .mobileBtn{display:none;background:transparent;border:none;width:40px;height:40px;cursor:pointer}@media screen and (max-width: 768px){.header-wrapper .mobileBtn{display:block}}.show{transform:translate(0)!important}
`;var p=class{constructor(){this.authService=t(l),this.routerService=t(n),this.isShowMobileMenu=!1,this.doctorLink=[{label:"Home",link:"/home/patient/dashboard"},{label:"New Patient",link:"/home/patient/patient-create"},{label:"History",link:"/home/patient/patient-history"}],this.superAdminLink=[{label:"Home",link:"/home/organisation/dashboard"},{label:"Organisation List",link:"/home/organisation/organisation-list"},{label:"Doctor List",link:"/home/doctor/doctor-list"},{label:"Prompt List",link:"/home/organisation/prompt-list"},{label:"Specialization List",link:"/home/organisation/specialization-list"}],this.organisationLink=[{label:"Home",link:"/home/doctor/dashboard"},{label:"Prompt List",link:"/home/doctor/prompt-list"},{label:"Doctor list",link:"/home/doctor/doctor-list"}]}ngOnInit(){}hideMobileMenu(){this.isShowMobileMenu=!1}showMobileMenu(){this.isShowMobileMenu=!0}logout(){this.authService.logoutUser().subscribe({next:e=>{e&&(localStorage.removeItem("token"),localStorage.removeItem("role"),localStorage.removeItem("roleId"),localStorage.removeItem("userData"),this.routerService.navigateByUrl("/"))}}),this.authService.clearAllCookies(),this.authService.clearSessionData(),this.authService.clearLocalStorage(),this.routerService.navigate(["/login"])}gotoRoute(e){let i="/home/patient/patient-create";this.routerService.url===i&&e?.link===i?window.location.reload():this.routerService.navigate([e?.link])}UserSetting(){let e=this.authService.loginRole.toLowerCase();this.routerService.navigate([`/profile/${e}`])}};p=a([o({selector:"app-header",standalone:!0,imports:[r],template:s,styles:[c]})],p);export{p as a};
