import { useState } from 'react';
import { ArrowLeft, FileCheck2, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router';

import { Badge } from '@/shared/components/ui/badge.tsx';
import { Button } from '@/shared/components/ui/button.tsx';
import { Separator } from '@/shared/components/ui/separator.tsx';
import { QueryState } from '@/shared/components/custom/validate-error.tsx';
import { StateCard } from '@/shared/components/custom/state-card.tsx';
import { NotFoundPage } from '@/app/routers/route-error-page.tsx';

import { isDocumentFirmOrigin } from '@/features/documents-firm/constants/origins.ts';
import { useDocumentsFirm } from '@/features/documents-firm/hooks/useDocumentsFirm.ts';
import { DocumentFirmCard } from '@/features/documents-firm/components/document-firm-card.tsx';
import { FirmDocumentDialog } from '@/features/documents-firm/components/firm-document-dialog.tsx';
import { MissingSignatureAlert } from '@/features/documents-firm/components/missing-signature-alert.tsx';
import type {
    DocumentFirm,
    DocumentFirmOrigin,
} from '@/features/documents-firm/types/documents-firm.ts';

const TITLES: Record<DocumentFirmOrigin, string> = {
    EPP: 'Entregas de EPP',
    ACTA: 'Actas de comité',
};

export const DocumentsFirmPage = () => {
    const { origin } = useParams();

    // Un tipo desconocido en la URL no llega a la API
    if (!isDocumentFirmOrigin(origin)) {
        return <NotFoundPage />;
    }

    return <DocumentsFirmList origin={origin} />;
};

const DocumentsFirmList = ({ origin }: { origin: DocumentFirmOrigin }) => {
    const documentsQuery = useDocumentsFirm(origin);
    const [toFirm, setToFirm] = useState<DocumentFirm | null>(null);

    return (
        <main className="min-h-screen bg-background pb-14 font-sans">
            <header className="sticky top-0 z-20 border-b border-border/70 bg-background/85 backdrop-blur">
                <div className="mx-auto grid max-w-5xl grid-cols-[auto_minmax(0,1fr)] items-center gap-2 px-4 py-3 sm:px-6">
                    <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Volver a firmar documentos"
                        nativeButton={false}
                        render={<Link to="/dashboard/documents-firm" />}
                    >
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                    <span className="truncate font-display text-base font-semibold tracking-tight text-foreground">
                        {TITLES[origin]}
                    </span>
                </div>
            </header>

            <div className="mx-auto max-w-5xl px-4 py-5 sm:px-6 sm:py-8">
                <div
                    className="rounded-xl p-4 text-brand-foreground sm:p-6"
                    style={{ background: 'var(--gradient-brand)' }}
                >
                    <p className="text-[0.65rem] font-medium tracking-[0.24em] uppercase opacity-75">
                        Firmar documentos
                    </p>
                    <h1 className="mt-1 font-display text-xl font-semibold tracking-tight sm:text-2xl">
                        {TITLES[origin]}
                    </h1>
                    <p className="mt-2 max-w-xl text-sm opacity-85">
                        Descarga cada documento para revisarlo y fírmalo con tu
                        firma registrada.
                    </p>
                </div>

                <QueryState query={documentsQuery}>
                    {({ hasSignature, documents }) => {
                        if (documents.length === 0) {
                            return (
                                <StateCard
                                    icon={FileCheck2}
                                    title="No tienes documentos"
                                    description="Cuando te asignen un documento para firmar aparecerá aquí."
                                    backTo="/dashboard/documents-firm"
                                    backLabel="Volver"
                                />
                            );
                        }

                        const pending = documents.filter(
                            (d) => !d.isSigned && !d.isClosed,
                        ).length;

                        return (
                            <>
                                {!hasSignature && pending > 0 ? (
                                    <MissingSignatureAlert />
                                ) : null}

                                <div className="mt-6 flex items-center justify-between gap-3">
                                    <h2 className="font-display text-lg font-semibold tracking-tight text-foreground">
                                        Documentos
                                    </h2>
                                    <Badge
                                        variant="secondary"
                                        className="shrink-0"
                                    >
                                        {pending} por firmar
                                    </Badge>
                                </div>
                                <Separator className="mt-3" />

                                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {documents.map((document) => (
                                        <DocumentFirmCard
                                            key={document.id}
                                            origin={origin}
                                            document={document}
                                            canFirm={hasSignature}
                                            onFirm={setToFirm}
                                        />
                                    ))}
                                </div>
                            </>
                        );
                    }}
                </QueryState>

                <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Los documentos firmados quedan guardados en sinriesgo.co
                </p>
            </div>

            <FirmDocumentDialog
                origin={origin}
                document={toFirm}
                onClose={() => setToFirm(null)}
            />
        </main>
    );
};
