import { Component, inject, TemplateRef, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { NgClass } from '@angular/common';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AuthService } from '../../shared/services/auth.service';
import { TranslationService } from '../../shared/services/translation.service';
import { firstValueFrom } from 'rxjs';
import { HttpResponse } from '@angular/common/http';
import { mustMatch } from '../../shared/Validators/Validators';

@Component({
    selector: 'app-dr-settings',
    standalone: true,
    imports: [SharedModule, NgClass, InitialsPipe],
    templateUrl: './dr.settings.component.html',
    styleUrl: './dr.settings.component.scss',
})
export class DrSettingsComponent {

    activeIndex!: number;
    isPasswordVisible: boolean = false;
    isNPasswordVisible: boolean = false;
    isCPasswordVisible: boolean = false;
    modalRef!: MatDialogRef<any>;

    protected settingOptions = [
        {
            label: 'Account Details',
            description: 'Info about you and your preferences.'
        },
        {
            label: 'Clinical Notes',
            description: 'Info about you and your preferences.'
        },
        {
            label: 'Pricing & Plans',
            description: 'Upgrade to get more out of HO subscription '
        }
    ];


    protected passwordValidationRule = [
        {
            rule: "Must contain at least 8 characters",
            isValid: false,
        }
        , {
            rule: "Must contain at least 1 number",
            isValid: false,
        },
        {
            rule: "Must contain at least 1 special character",
            isValid: false,
        },
        {
            rule: "Must contain at least 1 uppercase alpha character (A-Z) and Must contain at least 1 lowercase alpha character (a-z)",
            isValid: false,
        }
    ];

    protected templates = [
        "SOAP", "CHAP"
    ];

    selectedTemplate: string = "SOAP";
    selectedPrimaryLanguage: string = "en";
    selectedSecondaryLanguage: string = "en";
    selectedOutputLanguage: string = "en";

    languageList!: any[];

    profileForm!: FormGroup;
    changePasswordForm!: FormGroup;


    @ViewChild('changeConfirmationModal', { static: true }) changeConfirmationModal!: TemplateRef<any>;

    modalService = inject(MatDialog);
    authService = inject(AuthService);
    translationService = inject(TranslationService);
    ngOnInit() {
        this.activeIndex = 0;
        this.initForm();
        console.log(this.authService.userDetails());
        this.getSupportedLanguages();
    }


    enableActive(index: number) {
        this.activeIndex = index;
    }


    getSupportedLanguages() {
        firstValueFrom(this.translationService.getSupportedLangugae()).then((data: any) => {
            if (data && data?.data) {
                this.languageList = data.data;
            }
        });
    }


    initForm() {
        this.profileForm = new FormGroup({
            name: new FormControl('', [Validators.required]),
            role: new FormControl('', [Validators.required]),
            specialization: new FormControl('', [Validators.required]),
            email: new FormControl('', [Validators.required]),
        });
        this.changePasswordForm = new FormGroup({
            current_password: new FormControl('', [Validators.required]),
            new_password: new FormControl('', [Validators.required]),
            confirm_password: new FormControl('', [Validators.required]),
        }, { validators: mustMatch('new_password', 'confirm_password') });



    }


    checkPasswordValidation(event: any) {
        let value = event.target.value;
        if (value) {
            this.passwordValidationRule.forEach((item) => {
                switch (item.rule) {
                    case "Must contain at least 8 characters":
                        item.isValid = value.length >= 8;
                        break;
                    case "Must contain at least 1 number":
                        item.isValid = value.match(/[0-9]/) !== null;
                        break;
                    case "Must contain at least 1 special character":
                        item.isValid = value.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/) !== null;
                        break;
                    case "Must contain at least 1 uppercase alpha character (A-Z) and Must contain at least 1 lowercase alpha character (a-z)":
                        item.isValid = value.match(/[a-z]/) !== null && value.match(/[A-Z]/) !== null;
                        break;
                    default:
                        item.isValid = false;
                        break;
                }
            });
        }
    }



    openConfrmationDialog() {
        this.modalRef = this.modalService.open(this.changeConfirmationModal)
    }


    setDefaultTemplate(event: Event) {
        const isChecked = (event?.target as HTMLInputElement).checked;
        isChecked ? this.selectedTemplate = "SOAP" : this.selectedTemplate = '';
    }


}
