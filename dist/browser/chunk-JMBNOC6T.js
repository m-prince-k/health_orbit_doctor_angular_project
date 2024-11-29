import{a as k}from"./chunk-2UPRJZZV.js";import{a as w}from"./chunk-C6AMV2V7.js";import{a as x,b as y}from"./chunk-TPGEVIAX.js";import{a as b,b as r}from"./chunk-GJSJ32TK.js";import{z as s}from"./chunk-E7UTDSF2.js";import{j as n}from"./chunk-RVX4XTUI.js";import{Ab as p,Ba as f,W as g,f as d,ha as t,ic as v,l as o,ub as u,vb as a,ya as m,yb as h}from"./chunk-OPMJ6RVE.js";var S=`<div class="dr-header">\r
    <div class="logo d-flex align-items-center">\r
        <a routerLink="home"><img src="../../../assets/icons/logo.svg" alt="logo"></a>\r
        @if(headerTitle === 'New Conversation' ){\r
            <a [routerLink]="'/doctor/new-conversation'" class="headerlink"><p class="body-medium mb-0">{{headerTitle}}</p></a>\r
        }@else {\r
            <a [routerLink]="'/doctor/' + (headerTitle && headerTitle.toLowerCase())" class="headerlink"><p class="body-medium mb-0">{{headerTitle}}</p></a>\r
        }\r
  </div>\r
    <div class="info">\r
        @if(conversationService.isTranslate() && authService.loginRole === 'Doctor'){\r
        <div class="translate">\r
            <img [src]="languageModel ? '../../../assets/icons/tranlate_active.svg': '../../../assets/icons/translateIcon.svg'"\r
                alt="translate" (click)="ShowLanguageSideBar()">\r
        </div>\r
        }\r
        <!-- <div class="note">\r
            <img src="assets/icons/header/notification.svg" alt="notification">\r
            <span class="badges">3</span>\r
        </div> -->\r
        <div class="profile">\r
            <span class="body-medium">{{userData?.full_name | initials}}</span>\r
        </div>\r
        <div class="name">\r
            <h2>{{authService.userData$().full_name}}</h2>\r
            <span>{{userData?.role}}</span>\r
        </div>\r
        <div class="menu">\r
            <!-- <img src="assets/icons/header/arrow-down.svg" alt="arrow-down" [matMenuTriggerFor]="menu"> -->\r
            <mat-menu #menu="matMenu">\r
                <!-- <button mat-menu-item>\r
                    <mat-icon>dialpad</mat-icon>\r
                    <span>Redial</span>\r
                </button>\r
                <button mat-menu-item disabled>\r
                    <mat-icon>voicemail</mat-icon>\r
                    <span>Check voice mail</span>\r
                </button>\r
                <button mat-menu-item>\r
                    <mat-icon>notifications_off</mat-icon>\r
                    <span>Disable alerts</span>\r
                </button> -->\r
            </mat-menu>\r
        </div>\r
    </div>\r
</div>\r
\r
<div class="language-model" [ngClass]="languageModel?'active':''" appOutsideClick\r
    (outsideClick)="languageModel = false">\r
    <p class="title-1">Choose your preferred language</p>\r
    <div class="choose-language">\r
        <p class="title body m-0"><span>Select language : </span></p>\r
        <div class="select-language">\r
            @if (isgettingLeng) {\r
            <div class="d-flex justify-content-center"><mat-spinner [diameter]="25"></mat-spinner></div>\r
            }@else {\r
            <mat-select (selectionChange)="getSelectedLang($event)" [value]="selectedLanguage">\r
                @for (language of languageLiast; track $index) {\r
                <mat-option [value]="language.code">{{language.name}}</mat-option>\r
                }\r
            </mat-select>\r
            }\r
        </div>\r
    </div>\r
    <p class="title-1 mt-4">Set this as default language for:</p>\r
    <!-- <div class="language-for">\r
        @for (item of languageFor; track item;let i = $index) {\r
        <div class="items">\r
            <div class="name">{{item.name}}</div>\r
            <mat-checkbox color="primary" [checked]="item.checked"\r
                (change)="updateData($event.checked, i)"></mat-checkbox>\r
        </div>\r
        }\r
    </div> -->\r
    <div class="smart-transcript mt-2">\r
        <div class="items">\r
            <div class="name">Smart transcript</div>\r
            <mat-checkbox color="primary" [checked]="true" [disabled]="true"></mat-checkbox>\r
        </div>\r
    </div>\r
    <p class="description">HO.AI is capable of understanding multilingual conversations between doctors and patients,\r
        even when the discussion involves mixed languages or refers to someone else's medical condition.</p>\r
</div>`;var C=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.dr-header{display:flex;align-items:center;justify-content:space-between;padding:12px 16px}.dr-header .headerlink{text-decoration:none;color:#000}.dr-header .logo img{margin-right:50px}.dr-header .name span{font-size:14px;font-weight:500}.dr-header .info{display:flex;align-items:center;gap:18px}.dr-header .info .translate img{cursor:pointer}.dr-header .info .note{position:relative}.dr-header .info .note .badges{position:absolute;background-color:#df3529;font-size:10px;font-weight:700;color:#fff;padding:1px 5px 0;border-radius:50%;top:-7px;right:-9px}.dr-header .info .profile span{width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:4px;overflow:hidden;object-fit:fill;background:linear-gradient(163deg,#d7a6e3,#a494f2 23%,#592de8 94%);color:#fff}.dr-header .info .name h2{font-size:1.2rem;letter-spacing:.5px;font-weight:500;margin:0}.dr-header .info .name span{font-size:1rem;letter-spacing:.5px;font-weight:400}.dr-header .info .menu{width:12px;height:8px;overflow:hidden;text-align:center;display:flex;justify-content:center;border-radius:2px}.dr-header .info .menu img{width:30px;height:30px;cursor:pointer;margin:-11px 0 0}.language-model{position:fixed;right:-400px;top:68px;width:400px;height:100%;background-color:#fff;transition:all .3s ease-in-out;padding:20px;box-shadow:0 25px 40px -10px #00000029;z-index:999}.language-model .choose-language{display:flex;align-items:center;gap:6%}.language-model .choose-language .title span{white-space:nowrap}.language-model .choose-language .select-language{width:100%}.language-model .choose-language .select-language mat-select{color:#2b2532;font-size:1.4rem;font-weight:700;line-height:23.8px;text-align:left}.language-model .language-for{border-top:1px solid #E3DFE7;padding:12px 0;border-bottom:1px solid #E3DFE7}.language-model .language-for .items{display:flex;align-items:center;justify-content:space-between}.language-model .language-for .items .name{font-family:Poppins;font-size:1.4rem;font-weight:500;line-height:23.8px;text-align:left;color:#554864}.language-model .smart-transcript .items{display:flex;align-items:center;justify-content:space-between}.language-model .smart-transcript .items .name{font-family:Poppins;font-size:1.4rem;font-weight:500;line-height:23.8px;text-align:left;color:#554864}.language-model .description{font-family:Poppins;font-size:1.2rem;font-weight:400;line-height:18px;letter-spacing:.5px;text-align:left;color:#827198}.language-model.active{right:0}.title-1{font-family:Poppins;font-size:1.2rem;font-weight:500;line-height:18px;letter-spacing:.5px;text-align:left;color:#a5666c}
`;var l=class{constructor(e){this.elementRef=e,this.outsideClick=new m}onClick(e){!e.closest(".language-model")&&document.querySelector(".language-model").classList.contains("active")&&!e.closest(".translate")&&this.outsideClick.emit()}static{this.ctorParameters=()=>[{type:f}]}static{this.propDecorators={outsideClick:[{type:h}],onClick:[{type:p,args:["document:click",["$event.target"]]}]}}};l=o([u({selector:"[appOutsideClick]",standalone:!0})],l);var L=class{constructor(e,i){this.encryptionService=e,this.translationService=i,this.authService=t(r),this.userData="",this.languageModel=!1,this.isgettingLeng=!1,this.languageLiast=[],this.selectedLanguage="en",this.languageFor=[{checked:!1,name:"Original transcript"},{checked:!1,name:"Optimised transcript"},{checked:!1,name:"Summary"}],this.headerTitle="",this.conversationService=t(w),this.router=t(n),this.destroy$=new d,v(()=>{this.isTranslate=this.conversationService.isTranslate(),this.selectedLanguage=this.conversationService.selectedLangugae()})}ngOnInit(){this.userData=this.encryptionService.getDecryptedData("userData"),this.conversationService.selectedLangugae.set(this.selectedLanguage),this.getTitle()}getSelectedLang(e){e.value&&(this.conversationService.selectedLangugae.update(i=>i=e.value),this.languageModel=!1)}updateData(e,i){}ShowLanguageSideBar(){this.languageModel=!this.languageModel,this.languageModel&&this.languageLiast?.length<=0&&(this.isgettingLeng=!0,this.translationService.getSupportedLangugae().pipe(g(this.destroy$)).subscribe({next:e=>{e&&(this.languageLiast=e?.data,this.isgettingLeng=!1)}}))}getTitle(){let e=this.router.url.split("/"),i=e[e.length-1],D={home:"Home","new-conversation":"New Conversation"};this.headerTitle=D[i]}ngOnDestroy(){this.destroy$.next(),this.destroy$.complete()}static{this.ctorParameters=()=>[{type:b},{type:x}]}};L=o([a({selector:"app-dr-header",standalone:!0,imports:[s,k,l],template:S,styles:[C]})],L);var z=`<div class="dr-sidebar">\r
    <!-- <div class="logo">\r
        <img src="assets/icons/sidebar/logo.svg" alt="logo">\r
    </div> -->\r
    <div class="linkes">\r
\r
        @if(authService.loginRole === 'Doctor'){\r
        <ul>\r
            @for (item of doctorRoutes; track $index) {\r
            <li [routerLink]="item.url" [routerLinkActive]="item.activeRouteClass" (click)="createNew()">\r
                <img [src]="item.icon" alt="logo">\r
                <p>{{item.label}}</p>\r
            </li>\r
            }\r
        </ul>\r
        }@else if(authService.loginRole === 'Admin'){\r
            <ul>\r
                @for (item of adminRoutes ; track $index) {\r
                <li [routerLink]="item.url" [routerLinkActive]="item.activeRouteClass" (click)="createNew()">\r
                    <img [src]="item.icon" alt="logo">\r
                    <p>{{item.label}}</p>\r
                </li>\r
                }\r
            </ul>\r
        }@else {\r
        <ul>\r
            @for (item of organizationRoutes ; track $index) {\r
            <li [routerLink]="item.url" [routerLinkActive]="item.activeRouteClass" (click)="createNew()">\r
                <img [src]="item.icon" alt="logo">\r
                <p>{{item.label}}</p>\r
            </li>\r
            }\r
        </ul>\r
        }\r
        <!-- <li routerLinkActive="active-route">\r
                <img src="assets/icons/sidebar/setting.svg" alt="setting">\r
                <p>Settings</p>\r
            </li> -->\r
    </div>\r
    <div class="actions">\r
        <img src="assets/icons/sidebar/logout.svg" alt="logout" (click)="logout()">\r
        <p (click)="logout()">Logout</p>\r
    </div>\r
</div>`;var R=`@font-face{font-family:Material Icons;font-style:normal;font-weight:400;src:url("./media/meterial-fonts-LEZCGFVT.woff2") format("woff2")}.material-icons{font-family:Material Icons;font-weight:400;font-style:normal;font-size:24px;line-height:1;letter-spacing:normal;text-transform:none;display:inline-block;white-space:nowrap;word-wrap:normal;direction:ltr;-webkit-font-feature-settings:"liga";-webkit-font-smoothing:antialiased}.font72-700{font-size:7.2rem;font-weight:700}.font42-400,.font42-500,.font42-700{font-size:4.2rem;font-weight:400}.font42-700{font-weight:700}.font42-500{font-weight:500}.font35-400,.font35-500,.font35-700{font-size:3.5rem;font-weight:400}.font35-700{font-weight:700}.font35-500{font-weight:500}.font29-400,.font29-500,.font29-700{font-size:2.9rem;font-weight:400}.font29-700{font-weight:700}.font29-500{font-weight:500}.font24-400,.font24-500,.font24-700{font-size:2.4rem;font-weight:400}.font24-700{font-weight:700}.font24-500{font-weight:500}.headline,.headline-medium,.headline-bold{font-size:1.8rem;font-weight:400}.headline-bold{font-weight:700}.headline-medium{font-weight:500}.body,.body-medium,.body-bold{font-size:1.4rem;font-weight:400}.body-bold{font-weight:700}.body-medium{font-weight:500}.subtitle,.subtitle-medium{font-size:1.2rem;font-weight:400}.subtitle-bold{font-weight:700}.subtitle-medium{font-weight:500}.caption,.caption-bold{font-size:1rem;font-weight:400}.caption-bold{font-weight:700}.dr-sidebar{display:flex;flex-direction:column;align-items:center;justify-content:space-between;height:100%}.dr-sidebar .linkes{margin-top:auto}.dr-sidebar .linkes ul{margin:0;padding:0;list-style:none}.dr-sidebar .linkes ul li{padding:12px 0;text-align:center;cursor:pointer}.dr-sidebar .linkes ul li img{padding:12px;border-radius:4px}.dr-sidebar .linkes ul li p{margin:0;font-size:10px;font-weight:500;line-height:15px;letter-spacing:.5px;color:#2b2532}.dr-sidebar .actions{margin-top:auto}.dr-sidebar .actions img{padding:12px;border-radius:4px;cursor:pointer}.dr-sidebar .actions p{margin:0;font-size:10px;font-weight:500;line-height:15px;letter-spacing:.5px;color:#2b2532;cursor:pointer}.active-route img{background-color:#ece4fc}.active-route p{color:#4121b3!important}
`;var _=class{constructor(){this.doctorRoutes=[{label:"Home",icon:"assets/icons/sidebar/message-add.svg",activeRouteClass:["active-route"],url:"home"},{label:"Patients",icon:"assets/icons/sidebar/category.svg",activeRouteClass:["active-route"],url:"patient-list"},{label:"Setting",icon:"assets/icons/sidebar/setting.svg",activeRouteClass:["active-route"],url:"settings"}],this.organizationRoutes=[{label:"Home",icon:"assets/icons/sidebar/message-add.svg",activeRouteClass:["active-route"],url:"doctor/dashboard"},{label:"Doctors",icon:"assets/icons/sidebar/category.svg",activeRouteClass:["active-route"],url:"doctor/doctor-list"}],this.adminRoutes=[{label:"Home",icon:"assets/icons/sidebar/message-add.svg",activeRouteClass:["active-route"],url:"/home/organisation/dashboard"},{label:"Organisation List",icon:"assets/icons/sidebar/category.svg",activeRouteClass:["active-route"],url:"/home/organisation/organisation-list"},{label:"Doctor List",icon:"assets/icons/sidebar/category.svg",activeRouteClass:["active-route"],url:"/home/doctor/doctor-list"},{label:"Prompt List",icon:"assets/icons/sidebar/category.svg",activeRouteClass:["active-route"],url:"/home/organisation/prompt-list"},{label:"Specialization List",icon:"assets/icons/sidebar/category.svg",activeRouteClass:["active-route"],url:"/home/organisation/specialization-list"},{label:"Setting",icon:"assets/icons/sidebar/setting.svg",activeRouteClass:["active-route"],url:"/home/organisation/settings"}],this.authService=t(r),this.router=t(n),this.commonService=t(y)}ngOnInit(){}logout(){this.authService.logoutUser().subscribe({next:e=>{e&&(localStorage.removeItem("token"),localStorage.removeItem("role"),localStorage.removeItem("roleId"),localStorage.removeItem("userData"),this.router.navigateByUrl("/"))}}),this.authService.clearAllCookies(),this.authService.clearSessionData(),this.authService.clearLocalStorage(),this.router.navigate(["/login"])}createNew(){let e=this.router.url;e==="/doctor/new-conversation"&&(this.router.navigateByUrl("/",{skipLocationChange:!0}).then(()=>{this.router.navigate([e])}),localStorage.removeItem("patientId"))}static{this.ctorParameters=()=>[]}};_=o([a({selector:"app-dr-sidebar",standalone:!0,imports:[s],template:z,styles:[R]})],_);export{L as a,_ as b};
