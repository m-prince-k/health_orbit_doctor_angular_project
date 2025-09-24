export interface TranscriptionPayload{
    limit:number;
    user_ids:number[];
    is_global:boolean;
}


export interface TranscriptionLimitResponse{
    message:string;
    status:number;
    data:TranscriptionLimitData;
}

export interface TranscriptionLimitData{
    id:number;
    key:string;
    value:string;
    meta_data:string | TranscriptionLimitMetaData;
    created_at:string;
    updated_at:string;
}


export interface TranscriptionLimitMetaData{
    user_ids:number[];
    is_global:boolean;
    description:string;
    user_limits:number[];
}
