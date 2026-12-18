import { createElement } from 'react';
import { CheckCircle2, Download, Loader2, PenLine } from 'lucide-react';

import { Badge } from '@/shared/components/ui/badge.tsx';
import { Button } from '@/shared/components/ui/button.tsx';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/shared/components/ui/card.tsx';

import { DOCUMENT_FIRM_ORIGINS } from '@/features/documents-firm/constants/origins.ts';
import { useDownloadDocumentFirm } from '@/features/documents-firm/hooks/useDownloadDocumentFirm.ts';
import type {
    DocumentFirm,
    DocumentFirmOrigin,
} from '@/features/documents-firm/types/documents-firm.ts';
import { formatDocumentDate } from '@/features/documents-firm/utils/date.ts';

interface Props {
    origin: DocumentFirmOrigin;
    document: DocumentFirm;
    canFirm: boolean;
    onFirm: (document: DocumentFirm) => void;
}

export const DocumentFirmCard = ({
    origin,
    document,
    canFirm,
    onFirm,
}: Props) => {
    const download = useDownloadDocumentFirm();
    const { icon, fileName, dateLabel } = DOCUMENT_FIRM_ORIGINS[origin];
    const date = formatDocumentDate(document.date);

    const handleDownload = () =>
        download.mutate({
            origin,
            documentId: document.id,
            fileName: `${fileName}-${document.originId}${document.isSigned ? '-firmado' : ''}`,
        });

    return (
        <Card className="border-border/70 shadow-sm">
            <CardHeader className="gap-1">
                <div className="flex items-start gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                        {createElement(icon, { className: 'h-5 w-5' })}
                    </span>
                    <div className="min-w-0 flex-1">
                        <CardTitle className="flex flex-wrap items-center gap-2 text-sm">
                            <span className="break-words">{document.name}</span>
                            {document.isSigned ? (
                                <Badge
                                    variant="secondary"
                                    className="shrink-0 text-[0.6rem]"
                                >
                                    <CheckCircle2 className="h-3 w-3" />
                                    Firmado
                                </Badge>
                            ) : (
                                <Badge className="shrink-0 text-[0.6rem]">
                                    {document.isClosed
                                        ? 'Cerrada'
                                        : 'Pendiente'}
                                </Badge>
                            )}
                        </CardTitle>
                        {date ? (
                            <CardDescription className="text-xs">
                                {dateLabel} {date}
                            </CardDescription>
                        ) : null}
                    </div>
                </div>
            </CardHeader>

            <CardContent className="grid gap-3">
                {document.items.length > 0 ? (
                    <ul className="flex flex-wrap gap-1.5">
                        {document.items.map((item) => (
                            <li key={item}>
                                <Badge
                                    variant="outline"
                                    className="h-auto whitespace-normal text-[0.65rem]"
                                >
                                    {item}
                                </Badge>
                            </li>
                        ))}
                    </ul>
                ) : null}

                <div className="flex flex-wrap gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleDownload}
                        disabled={download.isPending}
                    >
                        {download.isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Download className="h-4 w-4" />
                        )}
                        {document.isSigned
                            ? 'Descargar firmado'
                            : 'Descargar PDF'}
                    </Button>

                    {document.detail ? (
                        <Badge
                            variant="outline"
                            className="self-center text-[0.65rem]"
                        >
                            {document.detail}
                        </Badge>
                    ) : null}
                    {!document.isSigned && !document.isClosed ? (
                        <Button
                            type="button"
                            size="sm"
                            onClick={() => onFirm(document)}
                            disabled={!canFirm}
                        >
                            <PenLine className="h-4 w-4" />
                            Firmar
                        </Button>
                    ) : null}
                </div>
            </CardContent>
        </Card>
    );
};
