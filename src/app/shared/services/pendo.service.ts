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
          id: user.organization_id || 'Individual User' ,     // Required: id of the account associated with the user
          name: user.created_by || 'Individual User' , // Optional: name of the account
        }
      });
    }
  }

  clearSession(){
    pendo.clearSession();
  }
}
