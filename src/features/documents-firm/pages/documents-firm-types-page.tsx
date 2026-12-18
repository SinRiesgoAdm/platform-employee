import { ChevronRight, ClipboardCheck } from 'lucide-react';
import { Link } from 'react-router';

import { Badge } from '@/shared/components/ui/badge.tsx';
import { Separator } from '@/shared/components/ui/separator.tsx';
import { QueryState } from '@/shared/components/custom/validate-error.tsx';

import { DOCUMENT_FIRM_ORIGINS } from '@/features/documents-firm/constants/origins.ts';
import { useDocumentsFirmTypes } from '@/features/documents-firm/hooks/useDocumentsFirmTypes.ts';
import { MissingSignatureAlert } from '@/features/documents-firm/components/missing-signature-alert.tsx';

const tileClass =
    'group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border/70 bg-card p-4 text-left transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md';

// Menú «Firmar documentos»: un acceso por cada tipo de documento
export const DocumentsFirmTypesPage = () => {
    const typesQuery = useDocumentsFirmTypes();

    return (
        <QueryState query={typesQuery}>
            {({ hasSignature, types }) => {
                const pending = types.reduce(
                    (total, type) => total + type.pending,
                    0,
                );

                return (
                    <>
                        {!hasSignature ? <MissingSignatureAlert /> : null}

                        <div className="mt-7 flex items-center justify-between gap-3">
                            <h2 className="font-display text-lg font-semibold tracking-tight text-foreground">
                                Tipos de documentos
                            </h2>
                            <Badge variant="secondary" className="shrink-0">
                                <ClipboardCheck className="h-3 w-3" />
                                {pending} pendientes
                            </Badge>
                        </div>
                        <Separator className="mt-3" />

                        <nav className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {types.map((type) => {
                                const Icon =
                                    DOCUMENT_FIRM_ORIGINS[type.origin].icon;

                                return (
                                    <Link
                                        key={type.origin}
                                        to={`/documents-firm/${type.origin}`}
                                        className={tileClass}
                                    >
                                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="min-w-0">
                                            <span className="block text-sm font-semibold leading-snug text-foreground">
                                                {type.name}
                                            </span>
                                            <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                                                {type.description} ·{' '}
                                                {type.total} en total
                                            </span>
                                        </span>
                                        <span className="flex shrink-0 items-center gap-1.5">
                                            {type.pending > 0 ? (
                                                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1.5 text-[0.65rem] font-semibold text-primary-foreground">
                                                    {type.pending}
                                                </span>
                                            ) : null}
                                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                        </span>
                                    </Link>
                                );
                            })}
                        </nav>
                    </>
                );
            }}
        </QueryState>
    );
};
