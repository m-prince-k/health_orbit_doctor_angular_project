import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';


interface Node {
  primary_key: string;
  value: Array<Node> | Array<string> | string;
}

@Component({
  selector: 'app-data-node',
  imports: [CommonModule],
  standalone:true,
  templateUrl: './data-node.component.html',
  styleUrl: './data-node.component.scss'
})



export class DataNodeComponent {

  @Input() node!: Node | any;
  @Input() depth: number = 0;
  @Input() isEditable:boolean = false;


  ngOnInit() {
    console.log(this.node, "summary inner node")
  }


  checkObjectAndExtractKeys(target: unknown): Array<string> {
    let keysArray: string[] = [];
    if (target && typeof target === 'object') {
      keysArray = Object.keys(target);
    }
    return keysArray;
  }


  checkString(target: Array<Node> | Array<string> | string) {
    return typeof target === 'string';
  }

  checkArrayString(target: any): boolean {
    return Array.isArray(target) && target.every(item => typeof item === 'string');
  }
}
