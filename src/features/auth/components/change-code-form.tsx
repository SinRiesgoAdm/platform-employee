import { ArrowLeft } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/components/ui/button.tsx';
import { AccessCodeField } from '@/features/auth/components/access-code-field.tsx';
import { AuthSubmitButton } from '@/features/auth/components/auth-submit-button.tsx';
import {
    isAccessCode,
    isWeakAccessCode,
} from '@/features/auth/utils/access-code.ts';
import {
    titleAccessCodeFormat,
    titleAccessCodeMismatch,
    titleAccessCodeSame,
    titleAccessCodeWeak,
    titleBackLogin,
    titleChangeAccessCodeHelp,
    titleConfirmAccessCode,
    titleNewAccessCode,
    titleSaveAccessCode,
    titleSavingAccessCode,
} from '@/i18n/locales/es';

interface ChangeCodeFormValues {
    newCode: string;
    newCodeConfirmation: string;
}

interface Props {
    uid: string;
    currentCode: string;
    isSubmitting: boolean;
    onSubmit: (values: ChangeCodeFormValues) => void;
    onBack: () => void;
}

/** Primer ingreso: el empleado reemplaza el código que le entregó la empresa. */
export const ChangeCodeForm = ({
    uid,
    currentCode,
    isSubmitting,
    onSubmit,
    onBack,
}: Props) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ChangeCodeFormValues>({
        defaultValues: { newCode: '', newCodeConfirmation: '' },
    });

    return (
        <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <p className="text-sm text-muted-foreground">
                {titleChangeAccessCodeHelp}
            </p>

            <AccessCodeField
                {...register('newCode', {
                    validate: {
                        format: (value) =>
                            isAccessCode(value) || titleAccessCodeFormat,
                        same: (value) =>
                            value !== currentCode || titleAccessCodeSame,
                        weak: (value) =>
                            !isWeakAccessCode(value, uid) ||
                            titleAccessCodeWeak,
                    },
                })}
                id="codigo-nuevo"
                label={titleNewAccessCode}
                autoComplete="new-password"
                autoFocus
                error={errors.newCode?.message}
            />

            <AccessCodeField
                {...register('newCodeConfirmation', {
                    validate: (value, { newCode }) =>
                        value === newCode || titleAccessCodeMismatch,
                })}
                id="codigo-confirmacion"
                label={titleConfirmAccessCode}
                autoComplete="new-password"
                error={errors.newCodeConfirmation?.message}
            />

            <AuthSubmitButton disabled={isSubmitting}>
                {isSubmitting ? titleSavingAccessCode : titleSaveAccessCode}
            </AuthSubmitButton>

            <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={isSubmitting}
                onClick={onBack}
                className="text-muted-foreground"
            >
                <ArrowLeft className="h-3.5 w-3.5" />
                {titleBackLogin}
            </Button>
        </form>
    );
};
