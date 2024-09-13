import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { NgClass } from '@angular/common';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';

@Component({
    selector: 'app-dr-settings',
    standalone: true,
    imports: [SharedModule, NgClass, InitialsPipe],
    templateUrl: './dr.settings.component.html',
    styleUrl: './dr.settings.component.scss',
})
export class DrSettingsComponent {

    activeIndex!:number;

    protected settingOptions =[
        {
            label:'Account Details',
            description:'Info about you and your preferences.'
        },
        {
            label:'Clinical Notes',
            description:'Info about you and your preferences.'
        },
        {
            label:'Pricing & Plans',
            description:'Upgrade to get more out of HO subscription '
        }
    ];


    ngOnInit(){
        this.activeIndex = 0;
    }


    enableActive(index:number){
        this.activeIndex = index;
    }


}
