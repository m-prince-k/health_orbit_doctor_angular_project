export enum Role {
    ROLE_S_A = 'Super Admin',
    ROLE_D = 'Doctor',
    ROLE_A = 'Admin',
    ROLE_O = 'Organization'
}

export enum RoleCode {
    ROLE_A = 0,
    ROLE_O = 1,
    ROLE_D = 2
}


export enum PendingStatusCode {
    patient = 0,
    transcript = 1,
    optimize = 2,
    summary = 3,
    codes = 4
}