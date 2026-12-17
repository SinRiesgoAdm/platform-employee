import { ACCESS_CODE_LENGTH } from '@/features/auth/constants/access-code.ts';

export const isAccessCode = (code: string) =>
    code.length === ACCESS_CODE_LENGTH && /^[0-9]+$/.test(code);

/**
 * Códigos fáciles de adivinar: 123456, 654321, 111111, 121212, 123123 o parte
 * de la cédula. Solo da la respuesta antes de enviar; quien decide es el API
 * (`is_weak` en `use_cases/access_code.rs`): si cambia allá, cámbialo aquí.
 */
export const isWeakAccessCode = (code: string, uid: string) => {
    const digits = [...code].map(Number);
    const stepsBy = (step: number) =>
        digits.slice(1).every((digit, i) => digit - digits[i] === step);
    const repeatsEvery = (size: number) =>
        digits.slice(size).every((digit, i) => digit === digits[i]);

    return (
        stepsBy(1) ||
        stepsBy(-1) ||
        [1, 2, 3].some(repeatsEvery) ||
        uid.includes(code)
    );
};
