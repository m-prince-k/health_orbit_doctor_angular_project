import { NgStyle } from '@angular/common';
import { Component, Input } from '@angular/core';


type LOADERTYPE = 'line' |'circle'| 'summary' | 'chips' | 'sessionList'
@Component({
  selector: 'app-skeleton-loader',
  standalone: true,
  imports: [NgStyle],
  templateUrl: './skeleton-loader.component.html',
  styleUrl: './skeleton-loader.component.scss'
})
export class SkeletonLoaderComponent {
  @Input() lines!: number;            // Number of lines in the paragraph
  @Input() lineHeight: string = '16px';  // Height of each line
  @Input() borderRadius: string = '4px'; // Border radius for each line
  @Input() loaderType:LOADERTYPE = 'line';
  // Randomly varying widths for a natural paragraph effect
  lineWidths!:Array<string>;
  
  ngOnChanges(){
    this.lineWidths = Array.from({ length: this.lines }, () => `${80 + Math.random() * 20}%`);
  }
}