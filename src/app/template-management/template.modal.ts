export interface GENERATETEMPLATE {
    name: string,
    description: string,
    content: string,
    template_type: string,
    organizations: Array<number> | [],
    speciality: Array<number> | [],
    visibility_to: Array<number> | [],
    template_id: number,
    status:string
}


export const TEMPLATESTATUS = {
    REQUESTED: 'todo',
    INPROGRESS: 'in_progress',
    READYTOQA: 'ready_to_qa',
    PUBLISHED: 'ready_to_publish',

}