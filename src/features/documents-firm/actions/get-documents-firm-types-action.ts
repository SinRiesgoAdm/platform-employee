import { clientHttp } from '@/shared/api/client.ts';
import type { DocumentsFirmTypesResponse } from '@/features/documents-firm/types/documents-firm.ts';

export const getDocumentsFirmTypesAction =
    async (): Promise<DocumentsFirmTypesResponse> => {
        const { data } = await clientHttp.get<DocumentsFirmTypesResponse>(
            '/documents-firm/types',
        );

        return data;
    };
