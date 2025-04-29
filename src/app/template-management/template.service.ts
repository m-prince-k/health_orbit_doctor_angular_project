import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { GENERATETEMPLATE } from './template.modal';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TemplateService {
  private createTemplateURL = 'templates/create';
  private fetchTemplates = 'templates/access';
  private templateStatus = 'templates/visibility';
  private DELETE_TEMPLATE = 'templates/delete';
  private templatepreview = 'templates/preview';
  private templatePagination = 'templates/summary-template-access';
  private edit_Template = 'templates/edit';
  private requestTemplateURL = 'templates/create/request';
  
  http = inject(HttpClient);
  
  constructor() { }


  createTemplate(payload: GENERATETEMPLATE) {
    return this.http.post(`${environment.url}${this.createTemplateURL}`, payload);

  }
  editTemplate(payload: GENERATETEMPLATE) {
    return this.http.post(`${environment.url}${this.edit_Template}`, payload)
  }

  fetchTemplateList(page: number = 1, pageSize?: number) {
    return this.http.get(`${environment.url}${this.fetchTemplates}?page=${page}&per_page=${pageSize}`);
  }
  fetchTemplateWithoutPagination(){
    return this.http.get(`${environment.url}${this.templatePagination}`)
  }
  fetchTemplateSearched(searchKey: string = '') {
    return this.http.get(`${environment.url}${this.fetchTemplates}?search_key=${encodeURIComponent(searchKey)}`);
  }
  setTemplateStatus(payload: { template_id: any; is_active: boolean }) {
    return this.http.post(`${environment.url}${this.templateStatus}`, payload)
  }
  deleteTemplate(payload: any): Observable<any> {
    return this.http.post(`${environment.url}${this.DELETE_TEMPLATE}`, { template_id: payload });
  }
  getTemplatePreview(templateId: number): Observable<any> {
    return this.http.get(`${environment.url}${this.templatepreview}/${templateId}`);
  }

  requestTemplate(payload:FormData){
    return this.http.post(`${environment.url}${this.requestTemplateURL}`, payload);
  }

  changeTemplateStatus(templateId:number, payload:{status:string}){
    return this.http.post(`${environment.url}templates/request/status/${templateId}/update`,payload)
  }
}