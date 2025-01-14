import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonService } from '../services/common.service';
import { NgIf } from '@angular/common';
import { SharedModule } from '../shared.module';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [NgIf, SharedModule],
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class LoaderComponent implements OnInit{

  loaderService = inject(CommonService);
  constructor() {}

  ngOnInit(): void {}

}
