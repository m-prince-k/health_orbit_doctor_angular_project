import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { EncryptionService } from '../../shared/services/encryption-service';

@Component({
    selector: 'app-dr-header',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './dr.header.component.html',
    styleUrl: './dr.header.component.scss',
})
export class DrHeaderComponent implements OnInit{

    constructor(private encryptionService:EncryptionService){}
    userData:any = '';

    ngOnInit(): void {
        this.userData = this.encryptionService.getDecryptedData('userData');
    }




}
