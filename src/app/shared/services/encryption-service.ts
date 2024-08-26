import { Injectable } from '@angular/core';
import CryptoJS from 'crypto-js';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EncryptionService {
  private secretKey: string = environment?.CRYPTO_SECRET_KEY; 

  encrypt(data: any): string {
    return CryptoJS.AES.encrypt(JSON.stringify(data), this.secretKey).toString();
  }

  decrypt(data: string): any {
    try {
      const bytes = CryptoJS.AES.decrypt(data, this.secretKey);
      const decryptedData = bytes.toString(CryptoJS.enc.Utf8);
      if (!decryptedData) {
        throw new Error('Decryption failed: Malformed UTF-8 data');
      }
      return JSON.parse(decryptedData);
    } catch (error) {
      return null;
    }
  }

  getDecryptedData(key: string): any {
    const encryptedData = localStorage.getItem(key);
    if (encryptedData) {
      return this.decrypt(encryptedData);
    }
    return null;
  }

}
