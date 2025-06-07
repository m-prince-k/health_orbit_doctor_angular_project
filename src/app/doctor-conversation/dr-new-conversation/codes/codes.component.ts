import { Component, Input } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';

@Component({
  selector: 'app-codes',
  standalone: true,
  imports: [SharedModule],
  templateUrl: './codes.component.html',
  styleUrl: './codes.component.scss'
})
export class CodesComponent {

  @Input() codeValue:any =  [];
  @Input() codeType!:string;
  tableColumn = ['Code', 'Name', 'Description']

}