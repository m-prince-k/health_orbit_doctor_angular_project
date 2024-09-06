import { Directive, ElementRef, EventEmitter, HostListener, Output } from '@angular/core';

@Directive({
  selector: '[appOutsideClick]',
  standalone: true,
})
export class OutsideClickDirective {
  @Output() outsideClick = new EventEmitter<void>();

  constructor(private elementRef: ElementRef) {}

  @HostListener('document:click', ['$event.target'])
  public onClick(targetElement: HTMLElement): void {
    console.log()
    const clickedInside = targetElement.closest('.language-model');
    if ((!clickedInside && document.querySelector('.language-model')!.classList.contains('active') && !targetElement.closest('.translate'))) {
      this.outsideClick.emit();
    }
  }
}
  