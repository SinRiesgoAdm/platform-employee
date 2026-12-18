import { clientHttp } from '@/shared/api/client.ts';
import type {
    DocumentFirmOrigin,
    DocumentsFirmResponse,
} from '@/features/documents-firm/types/documents-firm.ts';

export const getDocumentsFirmAction = async (
    origin: DocumentFirmOrigin,
): Promise<DocumentsFirmResponse> => {
    const { data } = await clientHttp.get<DocumentsFirmResponse>(
        '/documents-firm/all',
        { params: { origin } },
    );

    return data;
};
