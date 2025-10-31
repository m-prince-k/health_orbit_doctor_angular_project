import { Component, effect, ElementRef, inject, TemplateRef, ViewChild } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { HttpErrorResponse } from '@angular/common/http';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { MatSelectChange } from '@angular/material/select';
import { ToasterService } from '../../shared/services/toaster.service';
import { firstValueFrom, map, Observable, startWith, Subject, takeUntil } from 'rxjs';
import { AuthService } from '../../shared/services/auth.service';
import { ConversationService } from '../../shared/services/conversation.service';
import { DoctorService } from '../../shared/services/doctor.service';
import { EncryptionService } from '../../shared/services/encryption-service';
import { TranslationService } from '../../shared/services/translation.service';
import { mustMatch } from '../../shared/Validators/Validators';
import { InitialsPipe } from '../../shared/pipe/initials.pipe';
import { PatientService } from '../../shared/services/patient.service';
import { Role } from '../../shared/enum/role';
import { CommonService } from '../../shared/services/common.service';
import { MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatSlideToggleChange } from '@angular/material/slide-toggle';
import { Router } from '@angular/router';
import { PermissionDropdownComponent } from '../../shared/components/permission-dropdown/permission-dropdown.component';
import { TranscriptionLimitResponse } from '../../shared/modal/transcription-limit.modal';

@Component({
    selector: 'app-dr-settings',
    imports: [SharedModule, InitialsPipe, PermissionDropdownComponent],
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
showDoctorRetentionSettings: boolean = false;


    settingDetails = {
        userDetails: {
            name: null,
            email: null,
            role: null,
            specialization: [],
            profileSpecialization: [],
            organisationName:null,
            country:null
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
        },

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
    filteredLanguageList!: Observable<any>;

    profileForm!: FormGroup;
    changePasswordForm!: FormGroup;
    langugageForm!: FormGroup;
    modalForm!: FormGroup;
    organisationForm!: FormGroup;
    appSetting!: FormGroup;
    codeGenPermissionForm!: FormGroup;
    codeGenSelectionForm!: FormGroup;
    transcriptionLimitForm!: FormGroup;
    defaultLanguageControl = new FormControl('');
    selectedSpecialization: string[] = [];
    doctorList!: Array<{ id: number, full_name: string }>;
    organizationList!: Array<{ id: number, full_name: string, doctors: [] }>;
    orgSelectedDoctors: any[] = [];
    patchOraginationDropdown: any;
    patchTemplatePermission: any;
    patchDoctorDropdown: any;
    showEditPermissions: boolean = false;
    pagination: any = { search_key: '', search_column: '', page: 1, per_page: 999, };
    templates = ["SOAP", "CHAP"];
    codeGenPermissions: any[] = ['Global', 'Organisation', 'Doctor'];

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
    codeGenerationModal: any[] = [];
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
    commonService = inject(CommonService);
    router = inject(Router);

    filteredOptimiseModal: any[] = [];
    countryName: string = '';
    organisationName: string = '';
    patientMetaToggleChecked = false;
    isPatientMetaToggleLoading = false;
    transcriptionLimitToggleChecked = false;


    constructor() {
        effect(() => {
            if (this.translationService.languageList$()) {
                this.languageList = this.translationService.languageList$();
                this.filteredLanguageList = this.defaultLanguageControl.valueChanges.pipe(
                    startWith(''),
                    map(value => this._filter(value || '')),
                );
            }
        })
    }
    ngOnInit() {
        this.activeIndex = 0;
        this.initForm();
        if (this.authService.loginRole === Role.ROLE_D || this.authService.loginRole === Role.ROLE_N) {
            this.profileForm.get('organisationName')?.disable();
            this.profileForm.get('country')?.disable();
            this.profileForm.get('email')?.disable();
        }
        if (this.authService.loginRole === 'Admin') {
            this.fetchAIModal();
            this.fetchSavedModal();
            this.fetchAdminSetting();
            this.fetchDoctorList();
            this.fetchOrganizationList();
            this.settingOptions = [{
                label: "AI Modal's Details",
                description: "Configure AI modal's according to your preference"
            }, {
                label: 'App Settings',
                description: 'Configure app settings',
            },
            {
                label: 'Web Settings',
                description: 'Petainet Meta Data'
            },
            {
                label: 'Code Generation',
                description: 'Configure code generation permission'
            }
        ]
        } else {
            this.fetchSpecialization();
            this.fetchSettingDetails();
            this.fetchShareReportSetting();
        }
    }

    setDefaultLanguage(event: MatAutocompleteSelectedEvent) {
        this.defaultLanguageControl.setValue(event.option.value);
    }


    filterLanguage(event: InputEvent) {
        this.languageList = this.languageList.filter((language) => language?.name.toLowerCase().includes(event.data?.toLowerCase()))
    }

    private _filter(value: any) {
        const filterValue = value.toLowerCase();
        return this.languageList!.filter(option => option?.name.toLowerCase().includes(filterValue));
    }

    updateDefaultLanguage() {
        let selectedLanguage = this.defaultLanguageControl.value;
        if (selectedLanguage) {
            let languageCode = this.languageList.filter((language) => language?.name?.toLowerCase() === selectedLanguage.toLowerCase())[0]?.code;
            const payload = {
                language: languageCode
            }
            this.conversationService.updateUserDefaultLanguage(payload).subscribe({
                next: (response: any) => {
                    if (response?.status === 200) {
                        this.conversationService.selectedLangugae.update((prevValue) => prevValue = languageCode);
                        this.toasterService.showToaster({
                            title: 'Success',
                            message: response?.message
                        }, 'success-light');
                    }
                },
                error: (error: HttpErrorResponse) => {
                    this.toasterService.showToaster({
                        title: 'Error',
                        message: error?.message || error?.error?.message || error?.error
                    }, 'error-light')
                }
            })
        }

    }

    fetchShareReportSetting() {
        this.commonService.fetchCommonSetting().subscribe({

            next: (response: any) => {
                if (response) {
                    this.organisationForm.get("share_patient_history")?.patchValue(response.share_patient_history)
                }
            }
        })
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
                    const codeGenerationModal = response?.data?.filter((modal: any) => modal.model_category === 3)[0]?.name;
                    const optimizeTranscriptModel = response?.data?.filter((modal: any) => modal.model_category === 4)[0]?.name;
                    this.modalForm.get('audioModal')?.setValue(audioModalValue);
                    this.modalForm.get('chatCompletionModel')?.setValue(chatCompletionValue);
                    this.modalForm.get('optimizeTranscriptModel')?.setValue(optimizeTranscriptModel);
                    this.modalForm.get('codeGenerationModal')?.setValue(codeGenerationModal);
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
                    this.filteredOptimiseModal = response?.data?.filter((item: { model_category_id: any; }) => item.model_category_id === 4);
                    this.codeGenerationModal = response?.data?.filter((data: any) => data?.model_category_id === 3);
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
        // const optimizeTranscriptModal = this.filteredOptimiseModal.filter((modal: any) => modal.name === this.modalForm.value.optimizeTranscriptModel);
        const codeGenerationModal = this.codeGenerationModal.filter((modal: any) => modal.name === this.modalForm.value.codeGenerationModal)
        const payload = [...audioModalData, ...chatCompletionModalData, ...codeGenerationModal];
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
                this.settingDetails.userDetails.organisationName = data?.data?.organization?.name;
                this.settingDetails.userDetails.country = data?.data?.country;
                this.profileForm.patchValue(this.settingDetails.userDetails);
                this.profileImageUrl = data?.data?.file_url;
                this.organisationForm.patchValue(this.settingDetails.userDetails);
                const languagesetting = (data?.data?.settings as Array<any>).reduce((obj, item) => Object.assign(obj, { [item.name]: item.value }), {});
                this.settingDetails.languageDetails.default_template = languagesetting.default_template || 'SOAP';
                const encryptedDefaultTemplate = this.encryptionService.encrypt(this.settingDetails.languageDetails.default_template);
                localStorage.setItem('defaultTemplate', encryptedDefaultTemplate);
                this.settingDetails.languageDetails.primary_language = languagesetting.primary_language || 'en';
                this.settingDetails.languageDetails.secondary_language = languagesetting.secondary_language || 'en';
                this.settingDetails.languageDetails.output_language = languagesetting.output_language || 'en';
                this.langugageForm.patchValue(this.settingDetails.languageDetails);
                if (this.languageList && this.languageList.length) {
                    let defaultLanguage = this.languageList.filter((language) => language?.code === data?.data?.language)[0]?.name;
                    this.defaultLanguageControl.setValue(defaultLanguage);
                }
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
        // Add this condition for Web Settings tab (index 2)
        if (this.activeIndex === 2) {
            this.getPatientMetaData();
        }

        if(this.activeIndex === 3 && this.authService.loginRole === Role.ROLE_A){
            this.loadSavedCodeGenPermissions();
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
                this.filteredLanguageList = this.defaultLanguageControl.valueChanges.pipe(
                    startWith(''),
                    map(value => this._filter(value || '')),
                );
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
            address: new FormControl(''),
            number: new FormControl(''),
            share_patient_history: new FormControl(false),
        })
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
            chatCompletionModel: new FormControl('', [Validators.required]),
            codeGenerationModal: new FormControl('', [Validators.required]),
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
        this.codeGenSelectionForm = new FormGroup({
            organization: new FormControl(null),
            doctor: new FormControl([])
        });
        this.codeGenPermissionForm = new FormGroup({
            template_type: new FormControl('Global'),
            organisations: new FormControl(),
            visibility_to: new FormControl(),
        });
        this.transcriptionLimitForm = new FormGroup({
            limit: new FormControl(null, [Validators.required]),
            user_ids: new FormControl(null),
            is_global:new FormControl(false),
            user_limits:new FormControl(),
        });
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
            formData.append('address', this.organisationForm.value.address || null)
            if(this.orgProfile){
                formData.append('profile_file', this.orgProfile!);
            }
            formData.append('email', this.organisationForm.value.email);
            formData.append('current_password', confirmatonPassword);
            formData.append('share_patient_history', this.organisationForm.value.share_patient_history);
            this.updateDetails(formData);
        }
    }


    updateDetails(payload: any) {
        firstValueFrom(this.conversationService.updateDetails(payload)).then((data: any) => {
            if (data && data?.status === 200) {
                this.fetchSettingDetails();
                this.toasterService.showToaster({
                    title: 'Success',
                    message: data?.message
                }, 'success-light');
                this.modalRef.close();

            }
        }).catch((error: HttpErrorResponse) => {
            if (error) {
                this.modalRef.close();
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
                        this.router.navigateByUrl('/login')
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

    onPatientMetaToggle(event: any) {
        const newState = event.checked;

        const payload = {
            value: newState ? "yes" : "no",
            key: "create_medical_history"
        };

        this.doctorService.retrievePatientMetaData(payload).subscribe({
            next: (response) => {
                this.patientMetaToggleChecked = newState;
                this.toasterService.showToaster({
                    title: 'Success',
                    message: 'Patient meta data updated successfully'
                }, 'success-light');

            },
            error: (err) => {
                this.toasterService.showToaster({
                    title: 'Error',
                    message: err?.error?.message || err.error || 'Failed to update patient meta data'
                }, 'error-light');

            }
        });
    }

    onTranscriptionLimitToggle(event: any) {
        this.transcriptionLimitToggleChecked = event.checked;
    }

    getPatientMetaData() {
        this.doctorService.getPatientMetaData().subscribe({
            next: (response) => {
                // Add success message
                this.toasterService.showToaster({
                    title: 'Success',
                    message: 'Patient meta data fetched successfully'
                }, 'success-light');

                // Set the toggle state based on the response
                if ((response as any)?.data?.value === 'yes') {
                    this.patientMetaToggleChecked = true;
                } else {
                    this.patientMetaToggleChecked = false;
                }
            },
            error: (err) => {
                // Add error message
                this.toasterService.showToaster({
                    title: 'Error',
                    message: err?.error?.message || err.error || 'Failed to fetch patient meta data'
                }, 'error-light');
            }
        });
    }

    // ============================================
    // CODE GENERATION PERMISSION MANAGEMENT
    // ============================================
    // All functions below handle the Code Generation tab permission management
    // Uses same API calls and logic as template-create-form component

    /**
     * Handle permission type change in Code Generation tab
     * Resets form state and updates validators based on selected permission type
     * @param event - MatRadioChange event containing the selected permission type
     */
    onCodeGenPermissionChange(event: any) {
        // Reset form state when permission type changes
        this.codeGenPermissionForm.patchValue({
            template_type: event.value,
            organisations: null,
            visibility_to: []
        });
    }

    /**
     * Handle organization selection - cascades to show doctors from selected organizations
     * Same logic as template-create-form for organization → doctor relationship
     * @param event - Selected organizations array
     */
    onCodeGenOrganisationSelected(event: any) {
        let allDoctors: any[] = [];
        event.forEach((org: any) => {
            if (org.doctors && org.doctors.length > 0) {
                allDoctors.push(...org.doctors);
            }
        });
        this.orgSelectedDoctors = allDoctors;
    }

    /**
     * Handle organization removal - updates available doctors list
     * Filters doctors based on remaining selected organizations
     * @param selectedOrg - Remaining selected organizations array
     */
    onCodeGenOrganisationRemoved(selectedOrg: any) {
        if (!selectedOrg || selectedOrg.length === 0) {
            this.orgSelectedDoctors = [];
            return;
        }
        let remainingDoctors: any[] = [];
        selectedOrg.forEach((org: any) => {
            if (org.doctors && org.doctors.length > 0) {
                remainingDoctors.push(...org.doctors);
            }
        });
        this.orgSelectedDoctors = remainingDoctors;
    }

    /**
     * Save code generation permissions
     * Uses patient metadata service for create/update operations
     * Validates form before making API call and shows success/error toasts
     */
    /**
     * Save code generation permissions
     * Uses patient metadata service for create/update operations
     * Validates form before making API call and shows success/error toasts
     */
    onSaveCodeGenPermission() {
        if (this.codeGenPermissionForm.valid) {
            const selectedPermissions = this.codeGenPermissionForm.value;
            // Use the dedicated patient metadata update method
            this.updatePatientMetadata(selectedPermissions);
        }
    }

    /**
     * Cancel code generation permissions - resets form to default state
     * Clears all selections and resets to Global permission type
     */
    onCancelCodeGenPermission() {
        this.codeGenPermissionForm.reset({
            template_type: 'Global',
            organisations: null,
            visibility_to: []
        });
        this.orgSelectedDoctors = [];
    }

    /**
     * Load saved code generation permissions from patient metadata
     * This method restores previously selected doctors and organizations
     */
    loadSavedCodeGenPermissions() {
        this.doctorService.getCodeGenPermission().subscribe({
            next: (response: any) => {
                if (response && response.status === 200 && response.data) {
                    const savedData = response.data;
                    // --- CHANGED: Parse meta_data if it's a string ---
                    let metaData = savedData.meta_data;
                    if (typeof metaData === 'string') {
                        metaData = JSON.parse(metaData);
                    }
                    // --- CHANGED: Patch form with correct objects for dropdowns ---
                    this.codeGenPermissionForm.patchValue({
                        template_type: metaData.is_global ? 'Global' : (metaData.organization_ids && metaData.organization_ids.length ? 'Organisation' : 'Doctor'),
                        organisations: this.organizationList?.filter(org => metaData.organization_ids?.includes(org.id)) || [],
                        visibility_to: this.doctorList?.filter(doc => metaData.doctor_ids?.includes(doc.id)) || []
                    });
                    // --- END CHANGES ---
                }
            },
            error: (error: HttpErrorResponse) => {
            }
        });
    }

    /**
     * Fetch doctor list from API using same endpoint as template-create-form
     * Filters for doctors (role_id: 2) and populates doctorList
     * Uses doctorService.retrieveDoctorHistory() with role filtering
     */
    fetchDoctorList() {
        const payload = {
            search_key: "",
            search_column: "",
            page: 1,
            per_page: 9999,
            // role_id: 2 // Role ID for doctors
        };

        this.doctorService.retrieveDoctorHistory(payload).subscribe({
            next: (response: any) => {
                if (response && response?.status === 200) {
                    // Filter for doctors only (same logic as template-create-form)
                    this.doctorList = response.data.filter((doctorList: any) => doctorList.role === Role.ROLE_D);
            this.fetchTranscriptionLimitSettings();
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

    /**
     * Fetch organization list from API using same endpoint as template-create-form
     * Filters for organizations (role_id: 1) and populates organizationList
     * Uses doctorService.retrieveDoctorHistory() with role filtering
     */
    fetchOrganizationList() {
        const payload = {
            search_key: "",
            search_column: "",
            page: 1,
            per_page: 9999,
            // role_id: 1 // Role ID for organizations
        };

        this.doctorService.retrieveDoctorHistory(payload).subscribe({
            next: (response: any) => {
                if (response && response?.status === 200) {
                    // Filter for organizations only (same logic as template-create-form)
                    this.organizationList = response.data.filter((doctorList: any) => doctorList.role === Role.ROLE_O);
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

    updatePatientMetadata(selectedPermissions: any) {
        const metaDataPayload = {
            key: "is_use_medical_codes",
            value: "yes",
            meta_data: {
                is_global: selectedPermissions.template_type === 'Global',
                organization_ids: selectedPermissions.organisations?.map((org: any) => org.id) || [],
                doctor_ids: selectedPermissions.visibility_to?.map((doctor: any) => doctor.id) || []
            }
        };

        this.doctorService.retrievePatientMetaData(metaDataPayload).subscribe({
            next: (response: any) => {
                if (response && response.status === 200) {
                    this.toasterService.showToaster({
                        title: 'Success',
                        message: 'Code Generation Permission updated successfully',
                    }, 'success-light');

                    // Refresh metadata after update
                    this.doctorService.getCodeGenPermission().subscribe({
                        next: (getResponse: any) => {
                            if (getResponse && getResponse.status === 200) {
                            }
                        },
                        error: (getError: HttpErrorResponse) => {
                        }
                    });
                }
            },
            error: (error: HttpErrorResponse) => {
                this.toasterService.showToaster({
                    title: "Error",
                    message: error.error.message || error.error,
                }, 'error-light');
            }
        });
    }


    fetchTranscriptionLimitSettings(){
        this.doctorService.getApplicationSettingByKey("daily_transcript_limit").subscribe({
            next:(response: TranscriptionLimitResponse)=>{
                if(response && response.status === 200){
                    this.toasterService.showToaster({
                        title: "Success",
                        message: "Transcription limit settings fetched successfully",
                    }, 'success-light');
                    const parsedResponse = JSON.parse((response.data.meta_data as string));
                    this.transcriptionLimitForm.patchValue({
                        limit:response.data.value,
                        user_ids:this.doctorList.filter((doctor)=>parsedResponse.user_ids.includes(doctor.id)),
                        is_global:parsedResponse.is_global,
                    });
                    this.transcriptionLimitForm.updateValueAndValidity();

                }
            },
            error:(error:HttpErrorResponse)=>{
                this.toasterService.showToaster({
                    title: "Error",
                    message: error.error.message || error.error,
                }, 'error-light');
            }
        })
    }   

    onSaveTranscriptionLimit(){
        if (this.transcriptionLimitForm.valid) {
            const { limit , user_ids, is_global } = this.transcriptionLimitForm.value;
            const payload = {
                limit:limit, 
                user_ids:user_ids.map((user:any)=>user.id),
                is_global:is_global,
            }
            this.commonService.setTranscriptionLimit(payload).subscribe({
                next:(response: TranscriptionLimitResponse)=>{
                    if(response){
                        this.toasterService.showToaster({
                            title: "Success",
                            message:response.message,
                        },'success-light')
                    }
                },
                error:(error:HttpErrorResponse)=>{
                    this.toasterService.showToaster({
                        title: "Error",
                        message: error.error.message || error.error,
                    }, 'error-light');
                }
            })
        }
    }

    savePermissions() {
        if (this.codeGenPermissionForm.valid) {
            this.patchTemplatePermission = this.codeGenPermissionForm.value.template_type;
            this.patchOraginationDropdown = this.codeGenPermissionForm.value.organisations;
            this.patchDoctorDropdown = this.codeGenPermissionForm.value.visibility_to;
            this.showEditPermissions = false;
            this.modalService.closeAll();
        }
    }

    // Update Doctor & Organization RETENTION Settings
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