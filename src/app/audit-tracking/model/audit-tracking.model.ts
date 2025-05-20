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
    data: Array<LOGDATA>

}


export interface LOGDATA {
    id: number,
    user: USER,
    action_type: string,
    target_type: string,
    before: Array<any>,
    after: Array<any>,
    meta: META,
    created_at: string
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