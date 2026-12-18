import { useMutation } from '@tanstack/react-query';
import { downloadDocumentFirmAction } from '@/features/documents-firm/actions/download-document-firm-action.ts';
import { saveBlob } from '@/features/documents-firm/utils/save-blob.ts';
import type { DocumentFirmOrigin } from '@/features/documents-firm/types/documents-firm.ts';

interface DownloadParams {
    origin: DocumentFirmOrigin;
    documentId: number;
    fileName: string;
}

// Mutación (no query): es una acción del usuario y el archivo no se cachea
export const useDownloadDocumentFirm = () => {
    return useMutation({
        mutationFn: ({ origin, documentId }: DownloadParams) =>
            downloadDocumentFirmAction(origin, documentId),
        onSuccess: (blob, { fileName }) => saveBlob(blob, fileName),
    });
};
