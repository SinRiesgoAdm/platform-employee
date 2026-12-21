import type { PropsWithChildren } from 'react';
import { Button } from '@/shared/components/ui/button.tsx';

interface Props extends PropsWithChildren {
    disabled: boolean;
}

/** Botón principal de los pasos del inicio de sesión. */
export const AuthSubmitButton = ({ disabled, children }: Props) => (
    <Button
        type="submit"
        size="lg"
        disabled={disabled}
        className="w-full font-display text-brand-foreground transition-transform hover:-translate-y-0.5"
        style={{
            background: 'var(--gradient-brand)',
            boxShadow: 'var(--shadow-panel)',
        }}
    >
        {children}
    </Button>
);
