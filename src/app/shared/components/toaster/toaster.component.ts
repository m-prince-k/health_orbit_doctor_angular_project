import { Component, effect, inject, Input } from '@angular/core';
import { TOASTERCONFIG, TOASTERTYPE } from './toater.modal';
import { ToasterServiceService } from '../../services/toaster-service.service';

@Component({
  selector: 'app-toaster',
  standalone: true,
  imports: [],
  templateUrl: './toaster.component.html',
  styleUrl: './toaster.component.scss'
})
export class ToasterComponent {


  toasterService = inject(ToasterServiceService)

  ngOnInit(){

  }

}
