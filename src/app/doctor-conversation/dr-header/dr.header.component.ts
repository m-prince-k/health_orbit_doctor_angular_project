import { Component, effect, inject, OnInit } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { EncryptionService } from '../../shared/services/encryption-service';
import { MatSelectChange } from '@angular/material/select';
import { TranslationService } from '../../shared/services/translation.service';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { ConversationService } from '../../shared/services/conversation.service';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { OutsideClickDirective } from '../../shared/directives/outside-click.directive';
import { AuthService } from '../../shared/services/auth.service';
import { AskAiService } from '../../shared/components/ask-ai/ask-ai.service';

@Component({
    selector: 'app-dr-header',
    standalone: true,
    imports: [SharedModule, InitialsPipe, OutsideClickDirective],
    templateUrl: './dr.header.component.html',
    styleUrl: './dr.header.component.scss',
})
export class DrHeaderComponent implements OnInit {


    authService = inject(AuthService);
    askAIService = inject(AskAiService);
    constructor(
        private encryptionService: EncryptionService,
        private translationService: TranslationService
    ) { 

        effect(()=>{
            this.isTranslate = this.conversationService.isTranslate();
            this.selectedLanguage = this.conversationService.selectedLangugae();
        })
    }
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
    headerTitle: string = '';
    isTranslate!:boolean;
    conversationService = inject(ConversationService);
    router = inject(Router);

    private destroy$:Subject<void> = new Subject<void>();



    ngOnInit(): void {
        this.userData = this.encryptionService.getDecryptedData('userData');
        this.conversationService.selectedLangugae.set(this.selectedLanguage);
        this.getTitle();
    }

    getSelectedLang(event: MatSelectChange) {
        
        if (event.value) {
            this.conversationService.selectedLangugae.update((prevValue) => prevValue = event.value);
            this.languageModel = false;
        }
    }

    updateData(completed: boolean, index?: number) {

    }

    ShowLanguageSideBar() {
        this.languageModel = !this.languageModel;
        if ((this.languageModel) && (this.languageLiast?.length <= 0)) {
            this.isgettingLeng = true;
            this.translationService.getSupportedLangugae().pipe(takeUntil(this.destroy$)).subscribe({
                next: (response: any) => {
                    if (response) {
                        this.languageLiast = response?.data;
                        this.isgettingLeng = false;
                    }
                }
            });
        }
    }

    getTitle() {
        const urlS: string[] = this.router.url.split('/');
        const lastSegment = urlS[urlS.length - 1];
        const routeTitles: { [key: string]: string } = {
            'home': 'Home',
            'new-conversation': 'New Conversation'
        };

        this.headerTitle = routeTitles[lastSegment];
    }
    ngOnDestroy() { 
        this.destroy$.next();
        this.destroy$.complete();
    }

}
