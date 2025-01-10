export enum USERCHOICE {
    YES = 'Yes, Proceed!',
    NO = 'No, Add more details'
}


export enum ASKAI_TYPE {
    patientContext = 'patient Context',
    globalContext = 'global Context',
}



export enum ASKAIFEATURES {
    REFERRALLETTER = 'Referral Letter',
    CORONERrEPORT = 'Coroner Report',
    DISCHARGESUMMARY = 'Discharge Summary'
}



export interface ASKAI_PATIENTDETAILS{
    id:number|null,
    name:string | null, 
    age:string|null,
    gender:string|null,
    activeConsultation:string | null, 
    activeConsultationId:number | null,
    activeRecording:string|null,
    activeRecordingId:number|null 
}