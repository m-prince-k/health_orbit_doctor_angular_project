export interface GENERATETEMPLATE{
    name:string,
    description:string,
    content:string,
    template_type:string,
    organizations:Array<number> | [],
    speciality:Array<number> | [],
    visibility_to:Array<number> | [],
    template_id:number,
}