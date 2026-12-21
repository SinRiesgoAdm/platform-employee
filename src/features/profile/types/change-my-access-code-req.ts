/** Cambio del código con sesión iniciada: quién es lo dice el token. */
export interface ChangeMyAccessCodeRequest {
    currentCode: string;
    newCode: string;
    newCodeConfirmation: string;
}
