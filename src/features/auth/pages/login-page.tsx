import { Check, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '@/shared/components/custom/brand-logo.tsx';

import loginBg from '@/assets/login-bg.jpg';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/shared/components/ui/card.tsx';
import { Separator } from '@/shared/components/ui/separator.tsx';
import {
    connectSecurity,
    titleApp,
    titleDotApp,
    titleAccessCode,
    titleChangeAccessCode,
    titleEmployeeAllLogin,
    titleEmployeeCentralDataLogin,
    titleEmployeeChooseEnterpriseLogin,
    titleEmployeeDescriptionsLogin,
    titleEmployeeInformationLogin,
    titleEmployeeInitSessionLogin,
    titleEmployeeOfficeLogin,
    titleEmployeeOptimizeLogin,
    titleEmployeePortalLogin,
    titleEmployeeStartDataLogin,
    titleEmployeeSystemLogin,
    titleEmployeeWelcomeLogin,
} from '@/i18n/locales/es';
import { useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { useReturnTo } from '@/shared/hooks/useReturnTo.ts';
import { useEmployeeEnterprises } from '@/features/auth/hooks/useEmployeeEnterprises.ts';
import { useLoginEmployee } from '@/features/auth/hooks/useLoginEmployee.ts';
import { LoginUidForm } from '@/features/auth/components/login-uid-form.tsx';
import { useChangeAccessCode } from '@/features/auth/hooks/useChangeAccessCode.ts';
import { useRequestAccessCodeReset } from '@/features/auth/hooks/useRequestAccessCodeReset.ts';
import { EnterpriseSelector } from '@/features/auth/components/enterprise-selector.tsx';
import { LoginCodeForm } from '@/features/auth/components/login-code-form.tsx';
import { ChangeCodeForm } from '@/features/auth/components/change-code-form.tsx';
import type { EmployeeEnterprise } from '@/features/auth/types/auth-res.ts';

type LoginStep = 'uid' | 'enterprise' | 'code' | 'change-code';

const STEP_TITLES: Record<LoginStep, string> = {
    uid: titleEmployeeInitSessionLogin,
    enterprise: titleEmployeeChooseEnterpriseLogin,
    code: titleAccessCode,
    'change-code': titleChangeAccessCode,
};

export const LoginPage = () => {
    const navigate = useNavigate();
    const returnTo = useReturnTo();
    const [uid, setUid] = useState('');
    const enterprisesMutation = useEmployeeEnterprises();
    const [enterprise, setEnterprise] = useState<EmployeeEnterprise | null>(
        null,
    );
    const loginMutation = useLoginEmployee();
    const changeCodeMutation = useChangeAccessCode();
    const resetMutation = useRequestAccessCodeReset();

    // Los errores (cédula no encontrada, código incorrecto...) ya los muestra
    // el interceptor de clientHttp; aquí solo se decide el siguiente paso.
    const goToApp = () => navigate(returnTo, { replace: true });

    const handleCodeSubmit = (enterpriseId: number, code: string) => {
        loginMutation.mutate(
            { uid, enterpriseId, code },
            {
                onSuccess: ({ mustChangeCode }) => {
                    if (!mustChangeCode) goToApp();
                },
            },
        );
    };

    const handleUidSubmit = (employeeUid: string) => {
        setUid(employeeUid);
        enterprisesMutation.mutate(employeeUid, {
            onSuccess: (enterprises) => {
                // Con una sola empresa no hay nada que elegir
                if (enterprises.length === 1) setEnterprise(enterprises[0]);
            },
        });
    };

    const enterprises = enterprisesMutation.data ?? [];

    // Desde el código se vuelve a elegir empresa o, si solo hay una, a la cédula
    const handleBack = () => {
        if (!enterprise || enterprises.length === 1) {
            enterprisesMutation.reset();
        }
        setEnterprise(null);
        loginMutation.reset();
        resetMutation.reset();
    };

    // El código temporal solo vive en memoria, hasta que se cambia
    const temporaryCode = loginMutation.data?.mustChangeCode
        ? loginMutation.variables.code
        : null;

    const renderStep = (): { step: LoginStep; content: ReactNode } => {
        if (enterprise && temporaryCode !== null) {
            return {
                step: 'change-code',
                content: (
                    <ChangeCodeForm
                        uid={uid}
                        currentCode={temporaryCode}
                        isSubmitting={changeCodeMutation.isPending}
                        onSubmit={(values) =>
                            changeCodeMutation.mutate(
                                {
                                    uid,
                                    enterpriseId: enterprise.id,
                                    currentCode: temporaryCode,
                                    ...values,
                                },
                                { onSuccess: goToApp },
                            )
                        }
                        onBack={handleBack}
                    />
                ),
            };
        }

        if (enterprise) {
            return {
                step: 'code',
                content: (
                    <LoginCodeForm
                        enterpriseName={enterprise.name}
                        isSubmitting={loginMutation.isPending}
                        isRequestingReset={resetMutation.isPending}
                        isResetRequested={resetMutation.isSuccess}
                        onSubmit={(code) =>
                            handleCodeSubmit(enterprise.id, code)
                        }
                        onForgot={() =>
                            resetMutation.mutate({
                                uid,
                                enterpriseId: enterprise.id,
                            })
                        }
                        onBack={handleBack}
                    />
                ),
            };
        }

        if (enterprises.length > 1) {
            return {
                step: 'enterprise',
                content: (
                    <EnterpriseSelector
                        enterprises={enterprises}
                        onSelect={setEnterprise}
                        onBack={handleBack}
                    />
                ),
            };
        }

        return {
            step: 'uid',
            content: (
                <LoginUidForm
                    defaultUid={uid}
                    isSubmitting={enterprisesMutation.isPending}
                    onSubmit={handleUidSubmit}
                />
            ),
        };
    };

    const { step, content } = renderStep();

    return (
        <main className="min-h-screen bg-background font-sans lg:grid lg:grid-cols-[1.05fr_1fr]">
            {/* Brand panel */}
            <aside className="relative hidden overflow-hidden lg:block">
                <img
                    src={loginBg}
                    alt={titleEmployeeOfficeLogin}
                    width={1200}
                    height={1600}
                    className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                    className="absolute inset-0 opacity-90"
                    style={{ background: 'var(--gradient-brand)' }}
                />
                <div className="relative flex h-full flex-col justify-between p-14 text-brand-foreground">
                    <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-foreground shadow-sm">
                            <BrandLogo className="h-7 w-7" />
                        </span>
                        <span className="font-display text-lg font-semibold tracking-tight">
                            {titleApp}
                            <span className="opacity-60">{titleDotApp}</span>
                        </span>
                    </div>

                    <div className="max-w-md">
                        <p className="text-xs font-medium uppercase tracking-[0.28em] opacity-70">
                            {titleEmployeePortalLogin}
                        </p>
                        <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white">
                            {titleEmployeeAllLogin}
                            <br />
                            {titleEmployeeSystemLogin}
                        </h1>
                        <p className="mt-5 text-sm leading-relaxed opacity-75">
                            {titleEmployeeDescriptionsLogin}
                        </p>
                    </div>

                    <ul className="space-y-3 text-sm opacity-80">
                        <li className="flex items-center gap-3">
                            <Check className="h-4 w-4 shrink-0" />
                            {titleEmployeeCentralDataLogin}
                        </li>
                        <li className="flex items-center gap-3">
                            <Check className="h-4 w-4 shrink-0" />
                            {titleEmployeeOptimizeLogin}
                        </li>
                        <li className="flex items-center gap-3">
                            <Check className="h-4 w-4 shrink-0" />
                            {titleEmployeeInformationLogin}
                        </li>
                    </ul>
                </div>
            </aside>

            {/* Form panel */}
            <section className="flex items-center justify-center px-5 py-12 sm:px-10">
                <div className="w-full max-w-108">
                    <div className="mb-8 lg:hidden">
                        <span className="font-display text-lg font-semibold tracking-tight text-primary">
                            {titleApp}
                            <span className="text-muted-foreground">
                                {titleDotApp}
                            </span>
                        </span>
                    </div>

                    <Card className="border-border/70 shadow-sm">
                        <CardHeader>
                            <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
                                {titleEmployeeWelcomeLogin}
                            </p>
                            <CardTitle className="font-display text-3xl font-semibold tracking-tight">
                                {STEP_TITLES[step]}
                            </CardTitle>
                            {step === 'uid' && (
                                <CardDescription>
                                    {titleEmployeeStartDataLogin}
                                </CardDescription>
                            )}
                        </CardHeader>

                        <CardContent>
                            {content}

                            <Separator className="my-6" />

                            <p className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                                <ShieldCheck className="h-3.5 w-3.5" />
                                {connectSecurity}
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </main>
    );
};
