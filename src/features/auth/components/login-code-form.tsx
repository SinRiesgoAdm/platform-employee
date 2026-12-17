import { ArrowLeft, BellRing } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/components/ui/button.tsx';
import { AccessCodeField } from '@/features/auth/components/access-code-field.tsx';
import { AuthSubmitButton } from '@/features/auth/components/auth-submit-button.tsx';
import { isAccessCode } from '@/features/auth/utils/access-code.ts';
import {
    titleAccessCode,
    titleAccessCodeFormat,
    titleAccessCodeHelp,
    titleAccessCodeResetSent,
    titleBackLogin,
    titleEmployeeButtonStartLogin,
    titleEmployeeEnteringLogin,
    titleForgotAccessCode,
} from '@/i18n/locales/es';

interface LoginCodeFormValues {
    code: string;
}

interface Props {
    enterpriseName: string;
    isSubmitting: boolean;
    isRequestingReset: boolean;
    isResetRequested: boolean;
    onSubmit: (code: string) => void;
    onForgot: () => void;
    onBack: () => void;
}

export const LoginCodeForm = ({
    enterpriseName,
    isSubmitting,
    isRequestingReset,
    isResetRequested,
    onSubmit,
    onForgot,
    onBack,
}: Props) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginCodeFormValues>({ defaultValues: { code: '' } });

    return (
        <form
            className="space-y-5"
            onSubmit={handleSubmit(({ code }) => onSubmit(code))}
        >
            <div>
                <p className="text-sm font-medium break-words text-foreground">
                    {enterpriseName}
                </p>
                <p className="text-sm text-muted-foreground">
                    {titleAccessCodeHelp}
                </p>
            </div>

            <AccessCodeField
                {...register('code', {
                    validate: (value) =>
                        isAccessCode(value) || titleAccessCodeFormat,
                })}
                id="codigo-acceso"
                label={titleAccessCode}
                autoComplete="current-password"
                autoFocus
                error={errors.code?.message}
            />

            <AuthSubmitButton disabled={isSubmitting}>
                {isSubmitting
                    ? titleEmployeeEnteringLogin
                    : titleEmployeeButtonStartLogin}
            </AuthSubmitButton>

            {isResetRequested && (
                <p
                    role="status"
                    className="flex gap-2 rounded-lg border border-border/70 bg-secondary/60 p-3 text-sm text-foreground"
                >
                    <BellRing className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {titleAccessCodeResetSent}
                </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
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
                {!isResetRequested && (
                    <Button
                        type="button"
                        variant="link"
                        size="sm"
                        disabled={isSubmitting || isRequestingReset}
                        onClick={onForgot}
                    >
                        {titleForgotAccessCode}
                    </Button>
                )}
            </div>
        </form>
    );
};
