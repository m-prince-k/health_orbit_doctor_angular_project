import { Component } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';

@Component({
    selector: 'app-dr-home',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './dr.home.component.html',
    styleUrl: './dr.home.component.scss',
})
export class DrHomeComponent {


}
