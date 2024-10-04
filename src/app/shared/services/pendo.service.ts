import { Injectable } from '@angular/core';

declare var pendo: any;

@Injectable({
  providedIn: 'root'
})
export class PendoService {

  constructor() { }


  checkPendo(){
    return typeof pendo !== undefined || typeof pendo !== null;
  }
  initializePendo() {
    if (this.checkPendo()) {
      pendo.initialize();
      console.log('Pendo is initialize successfully ', pendo);
      
    }
  }


  sendMetaData(user:any){
    if(this.checkPendo() && user){
      pendo.updateOptions({
        visitor: {
          id: user.id,        // Required: id of the logged-in user
          email: user.email,  // Optional: email of the logged-in user
          full_name: user.full_name,
          role: user.role, // Optional: name of the logged-in user
          
        },
        account: {
          id: user.organization_id,     // Required: id of the account associated with the user
          name: user.organization_name || 'Individual' , // Optional: name of the account
        }
      });
      console.log("pendo is sending meta data to agent")
    }
  }

  clearSession(){
    pendo.clearSession();
  }
}
