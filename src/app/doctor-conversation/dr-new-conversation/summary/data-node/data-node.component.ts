import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, inject, Input, Output, ViewChild } from '@angular/core';
import { ToasterService } from '../../../../shared/services/toaster.service';


interface Node {
  primary_key: string;
  value: Array<Node> | Array<string> | string;
}

@Component({
    selector: 'app-data-node',
    imports: [CommonModule],
    templateUrl: './data-node.component.html',
    styleUrl: './data-node.component.scss'
})



export class DataNodeComponent {

  @Input() node!: Node | any;
  @Input() depth: number = 0;
  @Input() isEditable: boolean = false;



  toasterService = inject(ToasterService);

  @Output() emitHighlightedText = new EventEmitter();

  @ViewChild('summaryOuput') summaryOuputContainer!: ElementRef<HTMLDivElement>;


  ngOnChanges(){

    this.node = this.node;
  }


  ngOnInit() {
  }


  extractKeys(data: any[]): string[] {
    if (!Array.isArray(data) || data.length === 0) return [];
    return Object.keys(data[0]);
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

  // Handle content edit blur event
  // Handle content edit blur event
  onValueBlur(event: any, parent: any, index: any) {
    const newValue = event.target.innerText.trim();

    if (newValue === '') {
      // Remove the value if it's empty
      if (Array.isArray(parent)) {
        // If parent is an array, remove the element at index
        parent.splice(index, 1);
      } else if (index === 'value') {
        // If it's a single value object, reset it to empty
        delete parent.value;
      } else {
        // For nested object arrays, remove the object itself
        parent.splice(index, 1);
      }
    } else {
      // Update value if not empty
      if (index === 'value') {
        // If editing a single string value
        parent.value = newValue;
      } else {
        // If editing an array item (array of strings or objects)
        if (typeof parent[index] === 'string') {
          parent[index] = newValue;
        } else {
          parent[index].value = newValue;
        }
      }
    }
  }


  // Add new item to array or object
  addNewItem(parent: any, type: string) {
    if (Array.isArray(parent)) {
      // If parent is an array
      if (type === 'string') {
        parent.push('New Item');
      } else {
        parent.push({
          primary_key: 'New Item',
          value: ''
        });
      }
    } else if (parent && parent.value) {
      // If parent is an object with a value (for single string values)
      if (Array.isArray(parent.value)) {
        parent.value.push(
          type === 'string'
            ? 'New Item' // Add string for arrays of strings
            : { primary_key: 'New Item', value: '' } // Add object for arrays of objects
        );
      } else {
        parent.value = ['New Item'];
      }
    }
  }

  emitHighlight(event: any) {
    this.emitHighlightedText.emit(event);
  }


  async copyDataBasedOnSection() {
    console.log(this.summaryOuputContainer.nativeElement.innerHTML);
    const summaryContainer = this.summaryOuputContainer.nativeElement;
    const textArea = document.createElement('textarea');
    if (textArea) {
      textArea.value = this.summaryOuputContainer.nativeElement.innerText!;
      document.body.appendChild(textArea)
      await navigator.clipboard.writeText(textArea.value!).then(() => {
        this.toasterService.showToaster({
          title: "Success",
          message: "Copy to Clipboard",
        }, 'success-light');
      });
      document.body.removeChild(textArea)

    }
  }

}
