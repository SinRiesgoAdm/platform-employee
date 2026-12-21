// Tarjeta del perfil: el empleado cambia su código de acceso sin pedírselo al
// administrador. Pide el actual y el nuevo dos veces; el API cuenta los
// intentos fallidos igual que en el ingreso.

import { useState } from 'react';
import { KeyRound } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '@/shared/components/ui/button.tsx';
import { Card, CardContent } from '@/shared/components/ui/card.tsx';
import { AccessCodeField } from '@/features/auth/components/access-code-field.tsx';
import { useAuthStore } from '@/features/auth/store/auth-store.tsx';
import {
    isAccessCode,
    isWeakAccessCode,
} from '@/features/auth/utils/access-code.ts';
import { useChangeMyAccessCode } from '@/features/profile/hooks/useChangeMyAccessCode.ts';
import type { ChangeMyAccessCodeRequest } from '@/features/profile/types/change-my-access-code-req.ts';
import {
    titleAccessCode,
    titleAccessCodeFormat,
    titleAccessCodeMismatch,
    titleAccessCodeWeak,
    titleCancel,
    titleChangeMyAccessCode,
    titleConfirmAccessCode,
    titleCurrentAccessCode,
    titleMyAccessCodeHelp,
    titleMyAccessCodeSame,
    titleNewAccessCode,
    titleSaveMyAccessCode,
    titleSavingAccessCode,
} from '@/i18n/locales/es';

const EMPTY: ChangeMyAccessCodeRequest = {
    currentCode: '',
    newCode: '',
    newCodeConfirmation: '',
};

export const AccessCodeCard = () => {
    const [isOpen, setIsOpen] = useState(false);
    const uid = useAuthStore((state) => state.getEmployeeUid()) ?? '';
    const mutation = useChangeMyAccessCode();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ChangeMyAccessCodeRequest>({ defaultValues: EMPTY });

    // Los códigos no se quedan en memoria al cerrar ni al guardar
    const close = () => {
        reset(EMPTY);
        mutation.reset();
        setIsOpen(false);
    };

    const onSubmit = (values: ChangeMyAccessCodeRequest) =>
        mutation.mutate(values, { onSuccess: close });

    return (
        <Card className="border-border/70 shadow-sm">
            <CardContent className="space-y-4 p-4">
                <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <KeyRound className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                        <p className="font-medium">{titleAccessCode}</p>
                        <p className="text-sm text-muted-foreground">
                            {titleMyAccessCodeHelp}
                        </p>
                    </div>

                    {!isOpen && (
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setIsOpen(true)}
                        >
                            {titleChangeMyAccessCode}
                        </Button>
                    )}
                </div>

                {isOpen && (
                    <form
                        className="grid gap-4 sm:grid-cols-3"
                        onSubmit={handleSubmit(onSubmit)}
                    >
                        <AccessCodeField
                            {...register('currentCode', {
                                validate: (value) =>
                                    isAccessCode(value) ||
                                    titleAccessCodeFormat,
                            })}
                            id="codigo-actual"
                            label={titleCurrentAccessCode}
                            autoComplete="current-password"
                            autoFocus
                            error={errors.currentCode?.message}
                        />

                        <AccessCodeField
                            {...register('newCode', {
                                validate: {
                                    format: (value) =>
                                        isAccessCode(value) ||
                                        titleAccessCodeFormat,
                                    same: (value, { currentCode }) =>
                                        value !== currentCode ||
                                        titleMyAccessCodeSame,
                                    weak: (value) =>
                                        !isWeakAccessCode(value, uid) ||
                                        titleAccessCodeWeak,
                                },
                            })}
                            id="codigo-nuevo"
                            label={titleNewAccessCode}
                            autoComplete="new-password"
                            error={errors.newCode?.message}
                        />

                        <AccessCodeField
                            {...register('newCodeConfirmation', {
                                validate: (value, { newCode }) =>
                                    value === newCode ||
                                    titleAccessCodeMismatch,
                            })}
                            id="codigo-confirmacion"
                            label={titleConfirmAccessCode}
                            autoComplete="new-password"
                            error={errors.newCodeConfirmation?.message}
                        />

                        <div className="flex flex-wrap gap-2 sm:col-span-3">
                            <Button type="submit" disabled={mutation.isPending}>
                                {mutation.isPending
                                    ? titleSavingAccessCode
                                    : titleSaveMyAccessCode}
                            </Button>
                            <Button
                                type="button"
                                variant="ghost"
                                disabled={mutation.isPending}
                                onClick={close}
                            >
                                {titleCancel}
                            </Button>
                        </div>
                    </form>
                )}
            </CardContent>
        </Card>
    );
};
