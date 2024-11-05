import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { ToasterComponent } from '../components/toaster/toaster.component';
import { TOASTERCONFIG, TOASTERTYPE } from '../components/toaster/toater.modal';

@Injectable({
  providedIn: 'root'
})
export class ToasterServiceService {

  isShowToast: WritableSignal<boolean> = signal(false);
  toasterType: WritableSignal<TOASTERTYPE> = signal('');
  toasterConfig: WritableSignal<TOASTERCONFIG> = signal({
    title: '',
    message: ''
  })


  constructor() { }

  toasterCompoent!: ToasterComponent;
  showToaster(toasterConfig: TOASTERCONFIG, toasterType: TOASTERTYPE, duration?: number) {
    this.toasterConfig.update((prevValue) => prevValue = { ...toasterConfig })
    this.isShowToast.update((prevValue) => prevValue = true);
    this.toasterType.update((prevValue) => prevValue = toasterType);
    this.closeToaster(duration || 3000)
  }

  closeToaster(closeDuration: number) {
    console.log(closeDuration)
    setTimeout(() => {
      this.isShowToast.update((prevValue) => prevValue = false)
    }, closeDuration)
  }
}
