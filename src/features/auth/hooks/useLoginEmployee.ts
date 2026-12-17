import { useMutation } from '@tanstack/react-query';
import { loginAction } from '@/features/auth/action/login-action.ts';
import { useAuthStore } from '@/features/auth/store/auth-store.tsx';

export const useLoginEmployee = () => {
    const startSession = useAuthStore((state) => state.startSession);

    return useMutation({
        mutationFn: loginAction,
        // Sin sesión = código temporal: primero hay que cambiarlo
        onSuccess: ({ session }) => {
            if (session) startSession(session);
        },
    });
};
