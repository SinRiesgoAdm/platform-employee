// Orígenes que entiende api_employee
export type DocumentFirmOrigin = 'EPP' | 'ACTA';

export interface DocumentFirmType {
    origin: DocumentFirmOrigin;
    name: string;
    description: string;
    total: number;
    pending: number;
}

export interface DocumentsFirmTypesResponse {
    hasSignature: boolean;
    types: DocumentFirmType[];
}

export interface DocumentFirm {
    id: number;
    originId: number;
    name: string;
    items: string[];
    date: string | null;
    isSigned: boolean;
    // Acta cerrada: ya no se firma, solo se descarga
    isClosed: boolean;
    // Avance, p. ej. «3 de 5 firmas» (solo actas)
    detail: string | null;
}

export interface DocumentsFirmResponse {
    hasSignature: boolean;
    documents: DocumentFirm[];
}
