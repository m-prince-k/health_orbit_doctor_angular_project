import { inject, Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'safeHTML',
  standalone: true
})
export class SafeHTMLPipe implements PipeTransform {

  domSanitizer = inject(DomSanitizer);
  transform(value:string): SafeHtml {
    return this.domSanitizer.bypassSecurityTrustHtml(value);
  }

}
