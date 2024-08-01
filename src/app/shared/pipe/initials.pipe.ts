import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'initials',
  standalone: true 
})
export class InitialsPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';

    const parts = value.split(' ');
    if (parts.length > 1) {
      const firstNameInitial = parts[0].charAt(0).toUpperCase();
      const lastNameInitial = parts[parts.length - 1].charAt(0).toUpperCase();
      return firstNameInitial + lastNameInitial;
    } else {
      return parts[0].charAt(0).toUpperCase();
    }
  }
}
