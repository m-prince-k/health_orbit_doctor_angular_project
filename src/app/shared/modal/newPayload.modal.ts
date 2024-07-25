export interface ADD_PATIENT {
    patient_id: string,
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
    time_slot: string,
    current_medication: string | null,
    policy_enrolled: boolean
    doctor_id: number | null
    assign_to: number | null,
    session_type :number |null
}


export interface  Fetch_Patient_Payload{
    search_key:string|null
}


export interface Fetch_Conversation{
    patient_id:string,
}



// Response Interface 


export interface Fetch_Conversation_Response{
    message: string
    status: number
    data: PatientDetail[]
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
    current_medication: any
    policy_enrolled: any
    doctor_id: number
    assign_to: any
    doctor_name: string
    specialization: string[]
  }
  