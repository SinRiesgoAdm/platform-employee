import { useState, type ComponentProps } from 'react';
import { Eye, EyeOff, KeyRound } from 'lucide-react';
import { Input } from '@/shared/components/ui/input.tsx';
import { Label } from '@/shared/components/ui/label.tsx';
import { ACCESS_CODE_LENGTH } from '@/features/auth/constants/access-code.ts';
import { titleHideAccessCode, titleShowAccessCode } from '@/i18n/locales/es';

interface Props extends ComponentProps<'input'> {
    id: string;
    label: string;
    error?: string;
}

/** Campo de 6 números con botón para verlos. Recibe el `register` del formulario. */
export const AccessCodeField = ({ id, label, error, ...input }: Props) => {
    const [isVisible, setIsVisible] = useState(false);
    const Icon = isVisible ? EyeOff : Eye;

    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>
            <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    {...input}
                    id={id}
                    type={isVisible ? 'text' : 'password'}
                    inputMode="numeric"
                    maxLength={ACCESS_CODE_LENGTH}
                    className="px-9 tracking-[0.3em]"
                    aria-invalid={!!error}
                    aria-describedby={error ? `${id}-error` : undefined}
                />
                <button
                    type="button"
                    onClick={() => setIsVisible((visible) => !visible)}
                    aria-label={
                        isVisible ? titleHideAccessCode : titleShowAccessCode
                    }
                    className="absolute right-1 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <Icon className="h-4 w-4" />
                </button>
            </div>
            {error && (
                <p id={`${id}-error`} className="text-xs text-destructive">
                    {error}
                </p>
            )}
        </div>
    );
};
