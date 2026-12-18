import { PenLine, WifiOff } from 'lucide-react';

import { Button } from '@/shared/components/ui/button.tsx';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/shared/components/ui/dialog.tsx';
import { useOnlineStatus } from '@/shared/hooks/useOnlineStatus.ts';

import { useFirmDocument } from '@/features/documents-firm/hooks/useFirmDocument.ts';
import type {
    DocumentFirm,
    DocumentFirmOrigin,
} from '@/features/documents-firm/types/documents-firm.ts';

interface Props {
    origin: DocumentFirmOrigin;
    document: DocumentFirm | null;
    onClose: () => void;
}

export const FirmDocumentDialog = ({ origin, document, onClose }: Props) => {
    const firmDocument = useFirmDocument();
    const isOnline = useOnlineStatus();

    const handleFirm = async () => {
        if (!document) return;
        await firmDocument.mutateAsync({ origin, documentId: document.id });
        onClose();
    };

    return (
        <Dialog
            open={document !== null}
            onOpenChange={(open) =>
                !open && !firmDocument.isPending && onClose()
            }
        >
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="font-display tracking-tight">
                        Firmar documento
                    </DialogTitle>
                    <DialogDescription>
                        {document
                            ? `Se insertará tu firma registrada en «${document.name}». Revisa el documento antes de firmar: una vez firmado no se puede deshacer.`
                            : null}
                    </DialogDescription>
                </DialogHeader>

                <DialogFooter className="gap-2 sm:gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        disabled={firmDocument.isPending}
                    >
                        Cancelar
                    </Button>
                    <Button
                        type="button"
                        onClick={handleFirm}
                        disabled={firmDocument.isPending || !isOnline}
                    >
                        {isOnline ? (
                            <PenLine className="h-4 w-4" />
                        ) : (
                            <WifiOff className="h-4 w-4" />
                        )}
                        {firmDocument.isPending
                            ? 'Firmando...'
                            : isOnline
                              ? 'Firmar'
                              : 'Sin conexión'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
