import { Component, ElementRef, inject, TemplateRef, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { MatSelectChange } from '@angular/material/select';
import { ToasterService } from '../../shared/services/toaster.service';
import { firstValueFrom, Subject, takeUntil } from 'rxjs';
import { AuthService } from '../../shared/services/auth.service';
import { ConversationService } from '../../shared/services/conversation.service';
import { DoctorService } from '../../shared/services/doctor.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { TranslationService } from '../../shared/services/translation.service';
import { mustMatch } from '../../shared/Validators/Validators';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { PatientService } from '../../shared/services/patient.service';
import { Role } from '../../shared/enum/role';

@Component({
    selector: 'app-dr-settings',
    imports: [SharedModule, InitialsPipe],
    templateUrl: './dr.settings.component.html',
    styleUrl: './dr.settings.component.scss'
})
export class DrSettingsComponent {


    private $destroy = new Subject<void>();
    activeIndex!: number;
    isPasswordVisible: boolean = false;
    isNPasswordVisible: boolean = false;
    isCPasswordVisible: boolean = false;
    modalRef!: MatDialogRef<any>;
    specializations: any = [];
    isPatientDataRetentionLoading: boolean = false;
    patientDataRetentionForm!: FormGroup;

    // Add these properties after patientDataRetentionForm
isDoctorRetentionLoading: boolean = false;
doctorRetentionForm!: FormGroup;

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
            description: 'Information about you and your preferences.'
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




    selectedTemplate: string = "SOAP";
    selectedPrimaryLanguage: string = "en";
    selectedSecondaryLanguage: string = "en";
    selectedOutputLanguage: string = "en";

    languageList!: any[];

    profileForm!: FormGroup;
    changePasswordForm!: FormGroup;
    langugageForm!: FormGroup;
    modalForm!: FormGroup;
    organisationForm!: FormGroup;
    appSetting!: FormGroup;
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
    maintainanceMode: any[] = [
        { name: 'True', value: '1' },
        { name: 'False', value: '0' },
    ];


    roles = Role;
    orgProfile!: File | null;
    profileImageUrl!: string | null;


    @ViewChild('changeConfirmationModal', { static: true }) changeConfirmationModal!: TemplateRef<any>;
    @ViewChild('confirmationPassword') confirmationPassword!: ElementRef<HTMLInputElement>;

    modalService = inject(MatDialog);
    authService = inject(AuthService);
    translationService = inject(TranslationService);
    encryptionService = inject(EncryptionService);
    conversationService = inject(ConversationService);
    toasterService = inject(ToasterService);
    doctorService = inject(DoctorService);
    patientService = inject(PatientService);
    filteredOptimiseModal: any[] = [];
    countryName: string = '';
    organisationName: string = '';
    ngOnInit() {
        this.activeIndex = 0;
        this.initForm();
        if(this.authService.loginRole === Role.ROLE_D || this.authService.loginRole === Role.ROLE_N){
            this.profileForm.get('organisationName')?.disable();
            this.profileForm.get('country')?.disable();
            this.profileForm.get('email')?.disable();
        }
        if (this.authService.loginRole === 'Admin') {
            this.fetchAIModal();
            this.fetchSavedModal();
            this.fetchAdminSetting();
            this.fetchPatientDataRetentionSettings();
            this.settingOptions = [{
                label: "AI Modal's Details",
                description: "Configure AI modal's according to your preference"
            }, {
                label: 'App Settings',
                description: 'Configure app settings',
            },
            {
                label: 'Web Settings',
                description: 'Patient Retention Data'
            },
        ]
        } else {
            this.fetchSpecialization();
            this.fetchSettingDetails();
            this.getSupportedLanguages();
            this.fetchDoctorRetentionSettings();
        }
    }


    fetchSavedModal() {
        this.doctorService.fetchSavedModal().subscribe({
            next: (response: any) => {
                if (response && response?.status === 200) {
                    this.toasterService.showToaster({
                        title: 'Success',
                        message: response?.message
                    }, 'success-light')
                    const audioModalValue = response?.data?.filter((modal: any) => modal.model_category === 1)[0]?.name;
                    const chatCompletionValue = response?.data?.filter((modal: any) => modal.model_category === 2)[0]?.name;
                    const optimiseSummaryModal = response?.data?.filter((modal: any) => modal.model_category === 3)[0]?.name;
                    this.modalForm.get('audioModal')?.setValue(audioModalValue);
                    this.modalForm.get('chatCompletionModal')?.setValue(chatCompletionValue);
                    this.modalForm.get('optimizeAiModal')?.setValue(optimiseSummaryModal);
                }
            },
            error: (error: HttpErrorResponse) => {
                this.toasterService.showToaster({
                    title: 'Error',
                    message: error?.error?.message || error.error
                }, 'error-light')
            }
        })
    }

    fetchAIModal() {
        this.doctorService.fetchAIModal().subscribe({
            next: (response: any) => {
                if (response && response?.status === 200) {
                    this.toasterService.showToaster({
                        title: 'Success',
                        message: response?.message
                    }, 'success-light')
                    this.audioAIModal = response?.data?.filter((data: any) => data?.model_category_id === 1);
                    this.chatCompletionAIModal = response?.data?.filter((data: any) => data?.model_category_id === 2);
                    this.filteredOptimiseModal = response?.data?.filter((item: { model_category_id: any; }) => item.model_category_id === 3);
                }
            },
            error: (error: HttpErrorResponse) => {
                this.toasterService.showToaster({
                    title: 'Error',
                    message: error?.error?.message || error.error
                }, 'error-light')
            }
        });
    }

    fetchTemplateList() {
        const payload = { ...this.pagination, type: 1 }
        this.patientService.getPromptData(payload).subscribe({
            next: (response: any) => {
                if (response && response?.status === 200) {
                    this.toasterService.showToaster({
                        title: 'Success',
                        message: response?.message
                    }, 'success-light')
                    this.templates = response?.data.map((templates: any) => templates?.key);
                }
            },
            error: (error: HttpErrorResponse) => {
                this.toasterService.showToaster({
                    title: 'Error',
                    message: error?.error?.message || error.error
                }, 'error-light')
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
            this.toasterService.showToaster({
                title: 'Error',
                message: error?.error?.message || error.error
            }, 'error-light')
        }


    }


    updateAIModal() {
        const audioModalData = this.audioAIModal.filter((modal: any) => modal.name === this.modalForm.value.audioModal);
        const chatCompletionModalData = this.chatCompletionAIModal.filter((modal: any) => modal.name === this.modalForm.value.chatCompletionModal);
        const payload = [...audioModalData, ...chatCompletionModalData];
        this.doctorService.storeModal(payload).subscribe({
            next: (response: any) => {
                if (response && response?.status === 200) {
                    this.toasterService.showToaster({
                        title: 'Success',
                        message: response?.message
                    }, 'success-light')
                }
            },
            error: (error: HttpErrorResponse) => {
                this.toasterService.showToaster({
                    title: 'Error',
                    message: error?.error?.message || error.error
                }, 'error-light')
            }
        })
    }


    fetchSettingDetails() {
        firstValueFrom(this.conversationService.fetchSettingDetails()).then((data: any) => {
            if (data && data?.data) {
                this.authService.userData$.update((prevValue) => prevValue = { ...data?.data });
                const encryptedUserData = this.encryptionService.encrypt(data?.data);
                localStorage.setItem('userData', encryptedUserData);
                this.settingDetails.userDetails.name = data?.data?.full_name;
                this.settingDetails.userDetails.email = data?.data?.email;
                this.countryName = data?.data?.country;
                this.organisationName = data?.data?.organization?.name ? data?.data?.organization?.name : 'Individual';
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
            this.toasterService.showToaster({
                title: 'Error',
                message: error?.error?.message || error.error
            }, 'error-light')
        });
    }


    enableActive(index: number) {
        this.activeIndex = index;
        if (this.activeIndex === 1) {
            this.isDefaultChecked = false;
            this.fetchTemplateList();
        }
        // Fetch patient data retention settings when Web Settings tab is clicked
        if (this.activeIndex === 2 && this.authService.loginRole === 'Admin') {
            this.fetchPatientDataRetentionSettings();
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
            this.toasterService.showToaster({
                title: 'Error',
                message: error?.error?.message || error.error
            }, 'error-light')
        });
    }


    getSupportedLanguages() {
        firstValueFrom(this.translationService.getSupportedLangugae()).then((data: any) => {
            if (data && data?.data) {
                this.languageList = data.data;
            }
        }).catch((error: HttpErrorResponse) => {
            this.toasterService.showToaster({
                title: 'Error',
                message: error?.error?.message || error.error
            }, 'error-light')
        });
    }


    initForm() {
        this.profileForm = new FormGroup({
            name: new FormControl('', [Validators.required]),
            role: new FormControl('', [Validators.required]),
            specialization: new FormControl('', [Validators.required]),
            email: new FormControl('', [Validators.required]),
            organisationName: new FormControl(''),
            country: new FormControl(''),
        });
        this.organisationForm = new FormGroup({
            name: new FormControl('', [Validators.required]),
            email: new FormControl('', [Validators.required]),
            address: new FormControl('', [Validators.required]),
            number: new FormControl('')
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
            chatCompletionModal: new FormControl('', [Validators.required]),
        });
        this.appSetting = new FormGroup({
            maintainance_mode: new FormControl('', [Validators.required]),
            maintainance_mode_text: new FormControl('', [Validators.required]),
            force_update_android: new FormControl('0'),
            force_update_ios: new FormControl('0'),
            android_version: new FormControl('', [Validators.required]),
            ios_version: new FormControl('', [Validators.required]),
            description: new FormControl('', [Validators.required]),
        });

        // Patient Data Retention Form
        this.patientDataRetentionForm = new FormGroup({
            patient_data_retention_enabled: new FormControl(false),
            patient_data_retention_days: new FormControl(1, [Validators.required, Validators.min(1), Validators.max(3650)]),
            cleanup_type: new FormControl('both', [Validators.required])
        });

        // Add this to initForm() method after patientDataRetentionForm
// Doctor Retention Form (separate from admin)
 // Doctor Retention Form (separate from admin)
 // Update your doctorRetentionForm in initForm() method
this.doctorRetentionForm = new FormGroup({
    transcription_retention_enabled: new FormControl(false),
    transcription_retention_days: new FormControl(30, [Validators.required, Validators.min(1), Validators.max(3650)]), // Default to 30 days
    transcription_cleanup_type: new FormControl('both', [Validators.required])
});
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
        if (confirmatonPassword && this.profileForm.valid && this.authService.loginRole === Role.ROLE_D) {
            const payload = { ...this.profileForm.value, current_password: confirmatonPassword, specialization: this.profileForm.value.specialization.join(",") };
            this.updateDetails(payload);
        } else if (confirmatonPassword && this.organisationForm.valid && this.authService.loginRole === Role.ROLE_O) {
            const formData = new FormData();
            formData.append('name', this.organisationForm.value.name)
            formData.append('address', this.organisationForm.value.address)
            formData.append('profile_file', this.orgProfile!);
            formData.append('email', this.organisationForm.value.email);
            formData.append('current_password', confirmatonPassword)
            this.updateDetails(formData);
        }
    }


    updateDetails(payload: any) {
        firstValueFrom(this.conversationService.updateDetails(payload)).then((data: any) => {
            if (data && data?.status === 200) {
                this.fetchSettingDetails();
                // this.toasterService.success(data?.message);
                this.toasterService.showToaster({
                    title: 'Success',
                    message: data?.message
                }, 'success-light');
                this.modalRef.close();

            }
        }).catch((error: HttpErrorResponse) => {
            if (error) {
                this.modalRef.close();
                // this.toasterService.error(error?.error?.message || error.error);
                this.toasterService.showToaster({
                    title: 'Error',
                    message: error?.error?.message || error.error
                }, 'error-light');
            }
        })
    }

    updatePassword() {
        if (this.changePasswordForm.valid) {
            const payload = {
                current_password: this.changePasswordForm.value.current_password,
                password: this.changePasswordForm.value.new_password,
                password_confirmation: this.changePasswordForm.value.confirm_password
            }
            firstValueFrom(this.conversationService.updatePasswordDetails(payload))
                .then((data: any) => {
                    if (data?.status === 200) {

                        this.toasterService.showToaster(
                            {
                                title: 'Success',
                                message: data?.message || 'Password updated successfully.'
                            },
                            'success-light'
                        );
                        // this.modalRef.close();
                    } else {

                        this.toasterService.showToaster(
                            {
                                title: 'Error',
                                message: data?.message || 'An unexpected error occurred.'
                            },
                            'error-light'
                        );
                    }
                })
                .catch((error: HttpErrorResponse) => {

                    this.toasterService.showToaster(
                        {
                            title: 'Error',
                            message: error?.error?.message || error.error || 'Failed to update password. Please try again.'
                        },
                        'error-light'
                    );
                });
        } else {
            this.toasterService.showToaster(
                {
                    title: 'Error',
                    message: 'Please fill out all required fields correctly.'
                },
                'error-light'
            );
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
                        this.toasterService.showToaster({
                            title: 'Success',
                            message: data?.message
                        }, 'success-light')
                        this.modalRef.close();

                    }
                }).catch((error: HttpErrorResponse) => {
                    if (error) {
                        this.toasterService.showToaster({
                            title: 'Error',
                            message: error?.error?.message || error.error
                        }, 'error-light')
                        throw error;
                    }
                }).finally(() => this.fetchSettingDetails());
            } catch (error: any) {
                this.toasterService.showToaster({
                    title: 'Error',
                    message: error?.error?.message || error.error
                }, 'error-light')
            }

        }
    }

    fetchAdminSetting() {
        this.conversationService.appSettingFetch().pipe(takeUntil(this.$destroy)).subscribe((res: any) => {
            if (res && res.status === 200) {
                this.toasterService.showToaster({ title: 'Success', message: res?.message }, 'success-light',);
                this.appSetting.patchValue({
                    maintainance_mode: res?.data.maintainance_mode,
                    maintainance_mode_text: res?.data.maintainance_mode_text,
                    force_update_android: res?.data.force_update_android === '1',
                    force_update_ios: res?.data.force_update_ios === '1',
                    android_version: res?.data.android_version,
                    ios_version: res?.data.ios_version,
                    description: res?.data.description,
                });
            } else {
                this.toasterService.showToaster({ title: 'Error', message: "Failed to Fetching App Setting details!" }, 'error-light');
            }
        });
    }

    appSettingUpdate() {
        const payload = {
            ...this.appSetting.value,
            normal_update_android: "0",
            normal_update_ios: "0",
            force_update_android: this.appSetting.value.force_update_android ? '1' : '0',
            force_update_ios: this.appSetting.value.force_update_ios ? '1' : '0',
            maintainance_mode: this.appSetting.value.maintainance_mode,
        };
        this.conversationService.appSettingUpdate(payload).pipe(takeUntil(this.$destroy)).subscribe({
            next: (res) => {
                if (res) {
                    this.fetchAdminSetting();
                    this.toasterService.showToaster({ title: 'Success!', message: 'App settings updated successfully' }, 'success-light');
                }
            },
            error: (error: HttpErrorResponse) => {
                this.toasterService.showToaster({ title: 'Error', message: error?.error?.message || error.error }, 'error-light',);
            },
        });
    }

    uploadProfile(event: any) {
        const file = event.target.files[0];
        if (file) {
            const validTypes = ['image/jpeg', 'image/png'];
            if (!validTypes.includes(file.type)) {
                this.toasterService.showToaster({
                    title: 'Error',
                    message: 'Invalid file type. Only JPG and PNG are allowed.',
                }, 'error-light')
                this.profileImageUrl = null;
                return;
            }
            this.orgProfile = file;
            // Use FileReader to create a local preview URL
            const reader = new FileReader();
            reader.onload = (e: any) => {
                this.profileImageUrl = e.target.result;  
            };
            reader.readAsDataURL(file);
        }
    }


    /**
     * ADMIN RETENTION SETTINGS METHODS
     * Complex meta_data structure with nested JSON
     */
    
    // 1. Fetch Admin Settings (Complex meta_data structure)
// Fetch Admin Settings
fetchPatientDataRetentionSettings() {
    this.isPatientDataRetentionLoading = true;
    this.doctorService.getTranscriptionSettings().subscribe({
        next: (response: any) => {
            if (response?.data) {
                const metaData = JSON.parse(response.data.meta_data);
                this.patientDataRetentionForm.patchValue({
                    patient_data_retention_enabled: response.data.value === 'true',
                    patient_data_retention_days: (metaData?.retention_period?.default || 30).toString(),
                    cleanup_type: metaData?.cleanup_type?.default || 'both'
                });
            }
            this.isPatientDataRetentionLoading = false;
        },
        error: () => this.isPatientDataRetentionLoading = false
    });
}

// 2. Update Admin Settings (Complex payload with meta_data)
// updatePatientDataRetentionSettings() {
//     if (this.patientDataRetentionForm.valid) {
//         this.isPatientDataRetentionLoading = true;
        
//         const formValue = this.patientDataRetentionForm.value;
//         const payload = {
//             key: "transcription_retention_setting",
//             value: formValue.patient_data_retention_enabled ? "true" : "false",
//             meta_data: {
//                 description: "Transcription retention management settings",
//                 type: "object",
//                 retention_period: {
//                     description: "Number of days to retain transcription data",
//                     type: "integer",
//                     unit: "days",
//                     min_value: 1,
//                     max_value: 3650,
//                     default: parseInt(formValue.patient_data_retention_days) || 30,
//                     options: {
//                         "1": "1 Day", "7": "1 Week", "30": "1 Month", "90": "3 Months",
//                         "180": "6 Months", "365": "1 Year", "730": "2 Years", 
//                         "1095": "3 Years", "1825": "5 Years", "3650": "10 Years"
//                     }
//                 },
//                 cleanup_type: {
//                     description: "Type of cleanup to perform on old transcription data",
//                     type: "select",
//                     default: formValue.cleanup_type || "both",
//                     options: {
//                         "audio_only": "Audio Only - Delete only audio files, keep transcriptions",
//                         "transcript_only": "Transcript Only - Delete only transcription data, keep audio files",
//                         "both": "Both - Delete both audio files and transcription data"
//                     }
//                 }
//             }
//         };
        
//         this.doctorService.retrieveTranscriptionSettings(payload).subscribe({
//             next: () => {
//                 this.isPatientDataRetentionLoading = false;
//                 this.toasterService.showToaster({
//                     title: 'Success',
//                     message: 'Settings updated successfully'
//                 }, 'success-light');
//             },
//             error: () => {
//                 this.isPatientDataRetentionLoading = false;
//                 this.toasterService.showToaster({
//                     title: 'Error',
//                     message: 'Failed to update settings'
//                 }, 'error-light');
//             }
//         });
//     }
// }
 // Update Admin Settings  
updatePatientDataRetentionSettings() {
    if (!this.patientDataRetentionForm.valid) return;
    
    this.isPatientDataRetentionLoading = true;
    const formValue = this.patientDataRetentionForm.value;
    
    const payload = {
        key: "transcription_retention_setting",
        value: formValue.patient_data_retention_enabled ? "true" : "false",
        meta_data: {
            description: "Transcription retention management settings",
            type: "object",
            retention_period: {
                description: "Number of days to retain transcription data",
                type: "integer", unit: "days", min_value: 1, max_value: 3650,
                default: parseInt(formValue.patient_data_retention_days) || 30,
                options: { "1": "1 Day", "7": "1 Week", "30": "1 Month", "90": "3 Months", "180": "6 Months", "365": "1 Year", "730": "2 Years", "1095": "3 Years", "1825": "5 Years", "3650": "10 Years" }
            },
            cleanup_type: {
                description: "Type of cleanup to perform on old transcription data",
                type: "select", default: formValue.cleanup_type || "both",
                options: { "audio_only": "Audio Only", "transcript_only": "Transcript Only", "both": "Both" }
            }
        }
    };
    
    this.doctorService.retrieveTranscriptionSettings(payload).subscribe({
        next: () => {
            this.isPatientDataRetentionLoading = false;
            this.toasterService.showToaster({ title: 'Success', message: 'Settings updated successfully' }, 'success-light');
        },
        error: () => {
            this.isPatientDataRetentionLoading = false;
            this.toasterService.showToaster({ title: 'Error', message: 'Failed to update settings' }, 'error-light');
        }
    });
}
    /**
     * DOCTOR & ORGANIZATION RETENTION SETTINGS METHODS
     * Simple payload structure for doctors and organizations
     * Uses same form and API endpoints for both user types
     */
    
    // 3. Fetch Doctor & Organization Settings (Simple structure)
// fetchDoctorRetentionSettings() {
//     this.isDoctorRetentionLoading = true;
//     this.doctorService.getDoctorRetentionSettings().subscribe({
//         next: (response: any) => {
//             if (response && response.data) {
//                 const isEnabled = response.data.transcription_retention_enabled === 1 || response.data.transcription_retention_enabled === true;
//                 this.doctorRetentionForm.patchValue({
//                     transcription_retention_enabled: isEnabled,
//                     transcription_retention_days: String(response.data.transcription_retention_days || 30),
//                     transcription_cleanup_type: response.data.transcription_cleanup_type || 'both'
//                 });
//             }
//             this.isDoctorRetentionLoading = false;
//         },
//         error: (error) => {
//             this.isDoctorRetentionLoading = false;
//             this.toasterService.showToaster({
//                 title: 'Error',
//                 message: 'Failed to fetch doctor retention settings'
//             }, 'error-light');
//         }
//     });
// }
// Fetch Doctor & Organization Settings
fetchDoctorRetentionSettings() {
    this.isDoctorRetentionLoading = true;
    this.doctorService.getDoctorRetentionSettings().subscribe({
        next: (response: any) => {
            if (response?.data) {
                const isEnabled = response.data.transcription_retention_enabled === 1;
                this.doctorRetentionForm.patchValue({
                    transcription_retention_enabled: isEnabled,
                    transcription_retention_days: String(response.data.transcription_retention_days || 30),
                    transcription_cleanup_type: response.data.transcription_cleanup_type || 'both'
                });
            }
            this.isDoctorRetentionLoading = false;
        },
        error: () => {
            this.isDoctorRetentionLoading = false;
            this.toasterService.showToaster({ title: 'Error', message: 'Failed to fetch settings' }, 'error-light');
        }
    });
}
// 4. Update Doctor & Organization Settings (Simple payload)
// updateDoctorRetentionSettings() {
//     if (this.doctorRetentionForm.valid) {
//         this.isDoctorRetentionLoading = true;
        
//         const formValue = this.doctorRetentionForm.value;
//         const payload = {
//             transcription_retention_enabled: formValue.transcription_retention_enabled ? 1 : 0,
//             transcription_retention_days: parseInt(formValue.transcription_retention_days) || 30,
//             transcription_cleanup_type: formValue.transcription_cleanup_type || 'both'
//         };
        
//         this.doctorService.updateDoctorRetentionSettings(payload).subscribe({
//             next: (response) => {
//                 this.isDoctorRetentionLoading = false;
//                 this.toasterService.showToaster({
//                     title: 'Success',
//                     message: 'Doctor retention settings updated successfully'
//                 }, 'success-light');
//             },
//             error: (error) => {
//                 this.isDoctorRetentionLoading = false;
//                 this.toasterService.showToaster({
//                     title: 'Error',
//                     message: error?.error?.message || 'Failed to update doctor retention settings'
//                 }, 'error-light');
//             }
//         });
//     } else {
//         this.doctorRetentionForm.markAllAsTouched();
//         this.toasterService.showToaster({
//             title: 'Error',
//             message: 'Please fill out all required fields correctly.'
//         }, 'error-light');
//     }
// }
// Update Doctor & Organization Settings
updateDoctorRetentionSettings() {
    if (!this.doctorRetentionForm.valid) {
        this.doctorRetentionForm.markAllAsTouched();
        this.toasterService.showToaster({ title: 'Error', message: 'Please fill required fields' }, 'error-light');
        return;
    }
    
    this.isDoctorRetentionLoading = true;
    const formValue = this.doctorRetentionForm.value;
    
    const payload = {
        transcription_retention_enabled: formValue.transcription_retention_enabled ? 1 : 0,
        transcription_retention_days: parseInt(formValue.transcription_retention_days) || 30,
        transcription_cleanup_type: formValue.transcription_cleanup_type || 'both'
    };
    
    this.doctorService.updateDoctorRetentionSettings(payload).subscribe({
        next: () => {
            this.isDoctorRetentionLoading = false;
            this.toasterService.showToaster({ title: 'Success', message: 'Settings updated successfully' }, 'success-light');
        },
        error: (error) => {
            this.isDoctorRetentionLoading = false;
            this.toasterService.showToaster({ title: 'Error', message: error?.error?.message || 'Update failed' }, 'error-light');
        }
    });
}
}