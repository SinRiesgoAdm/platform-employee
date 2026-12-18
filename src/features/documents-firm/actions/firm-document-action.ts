import { clientHttp } from '@/shared/api/client.ts';
import { DOCUMENT_FIRM_ORIGINS } from '@/features/documents-firm/constants/origins.ts';
import type { DocumentFirmOrigin } from '@/features/documents-firm/types/documents-firm.ts';

interface FirmDocumentParams {
    origin: DocumentFirmOrigin;
    documentId: number;
}

export const firmDocumentAction = async ({
    origin,
    documentId,
}: FirmDocumentParams): Promise<void> => {
    await clientHttp.post(
        `${DOCUMENT_FIRM_ORIGINS[origin].apiBase}/${documentId}/firm`,
    );
};
