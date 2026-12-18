import { useQuery } from '@tanstack/react-query';
import { getDocumentsFirmTypesAction } from '@/features/documents-firm/actions/get-documents-firm-types-action.ts';
import { documentsFirmTypesQueryKey } from '@/features/documents-firm/constants/query-keys.ts';

export const useDocumentsFirmTypes = () => {
    return useQuery({
        queryKey: documentsFirmTypesQueryKey,
        queryFn: getDocumentsFirmTypesAction,
    });
};
