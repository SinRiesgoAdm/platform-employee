import { useMutation, useQueryClient } from '@tanstack/react-query';
import { firmDocumentAction } from '@/features/documents-firm/actions/firm-document-action.ts';
import { DOCUMENTS_FIRM_QUERY_KEY } from '@/features/documents-firm/constants/query-keys.ts';
import { useDashboardStore } from '@/features/dashboard/store/dashboard-store.ts';

export const useFirmDocument = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: firmDocumentAction,
        onSuccess: () => {
            // Refresca el contador del panel sin bloquear la UI
            void useDashboardStore
                .getState()
                .getStatistics()
                .catch(() => undefined);

            return queryClient.invalidateQueries({
                queryKey: DOCUMENTS_FIRM_QUERY_KEY,
            });
        },
    });
};
