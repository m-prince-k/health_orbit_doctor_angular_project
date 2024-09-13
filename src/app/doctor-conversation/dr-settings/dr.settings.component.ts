import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';

@Component({
    selector: 'app-dr-settings',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './dr.settings.component.html',
    styleUrl: './dr.settings.component.scss',
})
export class DrSettingsComponent {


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
    ]


}
