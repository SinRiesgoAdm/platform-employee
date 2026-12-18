import type { DocumentFirmOrigin } from '@/features/documents-firm/types/documents-firm.ts';

export const DOCUMENTS_FIRM_QUERY_KEY = ['documents-firm'] as const;

export const documentsFirmTypesQueryKey = [
    ...DOCUMENTS_FIRM_QUERY_KEY,
    'types',
] as const;

export const documentsFirmQueryKey = (origin: DocumentFirmOrigin) =>
    [...DOCUMENTS_FIRM_QUERY_KEY, 'list', origin] as const;
