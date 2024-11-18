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
import { PatientService } from '../../shared/services/patient.service';
// import { ToasterServiceService } from '../../shared/services/toaster-service.service';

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

        // {
        //     label: 'Clinical Notes',
        //     description: 'Info about you and your preferences.'
        // },
        // {
        //     label: 'Pricing & Plans',
        //     description: 'Upgrade to get more out of HO subscription '
        // }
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




    selectedTemplate: string = "SOAP";
    selectedPrimaryLanguage: string = "en";
    selectedSecondaryLanguage: string = "en";
    selectedOutputLanguage: string = "en";

    languageList!: any[];

    profileForm!: FormGroup;
    changePasswordForm!: FormGroup;
    langugageForm!: FormGroup;
    modalForm!: FormGroup;
    selectedSpecialization: string[] = [];
    pagination: any = { search_key: '', search_column: '', page: 1, per_page: 999, };
    templates = [
        "SOAP", "CHAP"
    ];

    isDefaultChecked: boolean = false;

    avialableAIModals = [
        {
            name: "Healthorbit AI",
            id: "Healthorbit AI"
        },
        {
            name: "Lama AI",
            id: "Lama AI",
        },
        {
            name: "SONET AI",
            id: "sonet ai"
        }
    ];


    audioAIModal: any[] = [];
    chatCompletionAIModal: any[] = [];



    @ViewChild('changeConfirmationModal', { static: true }) changeConfirmationModal!: TemplateRef<any>;
    @ViewChild('confirmationPassword') confirmationPassword!: ElementRef<HTMLInputElement>;

    modalService = inject(MatDialog);
    authService = inject(AuthService);
    translationService = inject(TranslationService);
    encryptionService = inject(EncryptionService);
    conversationService = inject(ConversationService);
    toasterService = inject(ToastrService);
    doctorService = inject(DoctorService);
    patientService = inject(PatientService);
    ngOnInit() {
        this.activeIndex = 0;
        this.initForm();
        if (this.authService.loginRole === 'Admin') {
            this.fetchAIModal();
            this.fetchSavedModal();
            this.settingOptions = [{
                label: "AI Modal's Details",
                description: "Configure AI modal's according to your preference"
            }]
        } else {
            this.fetchSpecialization();
            this.fetchSettingDetails();
            this.getSupportedLanguages();
        }
    }


    fetchSavedModal(){
        this.doctorService.fetchSavedModal().subscribe({
            next:(response:any)=>{
                if(response && response?.status ===200){
                    // this.toasterService.showToaster({
                    //     title: 'Success',
                    //     message: response?.message
                    // }, 'success-light');
                    const audioModalValue = response?.data?.filter((modal:any)=>modal.model_category === 1)[0].name;
                    const chatCompletionValue = response?.data?.filter((modal:any)=>modal.model_category === 2)[0].name;
                    console.log(audioModalValue, chatCompletionValue);
                    this.modalForm.get('audioModal')?.setValue(audioModalValue);
                    this.modalForm.get('chatCompletionModal')?.setValue(chatCompletionValue);
                }
            },
            error: (error: HttpErrorResponse) => {
                // this.toasterService.showToaster({
                //     title: 'Error',
                //     message: error?.error?.message
                // }, 'error-light');
            }
        })
    }

    fetchAIModal() {
        this.doctorService.fetchAIModal().subscribe({
            next: (response: any) => {
                if (response && response?.status === 200) {
                    // this.toasterService.showToaster({
                    //     title: 'Success',
                    //     message: response?.message
                    // }, 'success-light');
                    this.audioAIModal = response?.data?.filter((data: any) => data?.model_category_id === 1);
                    this.chatCompletionAIModal = response?.data?.filter((data: any) => data?.model_category_id === 2);
                    console.log(this.audioAIModal, this.chatCompletionAIModal)
                }
            },
            error: (error: HttpErrorResponse) => {
                // this.toasterService.showToaster({
                //     title: 'Error',
                //     message: error?.error?.message
                // }, 'error-light');
            }
        });
    }

    fetchTemplateList() {
        const payload = { ...this.pagination, type: 1 }
        this.patientService.getPromptData(payload).subscribe({
            next: (response: any) => {
                if (response && response?.status === 200) {
                    this.templates = response?.data.map((templates: any) => templates?.key);
                }
            },
            error: (error: HttpErrorResponse) => {
                // this.toasterService.showToaster({
                //     title: 'Error',
                //     message: error?.error?.message
                // }, 'error-light');
            }
        })
    }


    onUndoClick(event: MouseEvent): void {
        event.stopPropagation();

        const payload = {
            default_template: "SOAP",
            primary_language: "en",
            secondary_language: "en",
            output_language: "en",
        }

        try {
            firstValueFrom(this.conversationService.updateLanguageSetting(payload)).then((data: any) => {
                if (data && data?.status === 200) {
                    // this.toasterService.success(data?.message);
                    // this.toasterService.showToaster({
                    //     title: 'Success',
                    //     message: data?.message
                    // }, 'success-light');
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
            // this.toasterService.error(error?.error?.message);
            // this.toasterService.showToaster({
            //     title: 'Error',
            //     message: error?.error?.message
            // }, 'error-light');
        }


    }


    updateAIModal() {
        console.log(this.modalForm.value);
        const audioModalData  = this.audioAIModal.filter((modal:any)=>modal.name === this.modalForm.value.audioModal);
        const chatCompletionModalData = this.chatCompletionAIModal.filter((modal:any)=>modal.name === this.modalForm.value.chatCompletionModal);
        const payload = [...audioModalData, ...chatCompletionModalData];
        console.log(payload)
        this.doctorService.storeModal(payload).subscribe({
            next:(response:any)=>{
                if(response && response?.status === 200){
                    console.log(response);
                }
            }
        })
    }


    fetchSettingDetails() {
        firstValueFrom(this.conversationService.fetchSettingDetails()).then((data: any) => {
            if (data && data?.data) {
                this.authService.userData$.update((prevValue)=>prevValue = {...data?.data});
                const encryptedUserData = this.encryptionService.encrypt(data?.data);
                localStorage.setItem('userData', encryptedUserData);
                this.settingDetails.userDetails.name = data?.data?.full_name;
                this.settingDetails.userDetails.email = data?.data?.email;
                this.settingDetails.userDetails.role = data?.data?.role;
                this.settingDetails.userDetails.specialization = data?.data?.specialities.map((item: any) => item?.specialization_id);
                this.settingDetails.userDetails.profileSpecialization = data?.data?.specialities.map((item: any) => item?.name);
                this.profileForm.patchValue(this.settingDetails.userDetails);
                const languagesetting = (data?.data?.settings as Array<any>).reduce((obj, item) => Object.assign(obj, { [item.name]: item.value }), {});
                this.settingDetails.languageDetails.default_template = languagesetting.default_template || 'SOAP';
                const encryptedDefaultTemplate = this.encryptionService.encrypt(this.settingDetails.languageDetails.default_template);
                localStorage.setItem('defaultTemplate', encryptedDefaultTemplate);
                this.settingDetails.languageDetails.primary_language = languagesetting.primary_language || 'en';
                this.settingDetails.languageDetails.secondary_language = languagesetting.secondary_language || 'en';
                this.settingDetails.languageDetails.output_language = languagesetting.output_language || 'en';
                this.langugageForm.patchValue(this.settingDetails.languageDetails);
            }
        }).catch((error: HttpErrorResponse) => {
                // this.toasterService.showToaster({
                //     title: 'Error',
                //     message: error?.error?.message
                // }, 'error-light');
        });
    }


    enableActive(index: number) {
        this.activeIndex = index;
        if (this.activeIndex === 1) {
            this.isDefaultChecked = false;
            this.fetchTemplateList();
        }
    }


    fetchSpecialization() {
        firstValueFrom(this.doctorService.retrieveSpecialization({ search_key: "", search_column: "", page: 1, per_page: 9999 })).then((data: any) => {
            if (data && data?.data) {
                this.specializations = data.data.sort((a: any, b: any) => {
                    const nameA = a.name.toUpperCase(); // convert to uppercase to ensure case insensitivity
                    const nameB = b.name.toUpperCase(); // convert to uppercase to ensure case insensitivity

                    if (nameA < nameB) {
                        return -1;
                    }
                    if (nameA > nameB) {
                        return 1;
                    }
                    return 0;
                });;
            }
        }).catch((error: HttpErrorResponse) => {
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
            new_password: new FormControl('', [Validators.required, Validators.pattern(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)]),
            confirm_password: new FormControl('', [Validators.required]),
        }, { validators: mustMatch('new_password', 'confirm_password') });
        this.langugageForm = new FormGroup({
            default_template: new FormControl('SOAP', [Validators.required]),
            primary_language: new FormControl('en', [Validators.required]),
            secondary_language: new FormControl('en', [Validators.required]),
            output_language: new FormControl('en', [Validators.required]),
        });
        this.modalForm = new FormGroup({
            audioModal: new FormControl('', [Validators.required]),
            chatCompletionModal: new FormControl('', [Validators.required])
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
        this.isDefaultChecked = (event?.target as HTMLInputElement).checked;
    }

    updateChanges() {
        const confirmatonPassword = this.confirmationPassword.nativeElement.value;
        if (confirmatonPassword && this.profileForm.valid) {
            const payload = { ...this.profileForm.value, current_password: confirmatonPassword, specialization: this.profileForm.value.specialization.join(",") };
            firstValueFrom(this.conversationService.updateDetails(payload)).then((data: any) => {
                if (data && data?.status === 200) {
                    this.fetchSettingDetails();
                    // this.toasterService.success(data?.message);
                    // this.toasterService.showToaster({
                    //     title: 'Success',
                    //     message: data?.message
                    // }, 'success-light');
                    this.modalRef.close();

                }
            }).catch((error: HttpErrorResponse) => {
                if (error) {
                    this.modalRef.close();
                    // this.toasterService.error(error?.error?.message);
                    // this.toasterService.showToaster({
                    //     title: 'Error',
                    //     message: error?.error?.message
                    // }, 'error-light');
                }
            })
        }
    }

    updatePassword() {
        if (this.changePasswordForm.valid) {
            const payload = {
                current_password: this.changePasswordForm.value.current_password,
                password: this.changePasswordForm.value.new_password,
                password_confirmation: this.changePasswordForm.value.confirm_password
            }
            try {
                firstValueFrom(this.conversationService.updatePasswordDetails(payload)).then((data: any) => {
                    if (data && data?.status === 200) {
                        // this.toasterService.success(data?.message);
                        // this.toasterService.showToaster({
                        //     title: 'Success',
                        //     message: data?.message
                        // }, 'success-light');
                        this.modalRef.close();
                    }
                }).catch((error: HttpErrorResponse) => {
                    if (error) {
                        throw error;
                    }
                });
            } catch (error: any) {
                // this.toasterService.error(error?.error?.message)
                // this.toasterService.showToaster({
                //     title: 'Error',
                //     message: error?.error?.message
                // }, 'error-light');
            }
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
                        // this.toasterService.success(data?.message);
                        // this.toasterService.showToaster({
                        //     title: 'Success',
                        //     message: data?.message
                        // }, 'success-light');
                        this.modalRef.close();

                    }
                }).catch((error: HttpErrorResponse) => {
                    if (error) {
                        throw error;
                    }
                }).finally(() => this.fetchSettingDetails());
            } catch (error: any) {
                // this.toasterService.error(error?.error?.message);
                // this.toasterService.showToaster({
                //     title: 'Error',
                //     message: error?.error?.message
                // }, 'error-light');
            }

        }
    }


}