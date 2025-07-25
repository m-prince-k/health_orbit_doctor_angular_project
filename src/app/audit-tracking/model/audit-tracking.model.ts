export interface STARTRECORDINGLOG {
    session_id: string,
    start_timer: string
}

export interface STOPRECORINGLOG {
    session_id: string,
    stop_time: string
}


export interface LOGRESPONSE {
    message: string,
    status: number,
    data: Array<LOGDATA>;
    meta:{
        total:number,
        per_page:number,
        current_page:number,
        last_page:number
    }

}


export interface LOGDATA {
    id: number,
    user: USER,
    action: string,
    event: string,
    before: Array<any>,
    after: Array<any>,
    meta: META,
    created_at: string,
    auditable_type:string,
    source_type:string,
    user_agent:string,
    ip: string,
    url: string,
    file: string,
    line: number,
    trace: Trace[],
    device: string,
    message: string,
    user_id: any,
}

export interface META {
    ip: string
    url: string
    file: string
    line: number
    trace: Trace[]
    device: string
    message: string
    user_id: any
}

export interface Trace {
    file?: string
    line?: number
    type?: string
    class?: string
    function: string
}



interface USER {
    id: number,
    full_name: string,
    email: string
}


export interface ACTIVITYLOGCOUNT {
    message: string
    status: number
    data: ACTIVITYCOUNT
  }
  
  export interface ACTIVITYCOUNT {
    login_count: number
    summary_generated: number
    transcription_generated: number
  }
  