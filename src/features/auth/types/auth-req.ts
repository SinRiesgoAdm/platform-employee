/** Empleado en una empresa: cada empresa tiene su propio código de acceso. */
export interface EmployeeIdentity {
    uid: string;
    enterpriseId: number;
}

export interface LoginRequest extends EmployeeIdentity {
    code: string;
}

export interface ChangeAccessCodeRequest extends EmployeeIdentity {
    currentCode: string;
    newCode: string;
    newCodeConfirmation: string;
}
