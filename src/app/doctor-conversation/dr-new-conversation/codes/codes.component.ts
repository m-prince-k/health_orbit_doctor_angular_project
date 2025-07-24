import { Component, Input, SimpleChanges } from '@angular/core';
import { SharedModule } from '../../../shared/shared.module';

@Component({
    selector: 'app-codes',
    imports: [SharedModule],
    templateUrl: './codes.component.html',
    styleUrl: './codes.component.scss'
})
export class CodesComponent {

  @Input() codeValue:any =  [];
  @Input() codeType!:string;
  tableColumn = ['Code', 'Name', 'Description'];


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['codeValue']) {
      this.codeValue = changes['codeValue'].currentValue;
    }
  }
}