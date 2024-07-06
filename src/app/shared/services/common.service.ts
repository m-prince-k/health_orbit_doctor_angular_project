import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  isLoading:BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  loaderMessage = signal<string>('')

  // audio variables
  isRecording:boolean= false;
  audioChunks:any[] = [];
  mediaRecorder!:MediaRecorder;
  audioURL:any;

  showLoader(){
    return this.isLoading.next(true);
  }

  hideLoader(){
   return  this.isLoading.next(false);
  }


  // audio method

  

  get AudioFile(){
    return this.audioURL;
  }
}
