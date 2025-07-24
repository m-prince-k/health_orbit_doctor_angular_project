import { Component, inject } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { DrSidebarComponent } from './dr-sidebar/dr.sidebar.component';
import { DrHeaderComponent } from './dr-header/dr.header.component';
import { DrHistoryComponent } from './dr-history/dr.history.component';
import { AskAiComponent } from '../shared/components/ask-ai/ask-ai.component';
import { TranslationService } from '../shared/services/translation.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
    selector: 'app-doctor-conversation',
    imports: [SharedModule, DrHeaderComponent, DrSidebarComponent, AskAiComponent],
    templateUrl: './doctor.conversation.component.html',
    styleUrl: './doctor.conversation.component.scss'
})
export class DoctorConversationComponent {

    private destroy$ = new Subject();
    translationService = inject(TranslationService);

    ngOnInit() {
        this.getSupportedLanguage();
    }


    getSupportedLanguage() {
        this.translationService.getSupportedLangugae().pipe(takeUntil(this.destroy$)).subscribe({
            next: (response: any) => {
                if (response) {
                    this.translationService.languageList$.update((prevValue) => prevValue = response?.data);
                }
            }
        });
    }

    ngOnDestroy() {
        this.destroy$.complete();
    }

}
