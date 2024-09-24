import { Injectable } from '@angular/core';

declare var pendo: any;

@Injectable({
  providedIn: 'root'
})
export class PendoService {

  constructor() { }
  initializePendo(user: any) {
    if (typeof pendo !== 'undefined' && user) {
      console.log('Pendo is defined', user, pendo);
      pendo.initialize({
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
    }
  }
}
