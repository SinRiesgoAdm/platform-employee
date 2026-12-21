import { useMutation } from '@tanstack/react-query';
import { requestAccessCodeResetAction } from '@/features/auth/action/request-access-code-reset-action.ts';

export const useRequestAccessCodeReset = () =>
    useMutation({ mutationFn: requestAccessCodeResetAction });
