import { clientHttp } from '@/shared/api/client.ts';
import { DOCUMENT_FIRM_ORIGINS } from '@/features/documents-firm/constants/origins.ts';
import type { DocumentFirmOrigin } from '@/features/documents-firm/types/documents-firm.ts';

// El PDF lo genera Laravel; api_employee lo entrega con el JWT del empleado,
// por eso se descarga con axios (lleva el token) y no con un enlace directo.
export const downloadDocumentFirmAction = async (
    origin: DocumentFirmOrigin,
    documentId: number,
): Promise<Blob> => {
    const { data } = await clientHttp.get<Blob>(
        `${DOCUMENT_FIRM_ORIGINS[origin].apiBase}/${documentId}/pdf`,
        { responseType: 'blob' },
    );

    return data;
};
