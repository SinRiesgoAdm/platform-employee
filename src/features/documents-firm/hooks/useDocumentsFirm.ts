import { useQuery } from '@tanstack/react-query';
import { getDocumentsFirmAction } from '@/features/documents-firm/actions/get-documents-firm-action.ts';
import { documentsFirmQueryKey } from '@/features/documents-firm/constants/query-keys.ts';
import type { DocumentFirmOrigin } from '@/features/documents-firm/types/documents-firm.ts';

export const useDocumentsFirm = (origin: DocumentFirmOrigin) => {
    return useQuery({
        queryKey: documentsFirmQueryKey(origin),
        queryFn: () => getDocumentsFirmAction(origin),
    });
};
