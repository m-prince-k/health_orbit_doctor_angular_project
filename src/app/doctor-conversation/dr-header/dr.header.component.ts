import { Component, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { EncryptionService } from '../../shared/services/encryption-service';
import { MatSelectChange } from '@angular/material/select';
import { TranslationService } from '../../shared/services/translation.service';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';

@Component({
    selector: 'app-dr-header',
    standalone: true,
    imports: [SharedModule, InitialsPipe],
    templateUrl: './dr.header.component.html',
    styleUrl: './dr.header.component.scss',
})
export class DrHeaderComponent implements OnInit {
    constructor(
        private encryptionService: EncryptionService,
        private translationService: TranslationService
    ) { }
    userData: any = '';
    languageModel: boolean = false;
    isgettingLeng: boolean = false;
    languageLiast: any[] = [];
    selectedLanguage: string = 'en';
    languageFor: any[] = [
        { checked: false, name: "Original transcript" },
        { checked: false, name: "Optimised transcript" },
        { checked: false, name: "Summary" },
    ];

    ngOnInit(): void {
        this.userData = this.encryptionService.getDecryptedData('userData');
    }

    getSelectedLang(event: MatSelectChange) {

    }

    updateData(completed: boolean, index?: number) {

    }

    ShowLanguageSideBar() {
        this.languageModel = !this.languageModel;
        if ((this.languageModel)&&(this.languageLiast?.length<=0)) {
            this.isgettingLeng = true;
            this.translationService.getSupportedLangugae().subscribe({
                next: (response: any) => {
                    if (response) {
                        this.languageLiast = response?.data;
                        this.isgettingLeng = false;
                    }
                }
            });
        }
    }

}
