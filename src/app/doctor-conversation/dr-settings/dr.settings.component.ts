import { Component, ElementRef, inject, TemplateRef, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { MatSelectChange } from '@angular/material/select';
import { ToastrService } from 'ngx-toastr';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../shared/services/auth.service';
import { ConversationService } from '../../shared/services/conversation.service';
import { DoctorService } from '../../shared/services/doctor.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { TranslationService } from '../../shared/services/translation.service';
import { mustMatch } from '../../shared/Validators/Validators';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';

@Component({
    selector: 'app-dr-settings',
    standalone: true,
    imports: [SharedModule, InitialsPipe],
    templateUrl: './dr.settings.component.html',
    styleUrl: './dr.settings.component.scss',
})
export class DrSettingsComponent {

    activeIndex!: number;
    isPasswordVisible: boolean = false;
    isNPasswordVisible: boolean = false;
    isCPasswordVisible: boolean = false;
    modalRef!: MatDialogRef<any>;
    specializations: any = [];

    settingDetails = {
        userDetails: {
            name: null,
            email: null,
            role: null,
            specialization: [],
            profileSpecialization: []
        },
        languageDetails: {
            default_template: "SOAP",
            primary_language: "en",
            secondary_language: "en",
            output_language: "en",
        },
    }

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
    langugageForm!: FormGroup;
    selectedSpecialization: string[] = [];


    @ViewChild('changeConfirmationModal', { static: true }) changeConfirmationModal!: TemplateRef<any>;
    @ViewChild('confirmationPassword') confirmationPassword!: ElementRef<HTMLInputElement>;

    modalService = inject(MatDialog);
    authService = inject(AuthService);
    translationService = inject(TranslationService);
    encryptionService = inject(EncryptionService);
    conversationService = inject(ConversationService);
    toasterService = inject(ToastrService);
    doctorService = inject(DoctorService);
    ngOnInit() {
        this.fetchSpecialization();
        this.fetchSettingDetails();
        this.activeIndex = 0;
        this.initForm();
        this.getSupportedLanguages();
    }


    onUndoClick(event: MouseEvent): void {
        event.stopPropagation();
        console.log('Undo clicked');

        const payload = {
            default_template: "SOAP",
            primary_language: "en",
            secondary_language: "en",
            output_language: "en",
        }

        try {
            firstValueFrom(this.conversationService.updateLanguageSetting(payload)).then((data: any) => {
                if (data && data?.status === 200) {
                    console.log(data);
                    this.toasterService.success(data?.message);
                    this.modalRef.close();

                }
            }).catch((error: HttpErrorResponse) => {
                if (error) {
                    throw error;
                }
            }).finally(() => {
                this.fetchSettingDetails();
            });
        } catch (error: any) {
            this.toasterService.error(error?.error?.message);
        }


    }


    fetchSettingDetails() {
        firstValueFrom(this.conversationService.fetchSettingDetails()).then((data: any) => {
            if (data && data?.data) {
                console.log(data);
                this.settingDetails.userDetails.name = data?.data?.full_name;
                this.settingDetails.userDetails.email = data?.data?.email;
                this.settingDetails.userDetails.role = data?.data?.role;
                this.settingDetails.userDetails.specialization = data?.data?.specialities.map((item: any) => item?.specialization_id);
                this.settingDetails.userDetails.profileSpecialization = data?.data?.specialities.map((item: any) => item?.name);
                this.profileForm.patchValue(this.settingDetails.userDetails);
                const languagesetting = (data?.data?.settings as Array<any>).reduce((obj, item) => Object.assign(obj, { [item.name]: item.value }), {});
                console.log(languagesetting)
                this.settingDetails.languageDetails.default_template = languagesetting.default_template;
                this.settingDetails.languageDetails.primary_language = languagesetting.primary_language;
                this.settingDetails.languageDetails.secondary_language = languagesetting.secondary_language;
                this.settingDetails.languageDetails.output_language = languagesetting.output_language;
                this.langugageForm.patchValue(this.settingDetails.languageDetails);
            }
        }).catch((error: HttpErrorResponse) => {
            console.log(error);
        });
    }


    enableActive(index: number) {
        this.activeIndex = index;
    }


    fetchSpecialization() {
        firstValueFrom(this.doctorService.retrieveSpecialization({ search_key: "", search_column: "", page: 1, per_page: 9999 })).then((data: any) => {
            if (data && data?.data) {
                this.specializations = data.data;
            }
        }).catch((error: HttpErrorResponse) => {
            console.log(error);
        });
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
            new_password: new FormControl('', [Validators.required, Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]),
            confirm_password: new FormControl('', [Validators.required]),
        }, { validators: mustMatch('new_password', 'confirm_password') });
        this.langugageForm = new FormGroup({
            default_template: new FormControl('SOAP', [Validators.required]),
            primary_language: new FormControl('en', [Validators.required]),
            secondary_language: new FormControl('en', [Validators.required]),
            output_language: new FormControl('en', [Validators.required]),
        })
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
        if (isChecked) {
            this.updateSetting("default_template", { value: "SOAP" } as MatSelectChange);
        }
    }

    updateChanges() {
        const confirmatonPassword = this.confirmationPassword.nativeElement.value;
        if (confirmatonPassword && this.profileForm.valid) {
            console.log(this.profileForm.value.specialization);
            const payload = { ...this.profileForm.value, current_password: confirmatonPassword, specialization: this.profileForm.value.specialization.join(",") };
            console.log(payload);
            firstValueFrom(this.conversationService.updateDetails(payload)).then((data: any) => {
                if (data && data?.status === 200) {
                    console.log(data);
                    this.fetchSettingDetails();
                    this.toasterService.success(data?.message);
                    this.modalRef.close();

                }
            }).catch((error: HttpErrorResponse) => {
                console.log(error);
                if (error) {
                    this.modalRef.close();
                    this.toasterService.error(error?.error?.message);
                }
            })
        }
    }

    updatePassword() {
        if (this.changePasswordForm.valid) {
            const payload = {
                current_password: this.changePasswordForm.value.current_password,
                password: this.changePasswordForm.value.new_password,
                password_confirmation: this.changePasswordForm.value.current_password
            }

            firstValueFrom(this.conversationService.updatePasswordDetails(payload)).then((data: any) => {
                if (data && data?.status === 200) {
                    console.log(data);
                    this.toasterService.success(data?.message);
                    this.modalRef.close();

                }
            }).catch((error: HttpErrorResponse) => {
                if (error) {
                    console.log(error);
                    this.toasterService.error(error?.error?.message);
                }
            })
        }
    }

    updateSetting(payloadKey: string, event: MatSelectChange) {
        const value = event;
        if (value) {
            const payload = {
                [payloadKey]: value
            }
            try {
                firstValueFrom(this.conversationService.updateLanguageSetting(payload)).then((data: any) => {
                    if (data && data?.status === 200) {
                        console.log(data);
                        this.toasterService.success(data?.message);
                        this.modalRef.close();

                    }
                }).catch((error: HttpErrorResponse) => {
                    if (error) {
                        throw error;
                    }
                }).finally(() => this.fetchSettingDetails());
            } catch (error: any) {
                this.toasterService.error(error?.error?.message);
            }

        }
    }


}
