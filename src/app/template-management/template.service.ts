import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { GENERATETEMPLATE } from './template.modal';

@Injectable({
  providedIn: 'root'
})
export class TemplateService {

  constructor() { }

  private createTemplateURL = 'templates/create';
  http = inject(HttpClient);


  createTemplate(payload: GENERATETEMPLATE) {
    return this.http.post(`${environment.url}${this.createTemplateURL}`, payload);

  }
}
