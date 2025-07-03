import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable, WritableSignal, signal } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {

  private TRANSLATION_HTML_API_URL = "https://translation.googleapis.com/language/translate/v2";
  private GET_SUPPORTED_LANGUAGE ="https://translation.googleapis.com/language/translate/v2/languages";
  private GET_LANGUAGE = "get-language";
  languageList$:WritableSignal<any> = signal('');
  

  private headers = {
      'X-goog-api-key': `${environment.GOOGLE_TRANSLATE_API_KEY}`,
  }
  httpClient = inject(HttpClient)
  constructor() { }


  getSupportedLangugae(){
    return this.httpClient.get(`${environment.url}${this.GET_LANGUAGE}`)
  }

  translate(payload :{target:string,q:string[]}){
    return this.httpClient.post(this.TRANSLATION_HTML_API_URL,payload,{headers:this.headers})
  }

}
