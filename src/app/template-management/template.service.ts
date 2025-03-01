import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TemplateService {

  constructor() { }

  private createTemplateURL = 'templates/create';
  http = inject(HttpClient);


  createTemplate(payload: { name: string, description: string, content: string, template_type: string, organisations: number[], specialities: number[], visibility_to: number[], restricted_to?: number[] }) {
    return this.http.post(`${environment.url}${this.createTemplateURL}`, payload);

  }
}
