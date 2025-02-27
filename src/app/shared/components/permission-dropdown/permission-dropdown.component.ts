import { Component, Input } from '@angular/core';
import { SharedModule } from '../../shared.module';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-permission-dropdown',
  imports: [SharedModule],
  templateUrl: './permission-dropdown.component.html',
  styleUrl: './permission-dropdown.component.scss'
})
export class PermissionDropdownComponent {

  @Input() formGroup!: FormGroup;
}
