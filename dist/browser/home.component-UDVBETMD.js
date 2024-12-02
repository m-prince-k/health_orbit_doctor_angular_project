import{a as s,b as d}from"./chunk-NVSHEAMU.js";import"./chunk-2UPRJZZV.js";import{a as l}from"./chunk-3ALRQDQV.js";import"./chunk-JLWTMGX5.js";import"./chunk-HUYSEPN2.js";import{b as a}from"./chunk-VFNXWVHD.js";import{z as o}from"./chunk-4VTRN7CA.js";import"./chunk-5NLL5WLP.js";import{j as n}from"./chunk-LNJG4CY6.js";import"./chunk-7IWRDXS4.js";import{ha as r,l as t,vb as e}from"./chunk-OPMJ6RVE.js";import"./chunk-WWX6BADO.js";var p=`<div class="doctorWrapper h-100">\r
    <!-- Header Row -->\r
    <app-dr-header></app-dr-header>\r
\r
    <!-- Header Row End -->\r
\r
\r
    <!-- Main Row -->\r
\r
    <main class="mainLayoutWrapper">\r
        <div class="sideBar">\r
            <app-dr-sidebar></app-dr-sidebar>\r
        </div>\r
        <div class="routerWrapper">\r
            <router-outlet></router-outlet>\r
        </div>\r
    </main>\r
    <!-- Main Row End -->\r
\r
\r
\r
\r
    <!-- <div class="row"> -->\r
    <!-- <div class="sidebarWrapper">\r
                <div class="sidebar h-100">\r
                    <app-dr-sidebar></app-dr-sidebar>\r
                </div>\r
        </div> -->\r
    <!-- <div class="col-12 col-sm-12 col-md-12 col-lg-11"> -->\r
    <!-- <div class="doctor-cotent-header">\r
                <div class="header"><app-dr-header></app-dr-header></div>\r
                <div class="doctor-cotent"><router-outlet></router-outlet></div>\r
            </div> -->\r
    <!-- </div> -->\r
    <!-- </div> -->\r
</div>`;var m=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.doctorWrapper .mainLayoutWrapper{display:flex;height:calc(100% - 80px)}.doctorWrapper .mainLayoutWrapper .sideBar{flex:0 0 110px}.doctorWrapper .mainLayoutWrapper .routerWrapper{flex:1 1 100%}
`;var f=`<div class="sideBarWrapper">
    @if(authService.loginRole === 'Doctor'){
        <ul class="navlist">
            @for (link of doctorLink; track $index) {
            <li class="navlistItem">
                <a [routerLink]="link.link"  routerLinkActive='active' class="navLink">{{link.label}}</a>
            </li>
            }
        </ul>
        }@else if(authService.loginRole === 'Admin'){
        <ul class="navlist">
            @for (link of superAdminLink; track $index) {
            <li class="navlistItem">
                <a [routerLink]="link.link" routerLinkActive='active' class="navLink">{{link.label}}</a>
            </li>
            }
        </ul>
        }@else{
        <ul class="navlist">
            @for (link of organisationLink; track $index) {
            <li class="navlistItem">
                <a [routerLink]="link.link" routerLinkActive='active' class="navLink">{{link.label}}</a>
            </li>
            }
        </ul>
        }
</div>`;var c=`.sideBarWrapper{width:250px;height:100vh;padding:16px;background:#f5f7ff}.sideBarWrapper .navlist{list-style:none;padding:0}.sideBarWrapper .navlist .navlistItem{margin-bottom:8px}.sideBarWrapper .navlist .navLink{text-decoration:none;padding:12px;display:inline-block;transition:all .3s ease-in;border-radius:8px;width:100%;color:#000}.sideBarWrapper .navlist .navLink:hover,.sideBarWrapper .navlist .navLink.active{background:#442bc6;color:#fff}.sideBarWrapper .mobileBtn{display:none;background:transparent;border:none;width:40px;height:40px;cursor:pointer}@media screen and (max-width: 768px){.sideBarWrapper .mobileBtn{display:block}}
`;var i=class{constructor(){this.authService=r(a),this.routerService=r(n),this.doctorLink=[{label:"New Encounter",link:"/home/patient/patient-create"},{label:"History",link:"/home/patient/patient-history"}],this.superAdminLink=[{label:"Create Organisation",link:"/home/organisation/create-organisation"},{label:"Organisation List",link:"/home/organisation/organisation-list"},{label:"Doctor List",link:"/home/doctor/doctor-list"}],this.organisationLink=[{label:"Create Doctor",link:"/home/doctor/create-doctor"},{label:"Doctor list",link:"/home/doctor/doctor-list"}]}};i=t([e({selector:"app-sidebar",standalone:!0,imports:[o],template:f,styles:[c]})],i);var h=class{constructor(){this.isOpen=!0}};h=t([e({selector:"app-home",standalone:!0,imports:[l,o,i,s,d],template:p,styles:[m]})],h);export{h as HomeComponent};
