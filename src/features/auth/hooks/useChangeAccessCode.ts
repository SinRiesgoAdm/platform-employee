import { useMutation } from '@tanstack/react-query';
import { changeAccessCodeAction } from '@/features/auth/action/change-access-code-action.ts';
import { useAuthStore } from '@/features/auth/store/auth-store.tsx';

export const useChangeAccessCode = () => {
    const startSession = useAuthStore((state) => state.startSession);

    return useMutation({
        mutationFn: changeAccessCodeAction,
        onSuccess: startSession,
    });
};
