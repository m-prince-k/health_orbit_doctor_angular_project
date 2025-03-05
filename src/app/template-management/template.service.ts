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
  private edit_Template='templates/edit';


  createTemplate(payload: GENERATETEMPLATE) {
    return this.http.post(`${environment.url}${this.createTemplateURL}`, payload);

  }
   editTemplate(payload:GENERATETEMPLATE){ {
    return this.http.put(`${environment.url}${this.edit_Template}`,payload)
  }
}
}