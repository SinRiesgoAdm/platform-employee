import { PenLine } from 'lucide-react';
import { Link } from 'react-router';

import {
    Alert,
    AlertDescription,
    AlertTitle,
} from '@/shared/components/ui/alert.tsx';
import { Button } from '@/shared/components/ui/button.tsx';

// Sin firma registrada no se puede firmar (mismo requisito de la plataforma antigua)
export const MissingSignatureAlert = () => (
    <Alert className="mt-6">
        <PenLine className="h-4 w-4" />
        <AlertTitle>Aún no tienes tu firma registrada</AlertTitle>
        <AlertDescription>
            <p>
                Para firmar documentos primero registra tu firma digital en «Mis
                documentos».
            </p>
            <Button
                size="sm"
                className="mt-3"
                nativeButton={false}
                render={<Link to="/profile/documents" />}
            >
                Registrar mi firma
            </Button>
        </AlertDescription>
    </Alert>
);
