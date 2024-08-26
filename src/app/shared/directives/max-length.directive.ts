import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appMaxLength]',
  standalone: true
})
export class MaxLengthDirective {
  @Input('appMaxLength') maxLength!: number;
  constructor(private el: ElementRef) { }
  @HostListener('input', ['$event']) onInputChange(event: Event) {
    const input = this.el.nativeElement as HTMLInputElement;
    const value = input.value;
    const sanitizedValue = value.replace(/[^0-9]/g, '');
    if (sanitizedValue.length > this.maxLength) {
      input.value = sanitizedValue.slice(0, this.maxLength);
    } else {
      input.value = sanitizedValue;
    }
    if (input.value !== value) {
      event.stopPropagation();
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  }

}
