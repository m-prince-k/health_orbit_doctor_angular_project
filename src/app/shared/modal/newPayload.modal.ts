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
    assign_to: number | null
}


export interface  Fetch_Patient_Payload{
    search_key:string|null
}