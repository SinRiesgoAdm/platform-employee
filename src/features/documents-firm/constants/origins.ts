import { FileText, HardHat, type LucideIcon } from 'lucide-react';
import type { DocumentFirmOrigin } from '@/features/documents-firm/types/documents-firm.ts';

interface OriginConfig {
    icon: LucideIcon;
    // Prefijo del nombre del archivo descargado
    fileName: string;
    // Ruta base en api_employee: las actas viven en otra tabla (digital_actas)
    apiBase: string;
    dateLabel: string;
}

export const DOCUMENT_FIRM_ORIGINS: Record<DocumentFirmOrigin, OriginConfig> = {
    EPP: {
        icon: HardHat,
        fileName: 'entrega-epp',
        apiBase: '/documents-firm',
        dateLabel: 'Entregado el',
    },
    ACTA: {
        icon: FileText,
        fileName: 'acta',
        apiBase: '/documents-firm/actas',
        dateLabel: 'Reunión del',
    },
};

export const isDocumentFirmOrigin = (
    value: string | undefined,
): value is DocumentFirmOrigin =>
    value !== undefined && value in DOCUMENT_FIRM_ORIGINS;
