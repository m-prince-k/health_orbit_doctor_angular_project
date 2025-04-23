import { DoctorDetails } from "./payload.modal"

export interface ADD_PATIENT {
    patient_id: string,
    uuid?:string,
    name: string,
    age: string | number,
    height: string | number | null,
    weight: string | number | null
    avatar: any | null,
    blood: string | null,
    gender: string,
    location: string,
    patient_type: string,
    symptoms: string,
    time_slot?: string,
    current_medication: string | null,
    policy_enrolled: boolean
    doctor_id?: number | null
    assign_to: number | null,
    session_type: number | null
    disableValidation:number|null
}


export interface Fetch_Patient_Payload {
    search_key: string | null
}


export interface Fetch_Conversation {
    uuid: string,
    session_type:number
}


export interface Generate_Transcript {
    session_type: number,
    session_model_id: number,
    audio_file: File
    type_id: number
    prompt_id?: number
}


export interface Optimize_Transcript {
    session_model_id: number;
    transcription_id: number;
}


export interface Create_summary {
    session_model_id: number
    transcription_id: number
    prompt_id: number
}



// Response Interface 


export interface Fetch_Conversation_Response {
    message: string
    status: number
    data: PatientDetail
}

export interface PatientDetail {
    id: number
    patient_id: string
    name: string
    age: number
    height: any
    weight: any
    avatar: any
    blood: any
    gender: string
    location: string
    patient_type: string
    symptoms: string
    time_slot: any
    session_type: number,
    last_session_id: number,
    current_medication: any
    policy_enrolled: any
    doctor_id: number
    assign_to: any
    doctor_name: string
    specialization: string[]
    consultations:any[],
    patientmedical_history:any[]
    avtar: string[]
    state: string[]
    city: string[]
    country: string[],
    s2t_model:number| any,

}



export interface Generate_transcript_Response {
  task_id?: string;
    message: string
    data: GenerateTranscriptData
    status: number
}


export interface session {
  id: number
  session_id: string
  created_at: string
}

export interface Root {
  consultations: Consultations
}

export interface Consultations {
  id: number
  title: string
  created_at: string
  sessions: Session[]
}

export interface Session {
  id: number
  session_id: string
  created_at: string
  is_summary_generated: boolean
  transcrition_id: number
  file_url_old: string
  file_url: string
}





export interface GenerateTranscriptData {
    id: number
    patient_name: string
    patient_id: string
    type_id: number
    prompt_id: number
    prompt: string
    file_url: string
    session_type: any
    sessions:Array<session>
    conversation_type: any
    selected_language: string
    transcript: string
    state_id: number
    count: any
    optimize_response_json: string
    consultations:Consultations
    last_consultation_id:number
    created_by_id: number
    created_by: CreatedBy
    summary: any
    optimize_transcript: any
    citation: string
    mcd_code_html: any
    progress_status: any
    created_at: string
    updated_at: string
    deleted_at: any
    task_id:string;
    has_error:boolean
}

export interface CreatedBy {
    id: number
    full_name: string
    email: string
    role_id: number
    role: string
    state_id: number
    state: string
    profile_file: any
    file_url: any
    dependants: any
    specialities: Speciality[]
    speciality_ids: any
}

export interface Speciality {
    id: number
    specialization_id: number
    name: string
    state_id: number
    created_by_id: number
    created_at: string
    updated_at: string
    deleted_at: any
}






export interface Optimize_Transcript_Response {



    message: string,
    status: number,
    data: Optimize_transcript
}


export interface Optimize_transcript {
    id: number
    patient_name: string
    patient_id: string
    type_id: number
    prompt_id: number
    prompt: string
    file_url: string
    session_type: any
    conversation_type: any
    conversation_type_id:number;
    selected_language: string
    transcript: string
    state_id: string
    count: any
    optimize_response_json: string
    created_by_id: number
    created_by: CreatedBy
    summary: any
    optimized_transcript: string
    citation: string
    mcd_code_html: any
    progress_status: any
    created_at: string
    updated_at: string
    deleted_at: any
}

export interface CreatedBy {
    id: number
    full_name: string
    email: string
    role_id: number
    role: string
    state_id: number
    state: string
    profile_file: any
    file_url: any
    dependants: any
    specialities: Speciality[]
    speciality_ids: any
}

export interface Speciality {
    id: number
    specialization_id: number
    name: string
    state_id: number
    created_by_id: number
    created_at: string
    updated_at: string
    deleted_at: any
}



export interface Generate_Summary_Response {
    data: Summary
    message: string
    status: number
  }
  
  export interface Summary {
    id: number
    patient_name: string
    patient_id: string
    type_id: number
    prompt_id: number
    prompt: string
    file_url: string
    session_type: any
    conversation_type: any
    selected_language: string
    transcript: string
    state_id: string
    count: any,
    optimize_response_json: string
    created_by_id: number
    report_url:string
    created_by: CreatedBy
    summary: string
    optimize_transcript: any
    citation: string
    mcd_code_html: any
    progress_status: any
    created_at: string
    updated_at: string
    deleted_at: any
    task_id:string;
  }
  
  export interface CreatedBy {
    id: number
    full_name: string
    email: string
    role_id: number
    role: string
    state_id: number
    state: string
    profile_file: any
    file_url: any
    dependants: any
    specialities: Speciality[]
    speciality_ids: any
  }
  
  export interface Speciality {
    id: number
    specialization_id: number
    name: string
    state_id: number
    created_by_id: number
    created_at: string
    updated_at: string
    deleted_at: any
  }



//   fetch session 

export interface get_session_data{
    session_id:string,
    session_model_id:string,
}


export interface get_session_dataRespone {
    message: string
    status: number
    data: sessionDate[]
  }
  
  export interface sessionDate {
    id: number
    session_id: string
    language_code: string
    summary: any
    type: any
    task_id:string
    transcription: string
    optimized_transcript: string,
    transcription_id:number
    file_url:string,
    citation: string
    prompt:string;
    codes: any
    note: any
    has_error:boolean
  }



//   login respone

export interface Login_Response {
    message: string
    status: number
    data: Data
    token: string,
    verified?:boolean,
  }
  
  export interface Data {
    id: number
    full_name: string
    email: string
    role_id: number
    role: string
    state_id: number
    state: string
    profile_file: any
    file_url: any
    address: any
    country: any
    country_id: any
    country_name: string
    contact_no: any
    country_code: any
    zipcode: any
    language_id: number
    date_of_birth: any
    dob: any
    gender: any
    otp: any
    fcm_token: any
    dependants: any
    created_by: string
    created_at: string
    updated_at: string
    deleted_at: any
    specialities: Speciality[]
    speciality_ids: any
    organization_id: number
    feature_access: FeatureAccess
    token: string
  }
  
  export interface Speciality {
    id: number
    specialization_id: number
    name: string
    state_id: number
    created_by_id: number
    created_at: string
    updated_at: string
    deleted_at: any
  }
  
  export interface FeatureAccess {
    Summary: number
    "Clear Data After 30 Days": number
    "Optimized Transcript": number
    Codes: number
    "Upload Audio": number
    "Record Audio": number
  }
  

  // resolver modal 

  export interface FetchDetailsResolverData{
    patientData:PatientDetail;
    doctorData:DoctorDetails;
    consultationData:[];
  }


  export interface cookiesPayload{
    value:cookies
    
  }


  export interface cookies{
    consentGiven:boolean, 
    categoriesAccepted:cookiesCategories,
    consentTime: string,
    consentDuration:number,
    consentMethod:string,
    consentId?:string
  }

  export interface cookiesCategories{
    essentialCookies?:boolean,
    performanceCookies?:boolean,
    functionalCookies?:boolean,
    advertisingCookies?:boolean
  }


  export interface saveSummaryResponse {
    message: string
    status: number
    data: Response
  }
  
  export interface Response {
    id: number
    created_by_id: number
    patient_model_id: string
    session_model_id: number
    prompt_id: number
    language_code: string
    language_detect: any
    patient_file_id: number
    transcription: string
    summary: string
    edited_summary: string
    translated_summary: any
    mcd_codes: any
    citation_segments: string
    translated_citations: any
    optimized_response_json: string
    translated_transcript: any
    optimized_transcript: string
    translated_optimized_transcript: any
    modify_transcript: any
    state_id: number
    type: any
    session_type: any
    exception: any
    created_at: string
    updated_at: string
    note: any
    conversation_type: number
    deleted_at: any
  }
  




