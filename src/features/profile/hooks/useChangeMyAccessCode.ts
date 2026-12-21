import { useMutation } from '@tanstack/react-query';
import { changeMyAccessCodeAction } from '@/features/profile/actions/change-my-access-code-action.ts';

export const useChangeMyAccessCode = () =>
    useMutation({ mutationFn: changeMyAccessCodeAction });
